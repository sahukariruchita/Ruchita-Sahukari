import React from 'react';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  ExternalLink, 
  ArrowRight, 
  Award,
  CheckCircle2,
  HeartHandshake,
  Camera,
  ShieldCheck,
  Laptop
} from 'lucide-react';
import { UserProfile } from '../types';

interface AboutExperienceSectionProps {
  profile: UserProfile;
  onOpenChangePhoto?: () => void;
}

export const AboutExperienceSection: React.FC<AboutExperienceSectionProps> = ({ profile, onOpenChangePhoto }) => {
  return (
    <section id="about" className="py-20 bg-[#0e0e0e] text-white border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-[#d9823e]" />
              <span className="text-xs uppercase tracking-widest text-[#d9823e] font-bold">
                BACKGROUND & MILESTONES
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              About Me & Experience
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl font-sans">
              Shaped by field reporting, academic rigor at IIMC Dhenkanal, and a relentless drive for inclusive storytelling.
            </p>
          </div>
        </div>

        {/* 2-Column Layout: Left Narrative & Experience, Right Portrait & Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Narrative & Timeline */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Narrative Card */}
            <div className="p-7 sm:p-8 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d9823e]">
                  A storyteller. A listener. A communicator.
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-white leading-snug">
                Amplifying unheard voices through ethical journalism and purposeful communications.
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                {profile.extendedBio}
              </p>

              {/* Dignity, Equality & Professional Space Callout */}
              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-[#d9823e]/30 space-y-2">
                <div className="flex items-center gap-2 text-[#d9823e] font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-[#d9823e]" />
                  <span>Navigating Life with Osteogenesis Imperfecta</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                  I navigate life with Osteogenesis Imperfecta (Brittle Bone Disease). This is neither a limitation nor a matter of concern—I deserve and claim my rightful space with equality, respect, and professional dignity in every newsroom, field assignment, and editorial collaboration.
                </p>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                Whether investigating the lack of wheelchair accessibility in festive pandals for <em>The Hans India</em>, anchoring vertical video news shorts for <em>The Lit Scroll</em>, or crafting donor advocacy copy for child welfare foundations, my focus remains constant: ensuring every piece of communication is authentic, clear, and impactful.
              </p>
              
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                  <MapPin className="w-4 h-4 text-[#d9823e]" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                  <GraduationCap className="w-4 h-4 text-[#d9823e]" />
                  <span>IIMC Dhenkanal ('26)</span>
                </div>
              </div>
            </div>

            {/* Experience & Education Timeline */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#d9823e]" />
                <h3 className="font-serif text-2xl font-bold text-white">
                  Education & Experience Timeline
                </h3>
              </div>

              <div className="relative pl-6 sm:pl-8 border-l-2 border-zinc-800 space-y-8">
                {profile.experience.map((exp, idx) => (
                  <div key={idx} className="relative group">
                    
                    {/* Node Dot */}
                    <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-all ${
                      exp.highlight 
                        ? 'bg-[#d9823e] border-black ring-4 ring-[#d9823e]/20' 
                        : 'bg-zinc-800 border-zinc-600 group-hover:border-[#d9823e]'
                    }`} />

                    <div className="p-5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 hover:border-[#d9823e]/40 transition-all space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#d9823e] px-2.5 py-0.5 rounded bg-[#d9823e]/10 border border-[#d9823e]/20">
                          {exp.period}
                        </span>
                        {exp.highlight && (
                          <span className="text-[10px] uppercase tracking-wider font-bold text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">
                            Current Milestone
                          </span>
                        )}
                      </div>

                      <h4 className="font-serif text-lg font-bold text-white group-hover:text-[#d9823e] transition-colors">
                        {exp.role}
                      </h4>

                      <div className="text-xs font-semibold text-zinc-400">
                        {exp.organization}
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pt-1">
                        {exp.description}
                      </p>

                      {exp.highlight && (
                        <div className="pt-2 flex flex-wrap items-center gap-2">
                          <a
                            id="timeline-ethicly-link"
                            href="https://ethicly-your-digital-journalism-men.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/50 text-emerald-300 text-xs font-semibold transition-colors"
                          >
                            <Laptop className="w-3.5 h-3.5" />
                            <span>Explore Ethicly App</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Portrait & Quote Frame */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="relative rounded-2xl bg-zinc-900 border border-white/15 overflow-hidden shadow-2xl">
              
              {/* Photo 2: Horizontal / Landscape Photo Container */}
              <div className="relative aspect-[16/11] w-full bg-zinc-950 overflow-hidden group">
                <img
                  src={profile.aboutImageUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop"}
                  alt={`${profile.name} - Field & Dispatch Photo`}
                  className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Photo Badge (Editorial label or edit badge) */}
                {onOpenChangePhoto ? (
                  <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-[#d9823e]/40 text-[10px] font-mono font-bold text-[#d9823e]">
                    PHOTO 2: ABOUT / FIELD
                  </div>
                ) : null}

                {/* Change Photo Button Trigger */}
                {onOpenChangePhoto && (
                  <button
                    id="about-change-photo-btn"
                    onClick={onOpenChangePhoto}
                    className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-xl bg-black/80 hover:bg-[#d9823e] text-zinc-200 hover:text-black border border-white/20 hover:border-[#d9823e] backdrop-blur-md text-xs font-semibold flex items-center gap-1.5 transition-all shadow-lg hover:scale-105 cursor-pointer"
                    title="Change About Photo"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Change Photo</span>
                  </button>
                )}
              </div>

              {/* Quote Block in dark editorial styling */}
              <div className="p-6 sm:p-7 bg-zinc-900 border-t border-white/10 text-white space-y-3">
                <div className="text-[#d9823e] font-serif text-3xl font-bold leading-none">“</div>
                <blockquote className="font-editorial text-base sm:text-lg italic font-medium leading-snug text-zinc-200 -mt-2">
                  "I don't just write stories. I bring clarity to information, voice to people and purpose to communication."
                </blockquote>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
                  <span>Ruchita Sahukari</span>
                  <span className="font-script text-xl font-bold text-[#d9823e] normal-case tracking-normal">
                    S. Ruchita
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
