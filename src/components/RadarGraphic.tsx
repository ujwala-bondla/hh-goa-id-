import React from 'react';

export const RadarGraphic: React.FC = () => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] sm:w-[850px] sm:h-[850px] md:w-[1050px] md:h-[1050px] pointer-events-none select-none opacity-25 z-0">
      
      {/* Outer Glow Halo */}
      <div className="absolute inset-0 rounded-full bg-amber-500/10 blur-[100px] animate-pulse-subtle" />

      {/* Rotating Radar Container */}
      <div className="relative w-full h-full animate-radar-sweep">
        <svg
          viewBox="0 0 1000 1000"
          className="w-full h-full text-amber-500/40 font-mono text-[10px]"
        >
          {/* Concentric Radar Circles */}
          <circle cx="500" cy="500" r="480" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="500" cy="500" r="380" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="500" cy="500" r="280" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="8 6" />
          <circle cx="500" cy="500" r="180" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="500" cy="500" r="80" fill="none" stroke="currentColor" strokeWidth="2" />

          {/* Crosshair Lines */}
          <line x1="50" y1="500" x2="950" y2="500" stroke="currentColor" strokeWidth="1" />
          <line x1="500" y1="50" x2="500" y2="950" stroke="currentColor" strokeWidth="1" />
          
          {/* Diagonal Guides */}
          <line x1="180" y1="180" x2="820" y2="820" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
          <line x1="180" y1="820" x2="820" y2="180" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />

          {/* Radar Sweep Arc Cone */}
          <path
            d="M 500 500 L 880 320 A 420 420 0 0 0 500 80 Z"
            fill="url(#radarSweepGradient)"
            opacity="0.25"
          />

          <defs>
            <radialGradient id="radarSweepGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Micro Latitude / Longitude Markings around perimeter */}
          <text x="510" y="70" fill="#f59e0b" className="font-bold">15.2993° N</text>
          <text x="920" y="505" fill="#f59e0b" className="font-bold">74.1240° E</text>
          <text x="510" y="940" fill="#a1a1aa">GOA / INDIA</text>
          <text x="60" y="505" fill="#a1a1aa">HHG-2026-RADAR</text>

          {/* Tiny Goa Location Marker Dot */}
          <g transform="translate(620, 360)">
            <circle cx="0" cy="0" r="6" fill="#f59e0b" />
            <circle cx="0" cy="0" r="14" fill="none" stroke="#f59e0b" strokeWidth="1.5">
              <animate attributeName="r" values="6;22;6" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite" />
            </circle>
            <text x="18" y="4" fill="#f59e0b" className="font-bold">GOA [BUILD_ZONE]</text>
          </g>

          {/* Center Identity Ring */}
          <circle cx="500" cy="500" r="32" fill="#080A0E" stroke="#f59e0b" strokeWidth="2" />
        </svg>
      </div>

      {/* Non-rotating Static Center Label */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
        <span className="font-display font-black text-xs text-amber-400 tracking-wider block leading-none">
          HH GOA
        </span>
        <span className="font-mono text-[9px] text-zinc-400 block leading-none mt-0.5">
          2026
        </span>
      </div>

    </div>
  );
};
