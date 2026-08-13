import React from 'react';
import { ExternalLink, Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#080A0E] py-10 text-zinc-400 font-sans text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        
        {/* Left info */}
        <div className="space-y-1">
          <div className="flex items-center justify-center sm:justify-start gap-2 font-bold font-display text-white text-sm">
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>HH GOA 2026</span>
            <span className="text-zinc-600">•</span>
            <span className="text-amber-400">GOA / INDIA</span>
            <span className="text-zinc-600">•</span>
            <span className="text-amber-400 font-mono text-xs">#FrameInGoa</span>
          </div>
          <p className="text-zinc-400 text-xs font-sans">
            Hacker House Goa 2026 • October 28–31, 2026 • BUILD • SHIP • SHARE
          </p>
          <div className="text-[10px] font-mono text-zinc-400">
            COORD: 15.2993° N  74.1240° E
          </div>
        </div>

        {/* Center link */}
        <div className="flex items-center gap-4">
          <a
            href="https://hhgoa.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-400 text-amber-400 hover:text-amber-300 font-mono text-xs transition-all cursor-pointer"
          >
            <span>hhgoa.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Right copyright / tagline */}
        <div className="text-zinc-400 text-center sm:text-right text-xs font-sans">
          Official HH Goa 2026 Builder Tool
        </div>

      </div>
    </footer>
  );
};
