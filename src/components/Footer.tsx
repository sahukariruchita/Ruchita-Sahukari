import React from 'react';
import { 
  ArrowUp, 
  Instagram, 
  Linkedin, 
  FileText, 
  Youtube, 
  Mail, 
  ExternalLink,
  TreePine,
  Sparkles,
  Lock,
  Github
} from 'lucide-react';
import { UserProfile, PortfolioMode } from '../types';

interface FooterProps {
  profile: UserProfile;
  currentMode?: PortfolioMode;
  onOpenUnlockModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  profile,
  currentMode = 'public',
  onOpenUnlockModal 
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#070707] text-white border-t border-white/10 relative overflow-hidden">
      
      {/* Moodboard Quote Ribbon Bar */}
      <div className="bg-[#111111] border-b border-white/10 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          
          <div className="flex items-center gap-3">
            <span className="text-2xl text-[#d9823e] font-serif">“</span>
            <p className="font-editorial text-sm sm:text-base italic text-zinc-200 max-w-3xl leading-snug">
              {profile.heroQuote}
            </p>
          </div>

          <div className="shrink-0">
            <span className="font-script text-3xl font-bold text-[#d9823e] tracking-wide">
              {profile.name}
            </span>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#d9823e] flex items-center justify-center text-black font-serif font-bold text-lg">
                RS.
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-white">{profile.name}</h3>
                <p className="text-xs text-zinc-400">Journalist & Communications Professional</p>
              </div>
            </div>
            
            <p className="text-xs text-zinc-400 max-w-md leading-relaxed font-sans">
              Curated portfolio documenting field reportage, The Lit Scroll academic journalism, Substack essays, and strategic communications.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={profile.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-900 hover:bg-pink-600 text-zinc-400 hover:text-white transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-900 hover:bg-blue-600 text-zinc-400 hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profile.contact.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-900 hover:bg-[#FF6719] text-zinc-400 hover:text-white transition-colors"
                title="Substack"
              >
                <FileText className="w-4 h-4" />
              </a>
              <a
                href={profile.contact.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-900 hover:bg-emerald-600 text-zinc-400 hover:text-white transition-colors"
                title="Linktree"
              >
                <TreePine className="w-4 h-4" />
              </a>
              <a
                href={profile.contact.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-900 hover:bg-red-600 text-zinc-400 hover:text-white transition-colors"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              {profile.contact.github && (
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-purple-600 text-zinc-400 hover:text-white transition-colors"
                  title="GitHub Repository"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#d9823e]">
              Sections
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Featured Works</a></li>
              <li><a href="#journalism" className="hover:text-white transition-colors">The Hans India Bylines</a></li>
              <li><a href="#the-lit-scroll" className="hover:text-white transition-colors">The Lit Scroll (Group E)</a></li>
              <li><a href="#substack" className="hover:text-white transition-colors">Substack Publications</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About & Experience</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Recommendations & Feedback</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact & Connect</a></li>
            </ul>
          </div>

          {/* Direct Actions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#d9823e]">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-white/10 text-white font-medium hover:border-[#d9823e]/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#d9823e]" />
                </div>
              </a>
              <a
                href={`mailto:${profile.contact.email1}`}
                className="block p-3 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-white/10 text-white font-medium hover:border-[#d9823e]/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span>Direct Email</span>
                  <Mail className="w-3.5 h-3.5 text-[#d9823e]" />
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright & Back to top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-3 flex-wrap">
            <span>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved &bull; IIMC Dhenkanal.</span>
            
            {onOpenUnlockModal && (
              <button
                id="footer-admin-login-btn"
                onClick={onOpenUnlockModal}
                className="text-zinc-500 hover:text-[#d9823e] transition-colors flex items-center gap-1 cursor-pointer"
                title={currentMode === 'editor' ? "Ruchita's Admin Active" : "Owner / Admin Login"}
              >
                <Lock className="w-3 h-3 text-[#d9823e]" />
                <span>{currentMode === 'editor' ? "Studio Active" : "Admin Login"}</span>
              </button>
            )}
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-zinc-900 hover:bg-[#d9823e] text-zinc-400 hover:text-black border border-white/10 transition-all flex items-center gap-1.5 font-bold cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
