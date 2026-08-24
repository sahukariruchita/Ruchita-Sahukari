import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy Gemini client helper
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    hasGeminiKey: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// Persistent Portfolio Storage
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "portfolio.json");

// Helper to ensure data directory exists
async function ensureDataDir() {
  const fs = await import("fs/promises");
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    // Directory may already exist
  }
}

// GET saved portfolio data
app.get("/api/portfolio", async (_req, res) => {
  try {
    const fs = await import("fs/promises");
    await ensureDataDir();
    try {
      const data = await fs.readFile(DATA_FILE, "utf-8");
      return res.json({ success: true, data: JSON.parse(data) });
    } catch {
      // File doesn't exist yet, return null
      return res.json({ success: true, data: null });
    }
  } catch (error: any) {
    console.error("Error reading portfolio data:", error);
    return res.status(500).json({ error: "Failed to read portfolio data" });
  }
});

// POST save portfolio data (published from Editor)
app.post("/api/portfolio", async (req, res) => {
  try {
    const { profile, works, reviews } = req.body;
    if (!profile && !works) {
      return res.status(400).json({ error: "Invalid portfolio payload" });
    }
    const fs = await import("fs/promises");
    await ensureDataDir();
    
    const payloadToSave = {
      profile,
      works,
      reviews: reviews || [],
      lastUpdated: new Date().toISOString()
    };
    
    await fs.writeFile(DATA_FILE, JSON.stringify(payloadToSave, null, 2), "utf-8");
    console.log("Successfully persisted updated portfolio data to server disk.");
    return res.json({ success: true, message: "Portfolio saved and published live to all visitors!" });
  } catch (error: any) {
    console.error("Error saving portfolio data:", error);
    return res.status(500).json({ error: "Failed to persist portfolio data" });
  }
});

// POST reset portfolio to default
app.post("/api/portfolio/reset", async (_req, res) => {
  try {
    const fs = await import("fs/promises");
    await ensureDataDir();
    try {
      await fs.unlink(DATA_FILE);
    } catch {}
    return res.json({ success: true, message: "Portfolio reset to initial defaults." });
  } catch (error: any) {
    console.error("Error resetting portfolio data:", error);
    return res.status(500).json({ error: "Failed to reset portfolio data" });
  }
});

