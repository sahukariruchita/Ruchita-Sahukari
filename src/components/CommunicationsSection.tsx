import React from 'react';
import { 
  Megaphone, 
  PenTool, 
  Share2, 
  Sparkles, 
  Target, 
  TrendingUp, 
  Heart, 
  CheckCircle2, 
  ArrowRight,
  Layers
} from 'lucide-react';

export const CommunicationsSection: React.FC = () => {
  const commSkills = [
    {
      title: "Content Writing & Editorial Copy",
      description: "Crafting structured, fact-checked news reports, long-form essays, opinion pieces, and website copy that commands attention.",
      tags: ["Long-form", "News Writing", "Headline Crafting", "SEO & Digital"]
    },
    {
      title: "Social Media Strategy & Carousels",
      description: "Designing engaging multi-slide Instagram carousels, vertical video scripts (PTC), and data cards optimized for reader retention.",
      tags: ["Instagram Carousels", "Vertical Video Scripts", "Visual Pacing", "Audience Growth"]
    },
    {
      title: "Non-Profit & Crowdfunding Comms",
      description: "Developing human-centered donor communication, impact reports, and social advocacy campaigns for grassroots social organizations.",
      tags: ["Donor Relations", "Advocacy", "Impact Reporting", "Community Outreach"]
    },
    {
      title: "Brand Communication & Public Relations",
      description: "Building trustworthy brand narratives, media releases, corporate announcements, and stakeholder messaging that resonate.",
      tags: ["Media Relations", "Press Releases", "Brand Tone", "Strategic Comms"]
    },
    {
      title: "Inclusive & Accessible Storytelling",
      description: "Championing disability accessibility, universal design in media packaging, alt-text standards, and sensitive reporting practices.",
      tags: ["Disability Advocacy", "Accessibility Standards", "Inclusive Language", "Ethics"]
    }
  ];

  return (
    <section id="communications" className="py-20 bg-[#121212] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Megaphone className="w-4 h-4 text-[#d9823e]" />
              <span className="text-xs uppercase tracking-widest text-[#d9823e] font-bold">
                COMMUNICATIONS & BRAND STORYTELLING
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Content & Communications
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl font-sans">
              Content that informs, engages, and drives meaningful action across print, digital news, social channels, and institutional communications.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#d9823e]/15 border border-[#d9823e]/40 text-[#d9823e] text-xs font-bold">
              Strategic & Practical Expertise
            </span>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {commSkills.map((skill, index) => (
            <div
              key={skill.title}
              className="p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-[#d9823e]/60 transition-all duration-300 flex flex-col justify-between space-y-4 group shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-[#d9823e] px-2 py-0.5 rounded bg-[#d9823e]/10 border border-[#d9823e]/20">
                    0{index + 1}
                  </span>
                  <Sparkles className="w-4 h-4 text-zinc-600 group-hover:text-[#d9823e] transition-colors" />
                </div>

                <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#d9823e] transition-colors">
                  {skill.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed font-sans">
                  {skill.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-400 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Quick Consultation CTA Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#d9823e]/20 to-zinc-900 border border-[#d9823e]/40 flex flex-col justify-between space-y-4 shadow-xl">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#d9823e] mb-1">
                Collaborate & Commission
              </div>
              <h3 className="font-serif text-xl font-bold text-white">
                Need Impact-Driven Content or Coverage?
              </h3>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                Available for on-ground journalistic assignments, freelance reporting, digital content campaigns, and communications consulting.
              </p>
            </div>

            <a
              href="#contact"
              className="px-4 py-2.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-[#d9823e]/20"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
