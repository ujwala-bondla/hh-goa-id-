import React, { useState } from 'react';
import { PageRoute, BuilderCardData } from '../types';
import { CardPreview } from '../components/CardPreview';
import { renderCardToCanvas } from '../utils/canvasRenderer';
import confetti from 'canvas-confetti';
import { Download, Twitter, Copy, Check, Sparkles, RefreshCw, Terminal, Share2 } from 'lucide-react';

interface SharePageProps {
  data: BuilderCardData;
  onNavigate: (page: PageRoute) => void;
  onReset: () => void;
}

export const SharePage: React.FC<SharePageProps> = ({
  data,
  onNavigate,
  onReset,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);

  const defaultCaption = `Just built my HH Goa 2026 Builder Card. 🚀\n\nReady to build, ship and break things in Goa.\n\n#FrameInGoa`;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const canvas = await renderCardToCanvas(data);
      const url = canvas.toDataURL('image/png', 1.0);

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

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 100,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#10b981', '#06b6d4', '#ffffff'],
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
      console.warn('Share to X blocked in sandbox:', e);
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
            console.warn('Fallback download', clipErr);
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-medium uppercase tracking-wider">
          04 // SHARE STAGE
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold font-display text-white uppercase tracking-tight">
          READY TO SHIP.
        </h1>
        <p className="text-xs sm:text-sm font-sans text-zinc-400">
          Download your high-res 1600px pass and share on X with <span className="text-amber-400 font-medium">#FrameInGoa</span>.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Card Preview (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <CardPreview data={data} />
        </div>

        {/* RIGHT COLUMN: Actions & Social Preview (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Primary Action Buttons */}
          <div className="p-6 bg-zinc-950 border border-zinc-800 rounded-2xl space-y-4 shadow-2xl">
            <h2 className="text-lg font-bold font-display text-white uppercase tracking-wide flex items-center gap-2">
              <Share2 className="w-5 h-5 text-amber-400" />
              SHIP YOUR BUILDER CARD
            </h2>

            <div className="flex flex-col sm:flex-row gap-3">
              {/* DOWNLOAD BUTTON */}
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex-1 flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-base font-sans tracking-wide transition-all shadow-xl shadow-amber-500/20 cursor-pointer disabled:opacity-50 transform hover:-translate-y-0.5"
              >
                {isDownloading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>GENERATING 1600PX PNG...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 stroke-[2.5]" />
                    <span>DOWNLOAD PNG ↓</span>
                  </>
                )}
              </button>

              {/* SHARE TO X BUTTON */}
              <button
                onClick={handleShareToX}
                className="flex-1 flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-base font-sans tracking-wide border border-zinc-800 hover:border-amber-400 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <Twitter className="w-5 h-5 text-amber-400 fill-amber-400" />
                <span>SHARE TO X →</span>
              </button>
            </div>

            {/* Quick Helper Tools */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-3 text-xs font-mono">
              <button
                onClick={handleCopyCaption}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-amber-400/50 text-zinc-300 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {copiedCaption ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Caption Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-amber-400" />
                    <span>Copy Tweet Text</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyImage}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-amber-400/50 text-zinc-300 transition-colors cursor-pointer flex items-center gap-1.5"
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
                onClick={() => {
                  onReset();
                  onNavigate('create');
                }}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <span>Create Another Pass</span>
              </button>
            </div>
          </div>

          {/* MOCK X POST PREVIEW */}
          <div className="p-6 bg-black border border-zinc-800 rounded-2xl space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="text-amber-400 font-bold flex items-center gap-1.5">
                <Twitter className="w-4 h-4 fill-amber-400" />
                YOUR POST PREVIEW
              </span>
              <span>@HHGoa2026</span>
            </div>

            {/* Simulated X Card Post */}
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-amber-500 text-black font-black flex items-center justify-center text-xs">
                  {data.name ? data.name[0].toUpperCase() : 'H'}
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1">
                    <span>{data.name || 'Anonymous Builder'}</span>
                    <span className="text-zinc-500 font-normal">@{data.name?.toLowerCase().replace(/\s+/g, '') || 'builder'}</span>
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono">HH Goa 2026 Verified</div>
                </div>
              </div>

              <p className="text-xs font-mono text-zinc-200 whitespace-pre-line leading-relaxed">
                {defaultCaption}
              </p>

              <div className="rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 max-h-48 flex items-center justify-center">
                <p className="text-[10px] font-mono text-amber-400 p-4 text-center">
                  [ Attached Builder Card PNG preview ready ]
                </p>
              </div>
            </div>

            <p className="text-[11px] font-mono text-zinc-400 leading-relaxed">
              ⚡ Click <strong className="text-amber-400">DOWNLOAD PNG ↓</strong>, then click <strong className="text-amber-400">SHARE TO X →</strong> to post your card.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
