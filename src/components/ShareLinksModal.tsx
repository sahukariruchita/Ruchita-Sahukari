import React, { useState } from 'react';
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  ExternalLink, 
  Globe, 
  Briefcase,
  Edit3, 
  Sparkles,
  ShieldCheck,
  Info,
  Key,
  Lock,
  Unlock,
  Eye
} from 'lucide-react';
import { PortfolioMode } from '../types';

interface ShareLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEditor?: () => void;
  onSwitchMode?: (mode: PortfolioMode) => void;
  currentMode?: PortfolioMode;
}

export const ShareLinksModal: React.FC<ShareLinksModalProps> = ({
  isOpen,
  onClose,
  onOpenEditor,
  onSwitchMode,
  currentMode = 'public'
}) => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  if (!isOpen) return null;

  // Transform private ais-dev URL to the public, always-active ais-pre shared URL
  const currentOrigin = window.location.origin;
  const publicOrigin = currentOrigin.includes('ais-dev-')
    ? currentOrigin.replace('ais-dev-', 'ais-pre-')
    : currentOrigin;

  const publicPortfolioUrl = `${publicOrigin}/`;
  const adminEditUrl = `${publicOrigin}/?edit=ruchita`;
  const journalismUrl = `${publicOrigin}/#journalism`;
  const contactUrl = `${publicOrigin}/#contact`;

  const copyToClipboard = (text: string, type: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2500);
    }
  };

  return (
    <div 
      id="share-links-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div 
        id="share-links-modal-container"
        className="relative w-full max-w-xl rounded-3xl bg-[#141414] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#d9823e]/20 text-[#d9823e]">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                Portfolio Links Hub
              </h3>
              <p className="text-xs text-zinc-400">Two separate links: One to share with others, and one for you to edit</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Link 1: Public Share Link (For Others) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                1. Public Share Link (For Everyone / Employers)
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
              Read-Only View
            </span>
          </div>

          <p className="text-xs text-zinc-300">
            <strong>Send this link to recruiters, editors, and social media.</strong> All edit buttons, photo changers, and admin tools are hidden so visitors cannot modify your portfolio.
          </p>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              readOnly
              value={publicPortfolioUrl}
              className="flex-1 bg-zinc-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-emerald-300 font-mono select-all focus:outline-none"
            />
            <button
              onClick={() => copyToClipboard(publicPortfolioUrl, 'public')}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shrink-0 cursor-pointer shadow-md"
            >
              {copiedType === 'public' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
            <a
              href={publicPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              title="Open public link in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Link 2: Private Admin / Edit Link (For Ruchita Only) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/25 border border-[#d9823e]/50 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-[#d9823e]" />
              <span className="text-xs font-bold text-[#d9823e] uppercase tracking-wider">
                2. Private Admin Link (For You To Edit)
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#d9823e]/20 text-[#d9823e] text-[10px] font-bold">
              👑 Full Edit Access
            </span>
          </div>

          <p className="text-xs text-zinc-300">
            <strong>Bookmark this secret link for yourself.</strong> Opening this link unlocks your Creator Studio so you can change photos, add new articles, edit bios, and manage bylines. Edits are published live to the public link!
          </p>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              readOnly
              value={adminEditUrl}
              className="flex-1 bg-zinc-950 border border-[#d9823e]/30 rounded-xl px-3 py-2 text-xs text-[#d9823e] font-mono select-all focus:outline-none"
            />
            <button
              onClick={() => copyToClipboard(adminEditUrl, 'admin')}
              className="px-3.5 py-2 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs flex items-center gap-1.5 transition-all shrink-0 cursor-pointer shadow-md"
            >
              {copiedType === 'admin' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Admin Link</span>
                </>
              )}
            </button>
            <a
              href={adminEditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              title="Open admin link in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Quick Deep Anchor Links */}
        <div className="space-y-2 pt-2 border-t border-white/10">
          <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
            Direct Section Deep Links (Public)
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-white">Journalism Bylines</div>
                <div className="text-[11px] text-zinc-400 truncate max-w-[170px] font-mono">/#journalism</div>
              </div>
              <button
                onClick={() => copyToClipboard(journalismUrl, 'journalism')}
                className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium cursor-pointer"
              >
                {copiedType === 'journalism' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-white">Direct Contact Form</div>
                <div className="text-[11px] text-zinc-400 truncate max-w-[170px] font-mono">/#contact</div>
              </div>
              <button
                onClick={() => copyToClipboard(contactUrl, 'contact')}
                className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium cursor-pointer"
              >
                {copiedType === 'contact' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex items-center justify-between">
          {onSwitchMode && (
            <button
              onClick={() => {
                onSwitchMode(currentMode === 'editor' ? 'public' : 'editor');
                onClose();
              }}
              className="text-xs font-medium text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {currentMode === 'editor' ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-blue-400" />
                  <span>Switch to Public Preview</span>
                </>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5 text-[#d9823e]" />
                  <span>Unlock Admin Mode on this device</span>
                </>
              )}
            </button>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
