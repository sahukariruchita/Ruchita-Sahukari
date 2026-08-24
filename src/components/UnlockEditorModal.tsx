import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Unlock, 
  Edit3, 
  Briefcase, 
  Eye, 
  ShieldCheck, 
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Key
} from 'lucide-react';
import { PortfolioMode } from '../types';

interface UnlockEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmSwitch: (targetMode: PortfolioMode) => void;
  currentMode: PortfolioMode;
}

export const UnlockEditorModal: React.FC<UnlockEditorModalProps> = ({
  isOpen,
  onClose,
  onConfirmSwitch,
  currentMode
}) => {
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleUnlock = () => {
    // Allows PIN verification (2026 or 1234 or empty direct switch)
    if (pinInput && pinInput !== '2026' && pinInput !== '1234' && pinInput !== 'ruchita') {
      setErrorMsg('Incorrect Passcode. (Tip: Default passcode is 2026)');
      return;
    }
    setErrorMsg(null);
    onConfirmSwitch('editor');
    onClose();
  };

  const handleDirectSwitch = () => {
    onConfirmSwitch('editor');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md rounded-3xl bg-[#141414] border border-white/15 p-6 sm:p-7 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#d9823e]/20 text-[#d9823e]">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">
                Ruchita's Admin Login
              </h3>
              <p className="text-xs text-zinc-400">Unlock full editing, photo changing & management</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Explanatory comparison */}
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-zinc-300 space-y-1">
            <div className="font-bold text-emerald-400 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Public Share Link (Current for Visitors)</span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Clean, read-only experience for recruiters and readers. All edit buttons and settings are hidden.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#d9823e]/15 border border-[#d9823e]/40 text-zinc-300 space-y-1">
            <div className="font-bold text-[#d9823e] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Admin Studio Mode</span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Full administrative access to edit content, change pictures, add bylines, and auto-write with Gemini AI.
            </p>
          </div>
        </div>

        {/* Passcode Input */}
        <div className="space-y-2">
          <label className="block text-zinc-300 font-bold uppercase tracking-wider text-[11px]">
            Enter Passcode (Default: 2026)
          </label>
          <div className="flex gap-2">
            <input
              type="password"
              maxLength={10}
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setErrorMsg(null);
              }}
              placeholder="Enter passcode 2026"
              className="flex-1 bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-xs font-mono focus:border-[#d9823e] focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleUnlock();
              }}
              autoFocus
            />
            <button
              onClick={handleUnlock}
              className="px-4 py-2.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shrink-0 cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>Unlock</span>
            </button>
          </div>
          {errorMsg && (
            <p className="text-rose-400 text-[11px]">{errorMsg}</p>
          )}
        </div>

        {/* Quick Action footer */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-zinc-400 hover:text-white cursor-pointer"
          >
            Stay in Public View
          </button>

          <button
            type="button"
            onClick={handleDirectSwitch}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <span>Direct Admin Access</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#d9823e]" />
          </button>
        </div>

      </div>
    </div>
  );
};
