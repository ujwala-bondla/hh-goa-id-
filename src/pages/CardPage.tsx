import React, { useState, useEffect } from 'react';
import { PageRoute, BuilderCardData } from '../types';
import { CardPreview } from '../components/CardPreview';
import { calculateBuilderRank } from '../utils/rankCalculator';
import { ArrowRight, ArrowLeft, Terminal, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

interface CardPageProps {
  data: BuilderCardData;
  onNavigate: (page: PageRoute) => void;
}

export const CardPage: React.FC<CardPageProps> = ({ data, onNavigate }) => {
  const [revealStage, setRevealStage] = useState(0);

  // Fast sequential reveal animation under 1 second
  useEffect(() => {
    const t1 = setTimeout(() => setRevealStage(1), 150);
    const t2 = setTimeout(() => setRevealStage(2), 350);
    const t3 = setTimeout(() => setRevealStage(3), 550);
    const t4 = setTimeout(() => setRevealStage(4), 800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 min-h-[80vh] flex flex-col justify-center items-center text-center">
      
      {/* Above Context Label */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-medium uppercase tracking-wider">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>IDENTITY GENERATED & LOCKED</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold font-display text-white uppercase tracking-tight">
          YOUR BUILDER IDENTITY
        </h1>
        <p className="text-xs sm:text-sm font-sans text-zinc-400">
          HH GOA 2026 • OFFICIAL ACCESS PASS
        </p>
      </div>

      {/* Centered Large Generated Card Container with Reveal Animation */}
      <div className="relative w-full max-w-md mx-auto my-4">
        
        {/* Scanning Laser Line Effect during reveal */}
        {revealStage < 4 && (
          <div className="absolute inset-x-0 h-1 bg-amber-400 shadow-[0_0_20px_#f59e0b] animate-scan-line z-30 pointer-events-none" />
        )}

        {/* Ambient Glow Aura */}
        <div className="absolute -inset-2 bg-gradient-to-r from-amber-500/20 via-amber-300/10 to-amber-500/20 rounded-3xl filter blur-xl opacity-60 pointer-events-none" />

        {/* Card Component Container */}
        <div
          className={`transition-all duration-500 transform ${
            revealStage === 0
              ? 'scale-95 opacity-0 blur-md'
              : revealStage === 1
              ? 'scale-98 opacity-50 blur-sm'
              : revealStage === 2
              ? 'scale-100 opacity-90'
              : 'scale-100 opacity-100'
          }`}
        >
          <CardPreview data={data} />
        </div>

      </div>

      {/* Below Branding Label */}
      {(() => {
        const rank = calculateBuilderRank(data.stack);
        return (
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
            <div
              className="px-3 py-1 rounded-full flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px]"
              style={{ backgroundColor: rank.bgColor, color: rank.color, border: `1px solid ${rank.borderColor}` }}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>BUILDER RANK: {rank.title}</span>
            </div>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-500">15.2993° N 74.1240° E</span>
            <span className="text-zinc-600">•</span>
            <span className="text-amber-400 font-bold">#FrameInGoa</span>
          </div>
        );
      })()}

      {/* Action Buttons */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
        
        <button
          onClick={() => onNavigate('share')}
          className="w-full flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-base font-sans tracking-wide transition-all shadow-xl shadow-amber-500/25 cursor-pointer transform hover:-translate-y-0.5"
        >
          <span>PROCEED TO SHARE & DOWNLOAD</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          onClick={() => onNavigate('customize')}
          className="w-full sm:w-auto px-6 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white font-sans text-xs font-semibold border border-zinc-800 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>EDIT DETAILS</span>
        </button>

      </div>

    </div>
  );
};
