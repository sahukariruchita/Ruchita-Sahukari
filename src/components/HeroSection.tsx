import React from 'react';
import { 
  ArrowRight, 
  BookOpen, 
  Sparkles, 
  FileText, 
  Camera, 
  PenTool, 
  ExternalLink,
  Flame,
  CheckCircle2,
  Award
} from 'lucide-react';
import { UserProfile } from '../types';

interface HeroSectionProps {
  profile: UserProfile;
  onFilterCategory: (category: any) => void;
  onOpenChangePhoto?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile, onFilterCategory, onOpenChangePhoto }) => {
  return (
    <section 
      id="hero" 
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#0d0d0d] text-white border-b border-white/10"
    >
      {/* Background Subtle Gradient & Grid Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#d9823e]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#a35920]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Hero Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & Callout */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status / Badge Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/90 border border-[#d9823e]/40 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-[#d9823e] animate-pulse" />
              <span className="text-xs font-semibold text-zinc-300 tracking-wider uppercase">
                Journalist &bull; Digital Communicator &bull; Storyteller
              </span>
            </div>

            {/* Main Editorial Hero Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.15] text-white tracking-tight">
              Stories that <span className="italic text-[#d9823e] font-semibold">inform</span>. 
              <br />
              Content that <span className="italic text-[#d9823e] font-semibold">connects</span>. 
              <br />
              Communication that creates <span className="italic text-[#d9823e] font-semibold">impact</span>.
            </h1>

            {/* Intro Summary paragraph */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed font-sans">
              <span className="text-white font-medium">I'm {profile.name}</span>, a journalist and communications professional passionate about inclusive storytelling, clear communication and meaningful impact.
            </p>

            {/* Highlighted Tags / Credentials */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-white/10 text-xs text-zinc-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d9823e]" />
                IIMC Dhenkanal (English Journalism)
              </span>
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-white/10 text-xs text-zinc-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d9823e]" />
                The Hans India Bylines
              </span>
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-white/10 text-xs text-zinc-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d9823e]" />
                The Lit Scroll (Group E Lead)
              </span>
            </div>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                id="hero-explore-work-btn"
                href="#work"
                className="px-6 py-3.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-sm tracking-wider uppercase transition-all shadow-lg shadow-[#d9823e]/20 hover:shadow-xl hover:shadow-[#d9823e]/40 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-read-bylines-btn"
                href="#journalism"
                className="px-5 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/15 hover:border-[#d9823e]/50 text-sm font-semibold transition-all flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-[#d9823e]" />
                <span>Read Bylines</span>
              </a>
            </div>

          </div>

          {/* Right Column: Editorial Visual Card with Handwritten Script */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Main Portrait Frame with Press Aesthetic */}
            <div className="relative w-full max-w-md">
              
              {/* Outer decorative borders */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#d9823e]/30 via-zinc-800 to-white/10 blur-sm" />
              
              <div className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/20 shadow-2xl">
                
                {/* Press Stamp Header */}
                <div className="bg-zinc-950 px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                    <span className="text-[11px] font-bold text-zinc-300 press-badge tracking-widest">
                      PRESS CORPS &bull; ON-GROUND DISPATCH
                    </span>
                  </div>
                  <span className="text-[10px] text-[#d9823e] font-mono font-bold bg-[#d9823e]/10 px-2 py-0.5 rounded border border-[#d9823e]/30">
                    IIMC '26
                  </span>
                </div>

                {/* Portrait Image Container */}
                <div className="relative h-80 sm:h-96 w-full bg-zinc-950 overflow-hidden group/portrait">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover object-top transition-all duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Change Profile Photo Button Trigger */}
                  {onOpenChangePhoto && (
                    <button
                      id="hero-change-photo-btn"
                      onClick={onOpenChangePhoto}
                      className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-xl bg-black/80 hover:bg-[#d9823e] text-zinc-200 hover:text-black border border-white/20 hover:border-[#d9823e] backdrop-blur-md text-xs font-semibold flex items-center gap-1.5 transition-all shadow-lg hover:scale-105"
                      title="Change profile picture"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Change Photo</span>
                    </button>
                  )}
                </div>

                {/* Footer Tagline on Card */}
                <div className="p-4 bg-zinc-900/95 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Specialization</div>
                    <div className="text-sm font-medium text-white">Investigative, Accessibility & Digital News</div>
                  </div>
                  {onOpenChangePhoto ? (
                    <button
                      id="hero-camera-action-btn"
                      onClick={onOpenChangePhoto}
                      className="w-10 h-10 rounded-full bg-[#d9823e]/20 hover:bg-[#d9823e] border border-[#d9823e]/40 flex items-center justify-center text-[#d9823e] hover:text-black transition-all cursor-pointer shadow-md"
                      title="Click to change profile picture"
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400" title="Verified Journalist">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* 3 Pillars Section directly from moodboard */}
        <div id="hero-pillars" className="mt-16 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Pillar 01: REPORT */}
          <div 
            onClick={() => onFilterCategory('journalism')}
            className="group relative p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-[#d9823e]/60 transition-all duration-300 cursor-pointer shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold text-[#d9823e] px-2.5 py-1 rounded bg-[#d9823e]/15 border border-[#d9823e]/30">
                01
              </span>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#d9823e] group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#d9823e] transition-colors">
              REPORT
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mt-0.5 mb-2.5">
              Journalism & Reporting
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">
              On-ground stories, features, investigative interviews and civic issues that matter.
            </p>
          </div>

          {/* Pillar 02: CREATE */}
          <div 
            onClick={() => onFilterCategory('the_lit_scroll')}
            className="group relative p-6 rounded-2xl bg-gradient-to-b from-zinc-900/90 to-zinc-900/60 hover:to-zinc-850 border border-white/10 hover:border-[#d9823e]/60 transition-all duration-300 cursor-pointer shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold text-[#d9823e] px-2.5 py-1 rounded bg-[#d9823e]/15 border border-[#d9823e]/30">
                02
              </span>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#d9823e] group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#d9823e] transition-colors">
              CREATE
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mt-0.5 mb-2.5">
              Content & Storytelling
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Articles, blogs, Instagram carousels, video shorts, and digital stories that engage deeply.
            </p>
          </div>

          {/* Pillar 03: COMMUNICATE */}
          <div 
            onClick={() => onFilterCategory('communications')}
            className="group relative p-6 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-[#d9823e]/60 transition-all duration-300 cursor-pointer shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold text-[#d9823e] px-2.5 py-1 rounded bg-[#d9823e]/15 border border-[#d9823e]/30">
                03
              </span>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#d9823e] group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#d9823e] transition-colors">
              COMMUNICATE
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mt-0.5 mb-2.5">
              Corporate Communications
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Communications, PR, campaigns, and content strategy that builds brands and trust.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
