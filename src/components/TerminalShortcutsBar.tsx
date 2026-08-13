import React, { useEffect, useState } from 'react';
import { PageRoute } from '../types';
import { Terminal, Command, CornerDownLeft, RotateCcw, ArrowLeft } from 'lucide-react';

interface TerminalShortcutsBarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onRegenerateTitle: () => void;
  onReset: () => void;
  hasPhoto: boolean;
  onSelectDefaultSample: () => void;
  onDownloadTrigger?: () => void;
}

export const TerminalShortcutsBar: React.FC<TerminalShortcutsBarProps> = ({
  currentPage,
  onNavigate,
  onRegenerateTitle,
  onReset,
  hasPhoto,
  onSelectDefaultSample,
  onDownloadTrigger,
}) => {
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setActiveNotification(msg);
    setTimeout(() => {
      setActiveNotification(null);
    }, 1200);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInputFocused =
        Boolean(activeEl) &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl?.tagName || '');

      if (isInputFocused) return;

      // 1. ENTER KEY: Advance flow
      if (e.key === 'Enter') {
        if (currentPage === 'landing') {
          showToast('> EXEC: ENTER -> CREATE STAGE');
          onNavigate('create');
        } else if (currentPage === 'create') {
          if (!hasPhoto) {
            onSelectDefaultSample();
          }
          showToast('> EXEC: ENTER -> CUSTOMIZE STAGE');
          onNavigate('customize');
        } else if (currentPage === 'customize') {
          showToast('> EXEC: ENTER -> GENERATE CARD');
          onNavigate('card');
        } else if (currentPage === 'card') {
          showToast('> EXEC: ENTER -> SHARE STAGE');
          onNavigate('share');
        } else if (currentPage === 'share') {
          if (onDownloadTrigger) {
            showToast('> EXEC: ENTER -> DOWNLOAD PNG');
            onDownloadTrigger();
          }
        }
      }

      // 2. 'R' or 'r' KEY: Reroll Title / Reset (Only when NOT typing inside input)
      if ((e.key === 'r' || e.key === 'R') && !isInputFocused) {
        if (currentPage === 'customize') {
          e.preventDefault();
          showToast('> EXEC: [R] REROLLING TITLE...');
          onRegenerateTitle();
        } else if (currentPage === 'share') {
          e.preventDefault();
          showToast('> EXEC: [R] RESETTING BUILDER PASS');
          onReset();
          onNavigate('create');
        }
      }

      // 3. ESCAPE KEY: Go Back
      if (e.key === 'Escape') {
        if (currentPage === 'create') {
          showToast('> EXEC: ESC -> LANDING');
          onNavigate('landing');
        } else if (currentPage === 'customize') {
          showToast('> EXEC: ESC -> CREATE STAGE');
          onNavigate('create');
        } else if (currentPage === 'card') {
          showToast('> EXEC: ESC -> CUSTOMIZE STAGE');
          onNavigate('customize');
        } else if (currentPage === 'share') {
          showToast('> EXEC: ESC -> CARD STAGE');
          onNavigate('card');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentPage,
    hasPhoto,
    onNavigate,
    onRegenerateTitle,
    onReset,
    onSelectDefaultSample,
    onDownloadTrigger,
  ]);

  return (
    <>
      {/* Active Toast Notification */}
      {activeNotification && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-amber-500 text-black font-mono font-black text-xs shadow-2xl flex items-center gap-2 border border-amber-300 animate-bounce">
          <Terminal className="w-4 h-4 stroke-[3]" />
          <span>{activeNotification}</span>
        </div>
      )}

      {/* Floating Bottom Terminal Shortcuts Bar */}
      <div className="fixed bottom-3 right-3 sm:right-6 z-40 bg-black/90 backdrop-blur-md border border-zinc-800 rounded-xl px-3 py-1.5 shadow-2xl flex items-center gap-3 text-[11px] font-mono text-zinc-400">
        <div className="flex items-center gap-1 text-amber-400 font-bold hidden sm:flex">
          <Terminal className="w-3.5 h-3.5" />
          <span>TERMINAL SHORTCUTS:</span>
        </div>

        {/* Enter Shortcut */}
        <div className="flex items-center gap-1 text-zinc-300">
          <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-amber-400 font-black">
            ENTER ↵
          </span>
          <span className="text-[10px] text-zinc-400">
            {currentPage === 'share' ? 'DOWNLOAD' : 'NEXT'}
          </span>
        </div>

        {/* Reroll Shortcut */}
        {currentPage === 'customize' && (
          <div className="flex items-center gap-1 text-zinc-300">
            <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-amber-400 font-black">
              R
            </span>
            <span className="text-[10px] text-zinc-400">REROLL</span>
          </div>
        )}

        {/* Escape Shortcut */}
        {currentPage !== 'landing' && (
          <div className="flex items-center gap-1 text-zinc-300 hidden sm:flex">
            <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-400 font-black">
              ESC
            </span>
            <span className="text-[10px] text-zinc-400">BACK</span>
          </div>
        )}
      </div>
    </>
  );
};
