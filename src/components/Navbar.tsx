import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Sparkles, 
  Menu, 
  X, 
  ExternalLink, 
  Edit3, 
  MessageSquareQuote, 
  BookOpen, 
  Film, 
  Send,
  User,
  Share2,
  Check,
  Camera
} from 'lucide-react';
import { UserProfile, PortfolioMode } from '../types';

interface NavbarProps {
  profile: UserProfile;
  mode?: PortfolioMode;
  onOpenEditor: () => void;
  onOpenChangePhoto?: () => void;
  onOpenShareModal?: () => void;
  onSwitchMode?: (targetMode: PortfolioMode) => void;
  worksCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  profile, 
  mode = 'editor',
  onOpenEditor, 
  onOpenChangePhoto, 
  onOpenShareModal,
  onSwitchMode,
  worksCount 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShareClick = () => {
    if (onOpenShareModal) {
      onOpenShareModal();
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Work', href: '#work' },
    { label: 'Journalism', href: '#journalism' },
    { label: 'The Lit Scroll', href: '#the-lit-scroll' },
    { label: 'Substack', href: '#substack' },
    { label: 'Communications', href: '#communications' },
    { label: 'About', href: '#about' },
    { label: 'Recommendations', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0d0d0d]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Monogram Brand Logo */}
        <a 
          id="nav-brand-logo"
          href="#hero" 
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#d9823e] to-[#a35920] flex items-center justify-center shadow-lg shadow-[#d9823e]/20 group-hover:scale-105 transition-transform duration-300">
            <span className="font-serif font-bold text-lg text-black tracking-tighter">RS.</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold text-white tracking-wide group-hover:text-[#d9823e] transition-colors">
              {profile.name}
            </span>
            <span className="text-[11px] tracking-widest text-zinc-400 uppercase font-sans -mt-0.5">
              Journalism & Comms
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav-links" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              href={link.href}
              className="px-3 py-1.5 text-xs xl:text-sm font-medium text-zinc-300 hover:text-[#d9823e] hover:bg-white/5 rounded-md transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div id="nav-cta-actions" className="hidden md:flex items-center gap-2.5">
          
          {mode === 'editor' ? (
            <>
              {/* Change Profile Photo Button */}
              {onOpenChangePhoto && (
                <button
                  id="nav-btn-change-photo"
                  onClick={onOpenChangePhoto}
                  title="Change Profile Picture"
                  className="p-2 rounded-lg text-zinc-300 hover:text-white bg-zinc-900 border border-white/10 hover:border-[#d9823e]/50 transition-all flex items-center gap-1.5 text-xs"
                >
                  <Camera className="w-4 h-4 text-[#d9823e]" />
                  <span className="hidden xl:inline">Change Photo</span>
                </button>
              )}

              {/* Share Portfolio Button */}
              <button
                id="nav-btn-share"
                onClick={handleShareClick}
                title="Share Portfolio Links"
                className="p-2 rounded-lg text-zinc-300 hover:text-white bg-zinc-900 border border-white/10 hover:border-[#d9823e]/50 transition-all flex items-center gap-1.5 text-xs"
              >
                <Share2 className="w-4 h-4 text-[#d9823e]" />
                <span className="hidden xl:inline">Share</span>
              </button>

              {/* Edit / Manage Portfolio Button */}
              <button
                id="nav-btn-edit-portfolio"
                onClick={onOpenEditor}
                className="px-3.5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-white/15 hover:border-[#d9823e]/60 transition-all text-xs font-semibold flex items-center gap-1.5 shadow-sm"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#d9823e]" />
                <span>Manage & Add Work</span>
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[#d9823e]/20 text-[#d9823e] text-[10px]">
                  {worksCount}
                </span>
              </button>
            </>
          ) : (
            <>
              {/* Employer Mode: Verified badge + Share + Contact */}
              <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Verified Candidate Dossier</span>
              </span>

              <button
                id="nav-btn-share-employer"
                onClick={handleShareClick}
                title="Share Portfolio Links"
                className="p-2 rounded-lg text-zinc-300 hover:text-white bg-zinc-900 border border-white/10 hover:border-[#d9823e]/50 transition-all flex items-center gap-1.5 text-xs"
              >
                <Share2 className="w-4 h-4 text-[#d9823e]" />
                <span className="hidden xl:inline">Share Dossier</span>
              </button>
            </>
          )}

          {/* Resume Quick Redirect */}
          <a
            id="nav-btn-resume-cta"
            href={profile.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-[#d9823e] hover:bg-[#c4712f] text-black font-semibold text-xs tracking-wide transition-all shadow-md shadow-[#d9823e]/25 hover:shadow-lg hover:shadow-[#d9823e]/40 flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View Resume</span>
            <ExternalLink className="w-3 h-3 opacity-75" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-2">
          {mode === 'editor' && onOpenChangePhoto && (
            <button
              id="mobile-change-photo-btn"
              onClick={onOpenChangePhoto}
              className="p-2 rounded-lg bg-zinc-800 text-[#d9823e] border border-white/10"
              title="Change Photo"
            >
              <Camera className="w-4 h-4" />
            </button>
          )}

          {mode === 'editor' && (
            <button
              id="mobile-manage-btn"
              onClick={onOpenEditor}
              className="p-2 rounded-lg bg-zinc-800 text-[#d9823e] border border-white/10"
              title="Edit Works"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          )}
          
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-zinc-900 border border-white/10 text-white hover:text-[#d9823e] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden bg-[#121212] border-b border-white/10 px-4 pt-3 pb-6 space-y-2 mt-2 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-1.5 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                id={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-[#d9823e] hover:bg-white/5 rounded-md"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            {mode === 'editor' ? (
              <button
                id="mobile-drawer-manage-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEditor();
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-zinc-800 text-white text-xs font-semibold flex items-center justify-center gap-2 border border-white/10"
              >
                <Edit3 className="w-4 h-4 text-[#d9823e]" />
                <span>Add or Edit Work ({worksCount} items)</span>
              </button>
            ) : (
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 px-4 rounded-lg bg-zinc-800 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-2 border border-white/10"
              >
                <Send className="w-4 h-4 text-[#d9823e]" />
                <span>Get in Touch / Hire Ruchita</span>
              </a>
            )}

            <a
              id="mobile-drawer-resume-btn"
              href={profile.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-[#d9823e] text-black text-xs font-bold flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>View Full Resume</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
