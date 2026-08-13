import React, { useState, useEffect } from 'react';
import { ArrowRight, Terminal, ExternalLink, Sparkles, MapPin, Code2 } from 'lucide-react';
import { RadarGraphic } from './RadarGraphic';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const [initStep, setInitStep] = useState(0);

  // Animated terminal indicator typing simulation
  useEffect(() => {
    const steps = [
      '> INITIALIZING BUILDER_ID...',
      '> CONNECTING TO GOA_NODE...',
      '> READY_TO_SHIP.EXE',
    ];
    const timer = setInterval(() => {
      setInitStep((prev) => (prev + 1) % steps.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const terminalTexts = [
    '> INITIALIZING BUILDER_ID...',
    '> CONNECTING TO GOA_NODE...',
    '> READY_TO_SHIP.EXE',
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 border-b border-zinc-800/80 bg-[#080A0E] bg-tech-grid bg-noise-grain">
      
      {/* Background Interactive Radar Signature Graphic */}
      <RadarGraphic />

      {/* Top Floating Coordinates & Technical Labels */}
      <div className="absolute top-4 left-4 right-4 max-w-6xl mx-auto flex items-center justify-between text-[10px] font-mono text-zinc-500 z-10 pointer-events-none hidden sm:flex">
        <div className="flex items-center gap-3">
          <span className="text-amber-400 font-bold">15.2993° N  74.1240° E</span>
          <span>•</span>
          <span>HACKER HOUSE / GOA / INDIA</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-emerald-400 font-bold">BUILD MODE: ON</span>
          <span>•</span>
          <span>BUILD • SHIP • SHARE</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        
        {/* Event Badge & Link */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold tracking-wider shadow-lg">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>HACKER HOUSE / GOA / INDIA</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-400 text-xs font-mono">
            <span>BUILD • SHIP • SHARE</span>
          </div>

          <a 
            href="https://hhgoa.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-400/60 text-zinc-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
          >
            <span>hhgoa.com</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Large Editorial Typography */}
        <div className="text-center max-w-5xl mx-auto space-y-4">
          
          {/* Main Giant HH GOA 2026 Display */}
          <div className="inline-block relative">
            <h1 className="text-6xl sm:text-8xl md:text-9xl font-black font-display tracking-tight text-white uppercase leading-[0.9] select-none">
              HH <span className="text-amber-400">GOA</span> <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                2026
              </span>
            </h1>

            {/* Corner Bracket accents on headline */}
            <span className="absolute -top-2 -left-4 text-amber-500/50 font-mono text-sm hidden sm:inline">+</span>
            <span className="absolute -top-2 -right-4 text-amber-500/50 font-mono text-sm hidden sm:inline">+</span>
          </div>

          {/* Editorial Headline */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-slate-100 tracking-tight max-w-3xl mx-auto leading-tight pt-2">
            BUILDERS DON’T WAIT. <br />
            <span className="text-amber-400 uppercase tracking-wide">THEY SHIP.</span>
          </h2>

          <p className="text-base sm:text-xl text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed pt-1">
            Generate and claim your official Hacker House Goa 2026 Builder ID Card & PFP frame. <br className="hidden sm:inline" />
            Share with <span className="text-amber-400 font-bold font-mono">#FrameInGoa</span>.
          </p>

          {/* Animated Terminal Indicator Indicator */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/80 border border-zinc-800 text-xs font-mono text-amber-400 shadow-inner">
              <Terminal className="w-3.5 h-3.5 text-amber-400" />
              <span className="min-w-[210px] text-left">{terminalTexts[initStep]}</span>
              <span className="w-1.5 h-3 bg-amber-400 animate-cursor-blink" />
            </div>
          </div>

          {/* CTA Action Button */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStart}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-base sm:text-lg font-display tracking-wider transition-all transform hover:-translate-y-1 active:translate-y-0 shadow-xl shadow-amber-500/20 cursor-pointer group"
            >
              <Sparkles className="w-5 h-5 fill-black group-hover:rotate-12 transition-transform" />
              <span>INITIALIZE BUILDER CARD</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Key Event Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>OCTOBER 28–31, 2026 • GOA, INDIA</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800">
              <Code2 className="w-3.5 h-3.5 text-amber-400" />
              <span>100% FREE • NO REGISTRATION REQUIRED</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
