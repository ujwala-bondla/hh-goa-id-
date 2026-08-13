import React, { useState } from 'react';
import { Download, Copy, Check, Sparkles, RefreshCw, Twitter, ArrowDown } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BuilderCardData } from '../types';
import { renderCardToCanvas } from '../utils/canvasRenderer';

interface ActionToolbarProps {
  data: BuilderCardData;
  onRegenerateTitle: () => void;
  onResetCard: () => void;
}

export const ActionToolbar: React.FC<ActionToolbarProps> = ({
  data,
  onRegenerateTitle,
  onResetCard,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);

  const defaultCaption = `Just got my HH Goa 2026 Builder Card. 🚀\n\nReady to build, ship, and break things in Goa.\n\n#FrameInGoa`;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const canvas = await renderCardToCanvas(data);
      const url = canvas.toDataURL('image/png', 1.0);

      // Sanitize Name for Filename
      const sanitizedName = (data.name || 'Builder')
        .trim()
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .replace(/_+/g, '_');

      const filename = `HHGOA2026_${sanitizedName}_BuilderCard.png`;

      const link = document.createElement('a');
      link.download = filename;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Trigger Celebration Confetti safely
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#10b981', '#06b6d4', '#ff6b00', '#ffffff'],
        });
      } catch (e) {
        // ignore confetti errors
      }
    } catch (err) {
      console.error('Download error:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShareToX = () => {
    try {
      const encodedCaption = encodeURIComponent(defaultCaption);
      const intentUrl = `https://x.com/intent/tweet?text=${encodedCaption}`;
      window.open(intentUrl, '_blank', 'noopener,noreferrer');
    } catch (e) {
      console.warn('Share to X opened blocked in sandbox:', e);
    }
  };

  const handleCopyCaption = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(defaultCaption);
      } else {
        throw new Error('No navigator.clipboard');
      }
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2500);
    } catch (err) {
      try {
        const el = document.createElement('textarea');
        el.value = defaultCaption;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        setCopiedCaption(true);
        setTimeout(() => setCopiedCaption(false), 2500);
      } catch (e) {
        console.warn('Copy caption failed:', e);
      }
    }
  };

  const handleCopyImage = async () => {
    try {
      const canvas = await renderCardToCanvas(data);
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        if (navigator.clipboard && 'write' in navigator.clipboard) {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob }),
            ]);
            setCopiedImage(true);
            setTimeout(() => setCopiedImage(false), 2500);
          } catch (clipErr) {
            console.warn('Clipboard write image error, falling back to download', clipErr);
            handleDownload();
          }
        } else {
          handleDownload();
        }
      }, 'image/png');
    } catch (err) {
      console.error('Copy image error:', err);
    }
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 shadow-2xl space-y-4">
      
      {/* Primary CTAs - Vertically Stacked on Mobile, 2 Cols on Desktop */}
      <div className="flex flex-col sm:flex-row gap-3">
        
        {/* DOWNLOAD BUILDER CARD BUTTON (Visually Dominant) */}
        <button
          type="button"
          onClick={handleDownload}
          disabled={isDownloading}
          className="flex-1 flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-base font-display tracking-wider transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-xl shadow-amber-500/25 cursor-pointer disabled:opacity-50"
        >
          {isDownloading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>GENERATING 1600PX PNG...</span>
            </>
          ) : (
            <>
              <Download className="w-5 h-5 stroke-[2.5]" />
              <span>DOWNLOAD BUILDER CARD ↓</span>
            </>
          )}
        </button>

        {/* SHARE TO X BUTTON */}
        <button
          type="button"
          onClick={handleShareToX}
          className="flex-1 flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-black text-base font-display tracking-wider border border-zinc-800 hover:border-amber-400 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <Twitter className="w-5 h-5 text-amber-400 fill-amber-400" />
          <span>SHARE TO X →</span>
        </button>

      </div>

      {/* Secondary Quick Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-3">
        
        <button
          type="button"
          onClick={handleCopyCaption}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-amber-400/50 text-xs font-mono text-zinc-300 transition-colors cursor-pointer"
        >
          {copiedCaption ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-bold">Caption Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-amber-400" />
              <span>Copy Tweet Caption</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopyImage}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-amber-400/50 text-xs font-mono text-zinc-300 transition-colors cursor-pointer"
        >
          {copiedImage ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-bold">Image Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-amber-400" />
              <span>Copy Image</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onRegenerateTitle}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-amber-400/50 text-xs font-mono text-amber-400 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>New Title</span>
        </button>

        <button
          type="button"
          onClick={onResetCard}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <span>Reset Form</span>
        </button>

      </div>

      {/* Share instructions notice */}
      <div className="p-3 bg-zinc-950/90 rounded-xl border border-zinc-800/80 text-[11px] font-mono text-zinc-400 leading-relaxed">
        ⚡ <strong className="text-zinc-200">Sharing on X:</strong> Click <span className="text-amber-400 font-bold">Download Builder Card ↓</span>, then click <span className="text-amber-400 font-bold">Share to X →</span>. Your tweet composer opens with <strong className="text-amber-400">#FrameInGoa</strong> pre-filled!
      </div>

    </div>
  );
};
