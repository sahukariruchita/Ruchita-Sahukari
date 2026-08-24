import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Copy, 
  Check, 
  BookOpen, 
  Calendar, 
  Tag, 
  CheckCircle2, 
  Share2, 
  Play, 
  Sparkles, 
  FileText,
  Clock,
  Laptop
} from 'lucide-react';
import { WorkItem } from '../types';

interface StoryModalProps {
  work: WorkItem | null;
  onClose: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ work, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!work) return null;

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(work.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const getPlatformColor = (platform: string) => {
    if (platform.includes('Hans')) return 'bg-blue-600';
    if (platform.includes('Substack')) return 'bg-[#FF6719]';
    if (platform.includes('Instagram') || platform.includes('Lit Scroll')) return 'bg-gradient-to-r from-pink-600 to-amber-600';
    return 'bg-[#d9823e]';
  };

  return (
    <div 
      id="story-preview-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div 
        id="story-preview-modal-content"
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#141414] border border-white/20 shadow-2xl text-white flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-20 bg-[#141414]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold text-white uppercase tracking-wider ${getPlatformColor(work.publicationOrPlatform)}`}>
              {work.publicationOrPlatform}
            </span>
            <span className="text-xs text-zinc-400 font-mono">
              &bull; {work.date}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              title="Copy link to clipboard"
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors flex items-center gap-1 text-xs"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Link'}</span>
            </button>

            <button
              id="story-modal-close-btn"
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Visual Header Image if exists */}
          {work.imageUrl && (
            <div className="relative h-60 sm:h-72 w-full rounded-2xl overflow-hidden bg-zinc-950 border border-white/10">
              <img
                src={work.imageUrl}
                alt={work.title}
                className="w-full h-full object-cover filter grayscale-[20%]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
              
              {work.readTimeOrDuration && (
                <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/10 text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#d9823e]" />
                  <span>{work.readTimeOrDuration}</span>
                </div>
              )}
            </div>
          )}

          {/* Headline */}
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            {work.title}
          </h2>

          {/* Excerpt / Lead */}
          <div className="p-4 rounded-xl bg-zinc-900/90 border-l-4 border-[#d9823e] text-sm sm:text-base text-zinc-200 leading-relaxed font-editorial italic">
            "{work.excerpt}"
          </div>

          {/* Full Description & Context */}
          {work.fullDescription && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Reporting Context & Overview
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                {work.fullDescription}
              </p>
            </div>
          )}

          {/* Key Takeaways */}
          {work.keyTakeaways && work.keyTakeaways.length > 0 && (
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#d9823e] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Key Story Points & Investigation Takeaways</span>
              </h4>
              <ul className="space-y-2">
                {work.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#d9823e] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {work.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-zinc-900 border border-white/10 text-xs text-zinc-400 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>

        </div>

        {/* Modal Sticky Bottom Action Footer */}
        <div className="sticky bottom-0 bg-[#141414]/95 backdrop-blur-md px-6 py-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-zinc-400 text-center sm:text-left">
            Redirecting to: <span className="text-white font-semibold">{work.publicationOrPlatform}</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 hover:text-white text-xs font-semibold"
            >
              Close
            </button>

            <a
              id="modal-direct-read-btn"
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#d9823e]/25"
            >
              {work.format === 'app' || work.url.includes('vercel.app') ? (
                <>
                  <Laptop className="w-3.5 h-3.5" />
                  <span>Launch Live Web App</span>
                </>
              ) : work.format === 'reel' ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>Watch on Instagram</span>
                </>
              ) : (
                <>
                  <span>Read Original Story</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </>
              )}
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
