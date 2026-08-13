import React from 'react';
import { PageRoute } from '../types';
import { Terminal, Sparkles, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  hasPhoto: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  hasPhoto,
}) => {
  const { theme, toggleTheme } = useTheme();

  const steps: { id: PageRoute; label: string; stepNum: string }[] = [
    { id: 'create', label: 'CREATE', stepNum: '01' },
    { id: 'customize', label: 'CUSTOMIZE', stepNum: '02' },
    { id: 'card', label: 'GENERATE', stepNum: '03' },
    { id: 'share', label: 'SHARE', stepNum: '04' },
  ];

  const getStepIndex = (page: PageRoute) => {
    switch (page) {
      case 'create':
        return 0;
      case 'customize':
        return 1;
      case 'card':
        return 2;
      case 'share':
        return 3;
      default:
        return -1;
    }
  };

  const currentStepIdx = getStepIndex(currentPage);
  const isFlowPage = currentPage !== 'landing';

  return (
    <header className="sticky top-0 z-40 bg-[#080A0E]/90 dark:bg-[#080A0E]/90 light:bg-[#F7F6F2]/90 backdrop-blur-md border-b border-zinc-800/80 px-4 py-2.5 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Brand Badge */}
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-black font-bold font-display text-sm shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
            HH
          </div>
          <div>
            <span className="font-bold font-display text-white text-sm tracking-tight block leading-none group-hover:text-amber-400 transition-colors">
              HH GOA 2026
            </span>
            <span className="text-[10px] font-mono text-zinc-400 block leading-none mt-0.5">
              BUILDER CARD TERMINAL
            </span>
          </div>
        </button>

        {/* Middle: Step Progress Indicator (Flow Pages) */}
        {isFlowPage && (
          <div className="hidden md:flex items-center gap-1.5 bg-zinc-950/80 border border-zinc-800 px-3 py-1.5 rounded-full text-xs">
            {steps.map((s, idx) => {
              const isActive = currentPage === s.id;
              const isPast = currentStepIdx > idx;
              const isClickable = isPast || isActive || (s.id === 'customize' && hasPhoto);

              return (
                <React.Fragment key={s.id}>
                  {idx > 0 && <span className="text-zinc-700 mx-1 font-mono">/</span>}
                  <button
                    onClick={() => isClickable && onNavigate(s.id)}
                    disabled={!isClickable}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all ${
                      isActive
                        ? 'bg-amber-500 text-black font-bold shadow-sm'
                        : isPast
                        ? 'text-amber-400 hover:text-white font-semibold cursor-pointer'
                        : 'text-zinc-600 cursor-not-allowed font-normal'
                    }`}
                  >
                    <span className={`font-mono ${isActive ? 'text-black' : isPast ? 'text-amber-400' : 'text-zinc-600'}`}>
                      {s.stepNum}
                    </span>
                    <span className="font-display uppercase">{s.label}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        )}

        {/* Right: Theme Switcher & CTA Button */}
        <div className="flex items-center gap-2.5">
          {/* Theme Toggle Switcher */}
          <button
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-amber-400/50 flex items-center justify-center text-amber-400 hover:text-amber-300 transition-all cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-amber-600" />}
          </button>

          {currentPage === 'landing' ? (
            <button
              onClick={() => onNavigate('create')}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs font-sans tracking-wide transition-all shadow-md shadow-amber-500/20 cursor-pointer flex items-center gap-1.5"
            >
              <span>CREATE CARD</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : currentPage === 'share' ? (
            <button
              onClick={() => onNavigate('create')}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-amber-400 border border-zinc-800 hover:border-amber-400/50 font-semibold text-xs font-sans transition-all cursor-pointer"
            >
              CREATE NEW
            </button>
          ) : (
            <button
              onClick={() => onNavigate('landing')}
              className="px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 text-xs font-sans font-medium transition-all cursor-pointer"
            >
              EXIT
            </button>
          )}
        </div>

      </div>

      {/* Mobile Step Progress Indicator Bar */}
      {isFlowPage && (
        <div className="md:hidden flex items-center justify-between border-t border-zinc-800/80 pt-2 mt-2 px-2 font-mono text-[11px]">
          {steps.map((s, idx) => {
            const isActive = currentPage === s.id;
            const isPast = currentStepIdx > idx;

            return (
              <div
                key={s.id}
                className={`flex items-center gap-1 font-bold ${
                  isActive ? 'text-amber-400' : isPast ? 'text-emerald-400' : 'text-zinc-600'
                }`}
              >
                <span>{s.stepNum}</span>
                <span className="text-[10px]">{s.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
};
