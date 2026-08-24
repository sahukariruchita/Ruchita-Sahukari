import React, { useState } from 'react';
import { 
  Mail, 
  Linkedin, 
  Instagram, 
  Youtube, 
  ExternalLink, 
  Copy, 
  Check, 
  Send, 
  FileText, 
  ArrowUpRight, 
  Phone, 
  MapPin, 
  Share2, 
  Download, 
  Sparkles,
  TreePine,
  Github
} from 'lucide-react';
import { UserProfile } from '../types';

interface ContactSectionProps {
  profile: UserProfile;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  
  // Classic message form state
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  const handleCopyEmail = (email: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2500);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderEmail || !senderMessage) return;

    const composedSubject = senderSubject || `Editorial & Collaboration Inquiry from ${senderName}`;
    const composedBody = `Hi Ruchita,\n\n${senderMessage}\n\nFrom: ${senderName} (${senderEmail}${senderOrg ? `, ${senderOrg}` : ''})`;

    const mailtoUrl = `mailto:${profile.contact.email1}?subject=${encodeURIComponent(composedSubject)}&body=${encodeURIComponent(composedBody)}`;
    
    setMessageSent(true);
    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 600);
  };

  return (
    <section id="contact" className="py-20 bg-[#090909] text-white border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4 text-[#d9823e]" />
              <span className="text-xs uppercase tracking-widest text-[#d9823e] font-bold">
                CONNECT & COMMUNICATE
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Get in Touch & Socials
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl font-sans">
              Let's connect for field journalism assignments, content strategy, editorial commissions, or communication collaborations.
            </p>
          </div>
        </div>

        {/* Social Grid with Clean Icons (Instagram, LinkedIn, Substack, Linktree, YouTube, Email) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          
          {/* Instagram */}
          <a
            id="contact-social-instagram"
            href={profile.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-pink-500/50 transition-all flex items-center justify-between shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-pink-500/20">
                <Instagram className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">Instagram</div>
                <div className="text-sm font-bold text-white group-hover:text-pink-400 transition-colors">@sancharionwheel</div>
                <div className="text-[11px] text-zinc-500">Stories & Carousels</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-pink-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* LinkedIn */}
          <a
            id="contact-social-linkedin"
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-blue-500/50 transition-all flex items-center justify-between shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0A66C2] flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Linkedin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">LinkedIn</div>
                <div className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">Ruchita Sahukari</div>
                <div className="text-[11px] text-zinc-500">Professional Network</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* Substack */}
          <a
            id="contact-social-substack"
            href={profile.contact.substack}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-[#FF6719]/60 transition-all flex items-center justify-between shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FF6719] flex items-center justify-center text-white shadow-md shadow-[#FF6719]/20">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">Substack</div>
                <div className="text-sm font-bold text-white group-hover:text-[#FF6719] transition-colors">@ruchitasahukari</div>
                <div className="text-[11px] text-zinc-500">Essays & Long-form</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#FF6719] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* Linktree */}
          <a
            id="contact-social-linktree"
            href={profile.contact.linktree}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-emerald-500/50 transition-all flex items-center justify-between shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#43E660] flex items-center justify-center text-black shadow-md shadow-emerald-500/20">
                <TreePine className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">Linktree</div>
                <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">sahukariruchita</div>
                <div className="text-[11px] text-zinc-500">All Important Links</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* YouTube */}
          <a
            id="contact-social-youtube"
            href={profile.contact.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-red-500/50 transition-all flex items-center justify-between shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FF0000] flex items-center justify-center text-white shadow-md shadow-red-500/20">
                <Youtube className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">YouTube Channel</div>
                <div className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">@Sanchar-m2e</div>
                <div className="text-[11px] text-zinc-500">Video Reports & Talks</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-red-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* GitHub (if provided) */}
          {profile.contact.github && (
            <a
              id="contact-social-github"
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-purple-500/50 transition-all flex items-center justify-between shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#24292e] border border-white/10 flex items-center justify-center text-white shadow-md">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">GitHub Repository</div>
                  <div className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors">Source Code & Apps</div>
                  <div className="text-[11px] text-zinc-500">Open Source & Projects</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          )}

          {/* Primary Email */}
          <div className="group p-6 rounded-2xl bg-zinc-900/80 border border-white/10 hover:border-[#d9823e]/50 transition-all flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-4 overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-[#d9823e] flex items-center justify-center text-black shadow-md shadow-[#d9823e]/20 shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">Email Inbox</div>
                <div className="text-xs font-bold text-white truncate" title={profile.contact.email1}>
                  {profile.contact.email1}
                </div>
                <div className="text-[11px] text-zinc-500 truncate" title={profile.contact.email2}>
                  Alt: {profile.contact.email2}
                </div>
              </div>
            </div>
            
            <button
              onClick={() => handleCopyEmail(profile.contact.email1)}
              className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white shrink-0 transition-colors"
              title="Copy Email"
            >
              {copiedEmail === profile.contact.email1 ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

        </div>

        {/* 2-Column: Left "Know More / Resume Section", Right "Direct Message Form" */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: "KNOW MORE" / RESUME SECTION (Requested in prompt) */}
          <div id="know-more-resume" className="lg:col-span-6 space-y-6">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#161616] via-zinc-900 to-zinc-950 border border-white/15 shadow-2xl relative overflow-hidden space-y-6">
              
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#d9823e]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d9823e]/15 border border-[#d9823e]/40 text-[#d9823e] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>EDITORIAL & COMMS PROFILE</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  Professional Background & Competencies
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                  Comprehensive experience spanning newsroom reporting at IIMC Dhenkanal, investigative bylines, non-profit communications campaigns, field reporting, and digital media production.
                </p>
              </div>

              {/* Resume Highlights Box */}
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2.5 text-xs text-zinc-300">
                <div className="font-bold text-white uppercase tracking-wider text-[11px] text-[#d9823e]">
                  Core Qualifications & Focus:
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#d9823e]" />
                  <span>Academic credentials: PG Diploma in English Journalism (IIMC)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#d9823e]" />
                  <span>Published bylines in national dailies (The Hans India)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#d9823e]" />
                  <span>Editorial leadership in The Lit Scroll academic news initiative</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#d9823e]" />
                  <span>Communications internships at Muskurahat & Asman Foundations</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleCopyEmail(profile.contact.email1)}
                  className="px-5 py-3 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-[#d9823e]/25 flex items-center gap-2 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Primary Email</span>
                </button>

                <a
                  href={`mailto:${profile.contact.email1}`}
                  className="px-4 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold border border-white/10 transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#d9823e]" />
                  <span>Direct Mail</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right: Direct Contact Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/80 border border-white/10 shadow-2xl space-y-6">
              
              {/* Header */}
              <div className="border-b border-white/10 pb-4">
                <h3 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <span>Send a Direct Message</span>
                  <Sparkles className="w-4 h-4 text-[#d9823e]" />
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Fill out the form below to reach out directly to Ruchita.
                </p>
              </div>

              {messageSent ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 text-center space-y-3">
                  <Check className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="font-serif text-xl font-bold text-white">Opening Email Client...</h4>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{senderName}</strong>! Your note draft is prepared and opening in your default mail app to send to <span className="text-[#d9823e]">{profile.contact.email1}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setMessageSent(false);
                      setSenderName('');
                      setSenderOrg('');
                      setSenderEmail('');
                      setSenderSubject('');
                      setSenderMessage('');
                    }}
                    className="px-4 py-2 rounded-lg bg-zinc-800 text-xs font-semibold text-zinc-200 hover:text-white mt-2"
                  >
                    Write Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4 text-xs">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Senior Editor / Recruiter"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d9823e]"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@publication.com"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d9823e]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5">
                        Organization / Publication
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Media House / Foundation"
                        value={senderOrg}
                        onChange={(e) => setSenderOrg(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d9823e]"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5">
                        Subject / Opportunity
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Feature Story Assignment"
                        value={senderSubject}
                        onChange={(e) => setSenderSubject(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d9823e]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your note, story pitch, or query here..."
                      value={senderMessage}
                      onChange={(e) => setSenderMessage(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d9823e]"
                    />
                  </div>

                  <button
                    id="submit-contact-direct-btn"
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#d9823e]/20"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Ruchita</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
