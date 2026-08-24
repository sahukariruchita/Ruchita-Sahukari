import React from 'react';
import { 
  ShieldCheck, 
  Megaphone, 
  Users, 
  Sparkles, 
  Target,
  HeartHandshake
} from 'lucide-react';
import { UserProfile } from '../types';

interface ValuesBannerProps {
  values: UserProfile['values'];
}

export const ValuesBanner: React.FC<ValuesBannerProps> = ({ values }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#d9823e]" />;
      case 'Megaphone':
        return <Megaphone className="w-5 h-5 text-[#d9823e]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#d9823e]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#d9823e]" />;
      case 'Target':
        return <Target className="w-5 h-5 text-[#d9823e]" />;
      default:
        return <HeartHandshake className="w-5 h-5 text-[#d9823e]" />;
    }
  };

  return (
    <section id="values-banner" className="bg-[#141414] py-8 border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-6">
          
          {/* Vertical Label */}
          <div className="flex items-center gap-3 shrink-0 border-b lg:border-b-0 lg:border-r border-white/15 pb-3 lg:pb-0 lg:pr-6">
            <div className="px-2.5 py-1 rounded bg-[#d9823e]/20 text-[#d9823e] text-[11px] font-bold tracking-widest uppercase">
              ETHOS
            </div>
            <span className="text-xs uppercase tracking-widest text-zinc-400 font-bold whitespace-nowrap">
              WHAT DRIVES ME
            </span>
          </div>

          {/* Values Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 flex-1">
            {values.map((v, i) => (
              <div 
                key={v.title}
                className="p-3.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800/90 border border-white/5 hover:border-[#d9823e]/40 transition-all duration-200 group"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="p-1.5 rounded-lg bg-black/40 border border-white/10 group-hover:border-[#d9823e]/40 transition-colors">
                    {getIcon(v.iconName)}
                  </div>
                  <h4 className="text-xs font-bold tracking-wider text-white uppercase group-hover:text-[#d9823e] transition-colors">
                    {v.title}
                  </h4>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed group-hover:text-zinc-300">
                  {v.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
