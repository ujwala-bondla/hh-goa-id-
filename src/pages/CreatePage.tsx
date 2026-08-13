import React, { useRef, useState } from 'react';
import { PageRoute, CropState, SampleAvatar } from '../types';
import { SAMPLE_AVATARS } from '../constants/templates';
import { Upload, Camera, ZoomIn, Move, RotateCw, RefreshCw, CheckCircle2, ArrowRight, Sparkles, Plus, Image as ImageIcon } from 'lucide-react';

interface CreatePageProps {
  imageSrc: string | null;
  crop: CropState;
  onImageSelected: (src: string) => void;
  onCropChange: (crop: CropState) => void;
  onSampleSelected: (avatar: SampleAvatar) => void;
  onNavigate: (page: PageRoute) => void;
}

export const CreatePage: React.FC<CreatePageProps> = ({
  imageSrc,
  crop,
  onImageSelected,
  onCropChange,
  onSampleSelected,
  onNavigate,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setErrorMsg(null);
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (JPG, PNG, HEIC, WebP).');
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setErrorMsg('Image size exceeds 25MB. Please choose a smaller image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        onImageSelected(result);
        onCropChange({ zoom: 1, panX: 0, panY: 0, rotate: 0 });
      }
    };
    reader.onerror = () => {
      setErrorMsg('Error reading image file.');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleRotate = () => {
    onCropChange({ ...crop, rotate: (crop.rotate + 90) % 360 });
  };

  const handleReset = () => {
    onCropChange({ zoom: 1, panX: 0, panY: 0, rotate: 0 });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.heic,.heif"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* LEFT COLUMN: Large Editorial Typography */}
        <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-medium uppercase tracking-wider">
            01 // CREATE STAGE
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold font-display text-white uppercase tracking-tight leading-[0.95]">
            BRING <br />
            <span className="text-amber-400">YOUR</span> <br />
            BUILDER.
          </h1>

          <p className="text-sm sm:text-base font-sans text-zinc-400 leading-relaxed max-w-md mx-auto lg:mx-0">
            Start with a photo. We'll build the identity around it.
          </p>

          {/* Error Message if Any */}
          {errorMsg && (
            <div className="p-3 bg-red-950/90 border border-red-800 text-red-300 text-xs font-mono rounded-xl">
              {errorMsg}
            </div>
          )}

          {/* Continue CTA when image is ready */}
          {imageSrc && (
            <div className="pt-2">
              <button
                onClick={() => onNavigate('customize')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-base font-sans tracking-wide transition-all shadow-xl shadow-amber-500/25 cursor-pointer transform hover:-translate-y-0.5"
              >
                <span>CONTINUE TO CUSTOMIZE →</span>
              </button>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Compact Camera / Scanner Frame (60-70% height) */}
        <div className="lg:col-span-7">
          
          <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            {/* 4 Technical Corner Brackets Required */}
            <span className="absolute top-3 left-4 text-[10px] font-mono text-amber-400 font-bold">
              HH / INPUT
            </span>
            <span className="absolute top-3 right-4 text-[10px] font-mono text-amber-400 font-bold">
              IMAGE_SCAN
            </span>
            <span className="absolute bottom-3 left-4 text-[10px] font-mono text-zinc-500">
              PHOTO_ENGINE
            </span>
            <span className="absolute bottom-3 right-4 text-[10px] font-mono text-emerald-400 font-bold">
              READY
            </span>

            {!imageSrc ? (
              /* Upload State Box */
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative my-4 border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-4 ${
                  isDragging
                    ? 'border-amber-400 bg-amber-500/10 scale-[0.99] shadow-lg shadow-amber-500/10'
                    : 'border-zinc-800 hover:border-amber-400/80 bg-zinc-900/50 hover:bg-zinc-900/80'
                }`}
              >
                {/* Subtle animated scanning line */}
                <div className="absolute inset-x-0 h-0.5 bg-amber-400/30 animate-pulse pointer-events-none" />

                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-inner group-hover:scale-105 transition-transform">
                  <Camera className="w-8 h-8 stroke-[2]" />
                </div>

                <div className="space-y-1.5">
                  <p className="text-xl font-bold font-display text-white uppercase tracking-wide">
                    {isDragging ? 'RELEASE TO BUILD' : 'DROP PHOTO'}
                  </p>
                  <p className="text-xs text-zinc-400 font-sans">
                    or <span className="text-amber-400 font-medium underline">CLICK TO UPLOAD</span>
                  </p>
                  <div className="inline-block mt-2 px-3 py-1 rounded bg-zinc-950 border border-zinc-800 text-[10px] font-mono text-amber-400 font-medium">
                    JPG / PNG / HEIC
                  </div>
                </div>
              </div>
            ) : (
              /* Loaded Preview State inside Scanner Frame */
              <div className="space-y-4 pt-2">
                
                {/* Status Bar */}
                <div className="flex items-center justify-between p-2.5 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-400 font-mono text-xs">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>✓ IMAGE LOADED</span>
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[11px] text-amber-400 hover:underline cursor-pointer"
                  >
                    Change Photo
                  </button>
                </div>

                {/* Photo Adjust Display */}
                <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden bg-black border border-amber-500/40 flex items-center justify-center">
                  <div
                    className="absolute inset-0 flex items-center justify-center overflow-hidden"
                    style={{ transform: `rotate(${crop.rotate}deg)` }}
                  >
                    <img
                      src={imageSrc}
                      alt="Builder Photo"
                      className="max-w-none transition-transform duration-75 object-cover"
                      style={{
                        transform: `scale(${crop.zoom}) translate(${crop.panX}%, ${crop.panY}%)`,
                        maxHeight: '100%',
                      }}
                    />
                  </div>
                </div>

                {/* Minimal Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-zinc-900 rounded-xl border border-zinc-800 font-mono text-xs">
                  <div className="space-y-1">
                    <div className="flex justify-between text-zinc-300 text-[11px]">
                      <span>ZOOM</span>
                      <span className="text-amber-400 font-bold">{Math.round(crop.zoom * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="2.5"
                      step="0.05"
                      value={crop.zoom}
                      onChange={(e) => onCropChange({ ...crop, zoom: parseFloat(e.target.value) })}
                      className="w-full accent-amber-400 bg-zinc-800 h-1.5 rounded cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 sm:pt-0">
                    <button
                      onClick={handleRotate}
                      className="flex-1 py-1.5 px-2 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded text-zinc-300 flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <RotateCw className="w-3 h-3 text-amber-400" />
                      <span>Rotate</span>
                    </button>
                    <button
                      onClick={handleReset}
                      className="py-1.5 px-3 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded text-zinc-400 cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* Test Drive Sample Avatars Row */}
            <div className="border-t border-zinc-800/80 pt-4">
              <span className="text-[11px] font-mono text-zinc-400 block mb-2">
                Or test drive with a sample builder avatar:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SAMPLE_AVATARS.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => {
                      onSampleSelected(avatar);
                    }}
                    className="flex items-center gap-2 p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-amber-400 transition-all text-left cursor-pointer group"
                  >
                    <img
                      src={avatar.url}
                      alt={avatar.name}
                      className="w-8 h-8 rounded object-cover border border-zinc-700 group-hover:border-amber-400 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-white truncate">{avatar.name}</p>
                      <p className="text-[9px] font-mono text-amber-400 truncate">{avatar.role}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
