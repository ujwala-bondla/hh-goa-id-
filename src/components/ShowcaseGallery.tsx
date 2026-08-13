import React, { useState } from 'react';
import { Users, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';

export const ShowcaseGallery: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const showcaseBuilders = [
    {
      builderNum: 'BUILDER_042',
      name: 'MITTAPALLI BHARGAV',
      stack: 'FULL STACK / AI',
      title: 'THE SYSTEM ARCHITECT',
      status: 'STATUS / SHIPPING',
      image: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'><rect width='800' height='800' fill='%230b0e14'/><circle cx='400' cy='400' r='380' fill='none' stroke='%23f59e0b' stroke-width='4' opacity='0.3'/><circle cx='400' cy='320' r='140' fill='%23181c24' stroke='%23f59e0b' stroke-width='6'/><path d='M180 680 C 180 520, 620 520, 620 680 Z' fill='%23181c24' stroke='%23f59e0b' stroke-width='6'/><circle cx='350' cy='300' r='18' fill='%23f59e0b'/><circle cx='450' cy='300' r='18' fill='%23f59e0b'/><path d='M350 380 Q400 410 450 380' stroke='%23f59e0b' stroke-width='8' fill='none' stroke-linecap='round'/><text x='400' y='740' font-family='monospace' font-size='28' font-weight='bold' fill='%23f59e0b' text-anchor='middle'>BUILDER // SYSTEM_01</text></svg>`,
      badge: 'VERIFIED BUILDER',
    },
    {
      builderNum: 'BUILDER_108',
      name: 'PRIYA SUNDARAM',
      stack: 'AI LLMs / AGENTS',
      title: 'THE MODEL WHISPERER',
      status: 'STATUS / SHIPPING',
      image: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'><rect width='800' height='800' fill='%23170b18'/><circle cx='400' cy='400' r='380' fill='none' stroke='%23f43f5e' stroke-width='4' opacity='0.3'/><circle cx='400' cy='320' r='140' fill='%2328122a' stroke='%23f43f5e' stroke-width='6'/><path d='M180 680 C 180 520, 620 520, 620 680 Z' fill='%2328122a' stroke='%23f43f5e' stroke-width='6'/><circle cx='350' cy='300' r='18' fill='%23f43f5e'/><circle cx='450' cy='300' r='18' fill='%23f43f5e'/><path d='M350 380 Q400 410 450 380' stroke='%23f43f5e' stroke-width='8' fill='none' stroke-linecap='round'/><text x='400' y='740' font-family='monospace' font-size='28' font-weight='bold' fill='%23f43f5e' text-anchor='middle'>BUILDER // AGENTS_02</text></svg>`,
      badge: 'VIP HACKER',
    },
    {
      builderNum: 'BUILDER_256',
      name: 'KARAN MALHOTRA',
      stack: 'RUST / WEBASSEMBLY',
      title: 'THE ZERO-COST WARRIOR',
      status: 'STATUS / SHIPPING',
      image: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'><rect width='800' height='800' fill='%23081410'/><circle cx='400' cy='400' r='380' fill='none' stroke='%2310b981' stroke-width='4' opacity='0.3'/><circle cx='400' cy='320' r='140' fill='%2310241b' stroke='%2310b981' stroke-width='6'/><path d='M180 680 C 180 520, 620 520, 620 680 Z' fill='%2310241b' stroke='%2310b981' stroke-width='6'/><circle cx='350' cy='300' r='18' fill='%2310b981'/><circle cx='450' cy='300' r='18' fill='%2310b981'/><path d='M350 380 Q400 410 450 380' stroke='%2310b981' stroke-width='8' fill='none' stroke-linecap='round'/><text x='400' y='740' font-family='monospace' font-size='28' font-weight='bold' fill='%2310b981' text-anchor='middle'>BUILDER // RUST_03</text></svg>`,
      badge: '100x SHIPPER',
    },
  ];

  return (
    <section className="py-16 border-t border-zinc-800/80 bg-zinc-950/80 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-medium mb-2">
              <Users className="w-3.5 h-3.5" />
              <span>COMMUNITY BUILDER PASSES</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold font-display text-white uppercase tracking-tight">
              YOUR BUILDER IDENTITY
            </h2>
          </div>

          <div className="text-xs font-mono text-zinc-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>1,200+ PASSES GENERATED</span>
          </div>
        </div>

        {/* Gallery Cards Grid / Staggered Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {showcaseBuilders.map((builder, i) => {
            const isHovered = hoveredIdx === i;
            const isDimmed = hoveredIdx !== null && !isHovered;

            return (
              <div
                key={i}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`bg-zinc-900/90 border rounded-2xl p-6 shadow-2xl transition-all duration-300 relative overflow-hidden transform cursor-pointer ${
                  isHovered
                    ? 'border-amber-400 scale-[1.02] z-10 opacity-100 shadow-amber-500/10'
                    : isDimmed
                    ? 'border-zinc-800/80 opacity-40 scale-[0.98]'
                    : 'border-zinc-800/80 opacity-100'
                } ${i === 1 ? 'md:-translate-y-2' : ''}`}
              >
                {/* Corner Crosshairs */}
                <span className="absolute top-2.5 left-2.5 text-amber-500/40 font-mono text-[10px]">+</span>
                <span className="absolute top-2.5 right-2.5 text-amber-500/40 font-mono text-[10px]">+</span>

                {/* Card Top Banner: Pass Type & Number */}
                <div className="flex items-center justify-between mb-4 border-b border-zinc-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1">
                      <Terminal className="w-3.5 h-3.5" />
                      BUILDER PASS
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold border border-amber-500/30 uppercase">
                    {builder.badge}
                  </span>
                </div>

                {/* Card Photo & Overlay Bar */}
                <div className="relative h-56 rounded-xl overflow-hidden mb-5 border border-zinc-800 group-hover:border-amber-400/50">
                  <img
                    src={builder.image}
                    alt={builder.name}
                    className="w-full h-full object-cover filter contrast-105"
                  />
                  {/* Photo Top Badge */}
                  <div className="absolute top-2 left-2 px-2.5 py-1 bg-black/80 backdrop-blur-sm rounded text-[10px] font-mono text-amber-400 font-bold border border-amber-500/30">
                    {builder.builderNum}
                  </div>

                  {/* Photo Bottom Status */}
                  <div className="absolute bottom-2 right-2 px-2.5 py-1 bg-emerald-950/80 backdrop-blur-sm rounded text-[10px] font-mono text-emerald-400 font-bold border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>{builder.status}</span>
                  </div>
                </div>

                {/* Identity Fields */}
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider">
                      NAME
                    </span>
                    <h3 className="text-xl font-bold font-display text-white uppercase tracking-tight">
                      {builder.name}
                    </h3>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider">
                      STACK / ROLE
                    </span>
                    <p className="text-xs font-mono text-amber-400 font-semibold uppercase">
                      {builder.stack}
                    </p>
                  </div>

                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider mb-0.5">
                      BUILDER TITLE
                    </span>
                    <div className="text-xs font-bold font-display text-amber-300 uppercase">
                      “{builder.title}”
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
