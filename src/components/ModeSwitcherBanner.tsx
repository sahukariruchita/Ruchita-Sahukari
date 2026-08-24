import React, { useState } from 'react';
import { 
  Briefcase, 
  Edit3, 
  Eye, 
  Lock, 
  Unlock, 
  Copy, 
  Check, 
  Share2, 
  FileText, 
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Camera,
  LogOut,
  Globe,
  Key
} from 'lucide-react';
import { PortfolioMode, UserProfile } from '../types';

interface ModeSwitcherBannerProps {
  mode: PortfolioMode;
  onSwitchMode: (targetMode: PortfolioMode) => void;
  onOpenEditor: () => void;
  onOpenChangePhoto?: () => void;
  onOpenShareModal: () => void;
  profile: UserProfile;
  worksCount: number;
}

export const ModeSwitcherBanner: React.FC<ModeSwitcherBannerProps> = ({
  mode,
  onSwitchMode,
  onOpenEditor,
  onOpenChangePhoto,
  onOpenShareModal,
  profile,
  worksCount
}) => {
  const [copiedType, setCopiedType] = useState<'public' | 'admin' | null>(null);

  // Compute clean public and admin URLs
  const currentOrigin = window.location.origin;
  const publicOrigin = currentOrigin.includes('ais-dev-')
    ? currentOrigin.replace('ais-dev-', 'ais-pre-')
    : currentOrigin;

  const publicUrl = `${publicOrigin}/`;
  const adminUrl = `${publicOrigin}/?edit=ruchita`;

  const copyToClipboard = (text: string, type: 'public' | 'admin') => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2500);
    }
  };

  // When in public mode: don't show any distracting banner across the top!
  if (mode === 'public' || mode === 'employer') {
    return null;
  }

  // Admin / Creator Mode Banner
  return (
    <div 
      id="admin-mode-banner"
      className="w-full bg-gradient-to-r from-amber-950/80 via-zinc-900 to-zinc-950 border-b border-[#d9823e]/40 px-3 sm:px-6 py-2 text-xs text-zinc-300 z-50 sticky top-0 backdrop-blur-md shadow-xl"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
        
        {/* Left: Admin Status & Explanation */}
        <div className="flex items-center gap-2.5 text-center md:text-left flex-wrap justify-center md:justify-start">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#d9823e]/25 border border-[#d9823e]/60 text-[#d9823e] text-[11px] font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ruchita's Admin Studio</span>
          </span>
          <span className="text-zinc-300 text-xs hidden lg:inline">
            You can edit content, change pictures, and manage works. Changes are automatically published live for everyone!
          </span>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap justify-center">
          
          {/* Copy Public Link (for others) */}
          <button
            id="admin-btn-copy-public-link"
            onClick={() => copyToClipboard(publicUrl, 'public')}
            className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 border border-white/10 transition-all cursor-pointer"
            title="Copy clean public link for employers and readers (no edit buttons)"
          >
            {copiedType === 'public' ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Public Link Copied!</span>
              </>
            ) : (
              <>
                <Globe className="w-3 h-3 text-emerald-400" />
                <span>Copy Share Link (for others)</span>
              </>
            )}
          </button>

          {/* Copy Secret Admin Link (for Ruchita) */}
          <button
            id="admin-btn-copy-admin-link"
            onClick={() => copyToClipboard(adminUrl, 'admin')}
            className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 border border-white/10 transition-all cursor-pointer"
            title="Copy your secret admin link to bookmark for editing"
          >
            {copiedType === 'admin' ? (
              <>
                <Check className="w-3 h-3 text-[#d9823e]" />
                <span className="text-[#d9823e]">Admin Link Copied!</span>
              </>
            ) : (
              <>
                <Key className="w-3 h-3 text-[#d9823e]" />
                <span>Copy My Edit Link</span>
              </>
            )}
          </button>

          {/* Preview Public View */}
          <button
            id="admin-btn-preview-public"
            onClick={() => onSwitchMode('public')}
            className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 border border-white/10 transition-all cursor-pointer"
            title="Preview clean public view without edit controls"
          >
            <Eye className="w-3 h-3 text-blue-400" />
            <span className="hidden sm:inline">Preview Public View</span>
          </button>

          {/* Manage Works Modal */}
          <button
            id="admin-btn-manage-work"
            onClick={onOpenEditor}
            className="px-3 py-1 rounded-lg bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Edit3 className="w-3 h-3" />
            <span>Manage ({worksCount})</span>
          </button>

          {/* Change Photos Modal */}
          {onOpenChangePhoto && (
            <button
              id="admin-btn-change-photos"
              onClick={onOpenChangePhoto}
              className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-[#d9823e] text-xs font-semibold flex items-center gap-1 border border-[#d9823e]/30 transition-all cursor-pointer"
              title="Change Profile & Field Photos"
            >
              <Camera className="w-3 h-3" />
              <span className="hidden sm:inline">Photos</span>
            </button>
          )}

          {/* Exit Admin */}
          <button
            id="admin-btn-exit"
            onClick={() => onSwitchMode('public')}
            className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            title="Exit Admin Studio"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </div>
  );
};
