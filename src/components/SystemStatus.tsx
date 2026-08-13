import React from 'react';
import { Terminal, CheckCircle2, ShieldCheck, Activity } from 'lucide-react';

interface SystemStatusProps {
  hasPhoto: boolean;
  hasDetails: boolean;
  isCanvasReady: boolean;
}

export const SystemStatus: React.FC<SystemStatusProps> = ({
  hasPhoto,
  hasDetails,
  isCanvasReady,
}) => {
  return (
    <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-xl p-3.5 sm:p-4 font-mono text-xs shadow-inner">
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2 mb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-bold text-zinc-300 tracking-wider uppercase text-[11px]">
            SYSTEM STATUS
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          <Activity className="w-3 h-3 animate-pulse" />
          <span>LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
        
        {/* Photo Engine */}
        <div className="flex items-center gap-2 p-1.5 rounded bg-zinc-900/60 border border-zinc-800/60">
          <span
            className={`w-2 h-2 rounded-full ${
              hasPhoto ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-amber-400 animate-ping'
            }`}
          />
          <span className="text-zinc-400">PHOTO ENGINE</span>
          <span className={`ml-auto font-bold ${hasPhoto ? 'text-emerald-400' : 'text-amber-400'}`}>
            {hasPhoto ? 'READY' : 'STANDBY'}
          </span>
        </div>

        {/* Card Engine */}
        <div className="flex items-center gap-2 p-1.5 rounded bg-zinc-900/60 border border-zinc-800/60">
          <span
            className={`w-2 h-2 rounded-full ${
              hasDetails ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-zinc-500'
            }`}
          />
          <span className="text-zinc-400">CARD ENGINE</span>
          <span className={`ml-auto font-bold ${hasDetails ? 'text-emerald-400' : 'text-zinc-400'}`}>
            {hasDetails ? 'READY' : 'WAITING'}
          </span>
        </div>

        {/* Export Engine */}
        <div className="flex items-center gap-2 p-1.5 rounded bg-zinc-900/60 border border-zinc-800/60">
          <span
            className={`w-2 h-2 rounded-full ${
              isCanvasReady ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-zinc-500'
            }`}
          />
          <span className="text-zinc-400">EXPORT ENGINE</span>
          <span className={`ml-auto font-bold ${isCanvasReady ? 'text-emerald-400' : 'text-zinc-400'}`}>
            {isCanvasReady ? 'READY' : 'ACTIVE'}
          </span>
        </div>

        {/* X Share */}
        <div className="flex items-center gap-2 p-1.5 rounded bg-zinc-900/60 border border-zinc-800/60">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
          <span className="text-zinc-400">X SHARE</span>
          <span className="ml-auto font-bold text-emerald-400">READY</span>
        </div>

      </div>
    </div>
  );
};
