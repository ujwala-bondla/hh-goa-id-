import React from 'react';
import { Terminal } from 'lucide-react';

export const BuilderManifesto: React.FC = () => {
  return (
    <section className="py-16 border-t border-zinc-800/80 bg-zinc-950/80 relative overflow-hidden">
      {/* Background Subtle Tech Lines */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-4">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs font-bold uppercase tracking-widest">
          <Terminal className="w-3.5 h-3.5" />
          BUILDER MANIFESTO
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display text-white tracking-tight leading-tight uppercase">
          BUILD SOMETHING. <br />
          <span className="text-zinc-500">BREAK SOMETHING.</span> <br />
          <span className="text-amber-400">SHIP SOMETHING.</span>
        </h2>

        <p className="text-sm sm:text-base font-mono text-zinc-400 max-w-lg mx-auto pt-2">
          `No perfect ideas. Just things worth building.`
        </p>

        <div className="pt-4 flex items-center justify-center gap-3 text-xs font-mono text-zinc-500">
          <span>15.2993° N</span>
          <span>•</span>
          <span className="text-amber-400 font-bold">HH GOA 2026</span>
          <span>•</span>
          <span>74.1240° E</span>
        </div>

      </div>
    </section>
  );
};