// AI Generation for Portfolio Entries (Bylines, Apps, Research, Essays, Campaigns, etc.)
app.post("/api/ai/generate-portfolio-entry", async (req, res) => {
  try {
    const {
      title,
      url,
      typeOrFormat = "article",
      category = "journalism",
      publicationOrPlatform,
      rawContentOrNotes = "",
      tone = "journalistic",
      action = "generate_all",
    } = req.body;

    if (!title && !rawContentOrNotes && !url) {
      return res.status(400).json({
        error: "Please provide at least a title, link, or brief notes to generate an overview.",
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Return a smart template fallback if API key is not configured yet
      const formatLabel =
        typeOrFormat === "app"
          ? "interactive web application"
          : typeOrFormat === "research"
          ? "academic research study"
          : typeOrFormat === "case_study"
          ? "in-depth case study"
          : typeOrFormat === "essay"
          ? "long-form analytical essay"
          : typeOrFormat === "reel"
          ? "on-camera video report"
          : typeOrFormat === "carousel"
          ? "curated news carousel"
          : "journalistic investigation";

      return res.json({
        success: true,
        isFallback: true,
        message: "Generated via structured template. Connect GEMINI_API_KEY in Secrets for real-time generative intelligence.",
        data: {
          excerpt: `A comprehensive ${formatLabel} examining "${title || "the project"}" ${publicationOrPlatform ? `presented on ${publicationOrPlatform}` : ""}, highlighting critical takeaways, methodology, and key community impacts.`,
          fullDescription: `"${title || "This project"}" is a ${formatLabel} that delivers in-depth analysis and accessible presentation for modern audiences.\n\nDeveloped with rigorous attention to detail, the initiative explores core systemic factors, field-tested methodologies, and real-world implications. It provides readers, users, and researchers with actionable context and verifiable insights.`,
          keyTakeaways: [
            `Comprehensive field-informed analysis and structured delivery`,
            `High-clarity presentation tailored for digital and mobile audiences`,
            `Methodical verification, ethical standards, and contextual depth`,
            `Impactful takeaways for community stakeholders and practitioners`
          ],
          tags: [
            typeOrFormat === "app" ? "DigitalApp" : typeOrFormat === "research" ? "ResearchPaper" : "Journalism",
            category === "the_lit_scroll" ? "AcademicProject" : "FieldReport",
            "EditorialAnalysis",
            "Storytelling"
          ],
          suggestedReadTimeOrDuration: typeOrFormat === "app" ? "Interactive Web App" : typeOrFormat === "research" ? "Research Study" : "4 min read",
        },
      });
    }

    const prompt = `
You are an expert editorial writer, journalism advisor, and professional portfolio copywriter for Ruchita Sahukari, a talented journalist, communications strategist, and researcher (PG Diploma in English Journalism from IIMC Dhenkanal).

Task: Generate a polished, professional portfolio entry based on the user's input. Note that this can be a news byline/article, an interactive web app/tool (like Ethicly), an academic research paper, an in-depth Substack essay, a broadcast reel/PTC, a carousel report, or a communications campaign.

Input Details:
- Title / Headline: "${title || "Untitled"}"
- Format / Type: "${typeOrFormat}" (e.g. article, app, research, case_study, essay, carousel, reel, campaign)
- Category: "${category}"
- Publication / Platform / Source: "${publicationOrPlatform || "Not specified"}"
- Link / URL: "${url || "Not specified"}"
- Rough Notes / Pasted Copy / Excerpt: "${rawContentOrNotes || "None provided"}"
- Tone: "${tone}"
- Requested Action: "${action}"

Requirements:
1. "excerpt": A sharp, compelling 1-2 sentence lead summary (under 40 words) that captures the core essence, hook, and significance of the work.
2. "fullDescription": A rich, structured 2-3 paragraph professional overview explaining the background, on-ground investigation or technical methodology, key questions explored, and societal/practical impact. Include formatting where helpful.
3. "keyTakeaways": An array of exactly 4 concise, high-impact bullet points highlighting major revelations, methodological features, or user benefits.
4. "tags": An array of 4 to 6 clean, camelCase or TitleCase topic tags (e.g., ["MediaEthics", "DigitalApp", "InvestigativeReporting"]).
5. "suggestedReadTimeOrDuration": A short label representing format duration (e.g. "Interactive Web App", "5 min read", "12-page Report", "2 min watch").

Write with precision, intellectual depth, and sophisticated tone. Avoid buzzwords like 'supercharge' or 'empower'.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            excerpt: {
              type: Type.STRING,
              description: "A punchy 1-2 sentence lead summary",
            },
            fullDescription: {
              type: Type.STRING,
              description: "Detailed 2-3 paragraph overview and background context",
            },
            keyTakeaways: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "4 impactful key highlights or takeaways",
            },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "4-6 relevant topic tags",
            },
            suggestedReadTimeOrDuration: {
              type: Type.STRING,
              description: "Duration or format badge label",
            },
          },
          required: [
            "excerpt",
            "fullDescription",
            "keyTakeaways",
            "tags",
            "suggestedReadTimeOrDuration",
          ],
        },
      },
    });

    const jsonText = response.text || "{}";
    const parsedData = JSON.parse(jsonText);

    return res.json({
      success: true,
      data: parsedData,
    });
  } catch (error: any) {
    console.error("Gemini portfolio generation error:", error);
    return res.status(500).json({
      error: error.message || "Failed to generate portfolio entry",
      details: String(error),
    });
  }
});

// Vite middleware & Static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
