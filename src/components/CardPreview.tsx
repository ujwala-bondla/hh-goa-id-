import React, { useEffect, useRef, useState } from 'react';
import { Eye, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { BuilderCardData } from '../types';
import { renderCardToCanvas } from '../utils/canvasRenderer';

interface CardPreviewProps {
  data: BuilderCardData;
  onCanvasRendered?: (canvas: HTMLCanvasElement) => void;
  onEditRequest?: () => void;
}

export const CardPreview: React.FC<CardPreviewProps> = ({
  data,
  onCanvasRendered,
}) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [isScanningReveal, setIsScanningReveal] = useState(false);

  // 3D Tilt State for Desktop Hover
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isCancelled = false;

    const render = async () => {
      setIsRendering(true);
      setRenderError(null);

      try {
        const canvas = await renderCardToCanvas(data);
        if (!isCancelled) {
          const url = canvas.toDataURL('image/png');
          setPreviewUrl(url);
          
          // Trigger short scanning line reveal under 700ms
          setIsScanningReveal(true);
          setTimeout(() => {
            if (!isCancelled) setIsScanningReveal(false);
          }, 650);

          if (onCanvasRendered) {
            onCanvasRendered(canvas);
          }
        }
      } catch (err: any) {
        if (!isCancelled) {
          console.error('Render error:', err);
          setRenderError('Failed to generate image preview.');
        }
      } finally {
        if (!isCancelled) {
          setIsRendering(false);
        }
      }
    };

    render();

    return () => {
      isCancelled = true;
    };
  }, [
    data.name,
    data.stack,
    data.builderTitle,
    data.builderVibe,
    data.imageSrc,
    data.format,
    data.themeId,
    data.badgeLabel,
    data.crop.zoom,
    data.crop.panX,
    data.crop.panY,
    data.crop.rotate,
  ]);

  // Desktop Mouse Move 3D Tilt Effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Disable on touch / mobile devices or narrow screen
    if (window.innerWidth < 1024) return;
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / rect.height) * 8; // Deg
    const rotateY = (x / rect.width) * 8;

    setTilt({ rx: rotateX, ry: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 flex flex-col items-center">
      
      {/* Top Status Bar */}
      <div className="w-full flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            {data.format === 'card' ? 'LIVE PASS PREVIEW (4:5)' : 'PFP PREVIEW (1:1)'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isRendering ? (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-amber-400">
              <RefreshCw className="w-3 h-3 animate-spin" />
              Rendering...
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
              <CheckCircle2 className="w-3 h-3" />
              High-Res 1600px Ready
            </span>
          )}
        </div>
      </div>

      {/* Main Preview Container with 3D Tilt */}
      <div className="w-full perspective-1000">
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.15s ease-out',
          }}
          className="relative w-full max-w-[420px] mx-auto rounded-xl overflow-hidden shadow-2xl border border-zinc-700/80 bg-black flex items-center justify-center min-h-[400px]"
        >
          {isRendering && !previewUrl && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/90 text-amber-400 gap-2 font-mono text-xs z-20">
              <RefreshCw className="w-8 h-8 animate-spin text-amber-400" />
              <span>ENGAGING CANVA_ENGINE...</span>
            </div>
          )}

          {renderError && (
            <div className="p-6 text-center text-red-400 space-y-2 font-mono text-xs z-20">
              <AlertCircle className="w-8 h-8 mx-auto" />
              <p>{renderError}</p>
            </div>
          )}

          {/* Scanning Line Reveal Layer */}
          {isScanningReveal && (
            <div className="absolute inset-x-0 h-1 bg-amber-400 shadow-[0_0_15px_#f59e0b] animate-scan-line z-30 pointer-events-none" />
          )}

          {previewUrl && (
            <div className="relative group w-full">
              <img
                src={previewUrl}
                alt="Generated Builder Card"
                className={`w-full h-auto object-contain block rounded-xl transition-all duration-300 ${
                  isScanningReveal ? 'scale-[0.99] filter brightness-110' : 'scale-100'
                }`}
              />
              
              {/* Scanline Overlay */}
              <div className="absolute inset-0 scanline pointer-events-none opacity-15" />
            </div>
          )}
        </div>
      </div>

      {/* Subtext info */}
      <p className="text-[11px] text-zinc-400 font-mono text-center">
        ⚡ Formatted at 1600×2000 export resolution for Twitter / X sharing.
      </p>

    </div>
  );
};
