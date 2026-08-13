import React, { useRef, useState } from 'react';
import { Upload, Camera, ZoomIn, Move, RotateCw, RefreshCw, Check, Sparkles, Plus, CheckCircle2 } from 'lucide-react';
import { CropState, SampleAvatar } from '../types';
import { SAMPLE_AVATARS } from '../constants/templates';

interface PhotoUploaderProps {
  imageSrc: string | null;
  crop: CropState;
  onImageSelected: (src: string) => void;
  onCropChange: (crop: CropState) => void;
  onSampleSelected: (avatar: SampleAvatar) => void;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({
  imageSrc,
  crop,
  onImageSelected,
  onCropChange,
  onSampleSelected,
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
      setErrorMsg('Error reading image file. Try another photo.');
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
    const newRotate = (crop.rotate + 90) % 360;
    onCropChange({ ...crop, rotate: newRotate });
  };

  const handleResetCrop = () => {
    onCropChange({ zoom: 1, panX: 0, panY: 0, rotate: 0 });
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
        <div>
          <div className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest mb-1">
            01 // BUILDER IDENTITY
          </div>
          <h3 className="text-xl font-black font-display text-white flex items-center gap-2 uppercase">
            <Camera className="w-5 h-5 text-amber-400" />
            DROP YOUR BUILDER IDENTITY HERE
          </h3>
          <p className="text-xs text-zinc-400 font-mono mt-0.5">
            `Upload a photo. We'll handle the rest.`
          </p>
        </div>

        {imageSrc && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-xs font-mono px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-400 hover:text-amber-300 border border-zinc-700 hover:border-amber-400/60 transition-all cursor-pointer"
          >
            Change Photo
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.heic,.heif"
        onChange={handleFileChange}
        className="hidden"
      />

      {errorMsg && (
        <div className="p-3 bg-red-950/80 border border-red-800 text-red-300 text-xs font-mono rounded-xl">
          {errorMsg}
        </div>
      )}

      {!imageSrc ? (
        /* Interactive Upload Dropzone */
        <div className="space-y-5">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-4 ${
              isDragging
                ? 'border-amber-400 bg-amber-500/10 scale-[0.99] shadow-lg shadow-amber-500/10'
                : 'border-zinc-700/80 hover:border-amber-400 bg-zinc-950/60 hover:bg-zinc-950'
            }`}
          >
            {/* Crosshair Corner Registration Marks */}
            <span className="absolute top-3 left-3 text-amber-500/40 font-mono text-xs">+</span>
            <span className="absolute top-3 right-3 text-amber-500/40 font-mono text-xs">+</span>
            <span className="absolute bottom-3 left-3 text-amber-500/40 font-mono text-xs">+</span>
            <span className="absolute bottom-3 right-3 text-amber-500/40 font-mono text-xs">+</span>

            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-inner group-hover:scale-105 transition-transform">
              <Plus className="w-8 h-8 stroke-[2.5]" />
            </div>

            <div className="space-y-1.5">
              <p className="text-lg font-black font-display text-white uppercase tracking-wide">
                {isDragging ? 'RELEASE TO INITIALIZE' : 'UPLOAD PHOTO'}
              </p>
              <p className="text-xs text-zinc-400 font-mono">
                {isDragging ? 'Drop file now...' : 'Drag & drop your builder photo here or click to browse'}
              </p>
              <div className="inline-block mt-2 px-3 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-amber-400 font-bold">
                JPG / PNG / HEIC
              </div>
            </div>
          </div>

          {/* Sample Avatars Preset Row */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Or test drive with a sample builder avatar:
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SAMPLE_AVATARS.map((avatar) => (
                <button
                  key={avatar.id}
                  type="button"
                  onClick={() => onSampleSelected(avatar)}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-400/80 hover:bg-zinc-900 transition-all text-left cursor-pointer group"
                >
                  <img
                    src={avatar.url}
                    alt={avatar.name}
                    className="w-10 h-10 rounded-lg object-cover border border-zinc-700 group-hover:border-amber-400 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-white truncate">{avatar.name}</p>
                    <p className="text-[10px] font-mono text-amber-400 truncate">{avatar.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Image Adjust & Crop Controls */
        <div className="space-y-5">
          
          {/* Terminal Confirmation Indicator */}
          <div className="p-3 bg-zinc-950 border border-emerald-500/40 rounded-xl space-y-1 font-mono text-xs text-emerald-400 shadow-inner">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>✓ IMAGE LOADED</span>
            </div>
            <div className="text-[11px] text-emerald-300/80 pl-6 space-y-0.5">
              <div>✓ BUILDER DETECTED</div>
              <div>✓ READY TO GENERATE PASS</div>
            </div>
          </div>

          {/* Live Crop Visualizer Box */}
          <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden bg-black border border-amber-500/40 flex items-center justify-center">
            <div
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
              style={{
                transform: `rotate(${crop.rotate}deg)`,
              }}
            >
              <img
                src={imageSrc}
                alt="Selected builder photo"
                className="max-w-none transition-transform duration-75 object-cover"
                style={{
                  transform: `scale(${crop.zoom}) translate(${crop.panX}%, ${crop.panY}%)`,
                  maxHeight: '100%',
                }}
              />
            </div>

            {/* Corner Bracket Frame Guides */}
            <div className="absolute inset-2 border-2 border-amber-400/50 pointer-events-none rounded-lg" />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-amber-400 font-bold border border-amber-400/30">
              CROP PREVIEW
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
            {/* Zoom Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-zinc-300">
                <span className="flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
                  Zoom
                </span>
                <span className="text-amber-400 font-bold">{Math.round(crop.zoom * 100)}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="2.5"
                step="0.05"
                value={crop.zoom}
                onChange={(e) => onCropChange({ ...crop, zoom: parseFloat(e.target.value) })}
                className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Pan X Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-zinc-300">
                <span className="flex items-center gap-1">
                  <Move className="w-3.5 h-3.5 text-amber-400" />
                  Pan Horizontal
                </span>
                <span className="text-amber-400 font-bold">{crop.panX}%</span>
              </div>
              <input
                type="range"
                min="-50"
                max="50"
                step="1"
                value={crop.panX}
                onChange={(e) => onCropChange({ ...crop, panX: parseInt(e.target.value) })}
                className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Pan Y Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-zinc-300">
                <span className="flex items-center gap-1">
                  <Move className="w-3.5 h-3.5 text-amber-400" />
                  Pan Vertical
                </span>
                <span className="text-amber-400 font-bold">{crop.panY}%</span>
              </div>
              <input
                type="range"
                min="-50"
                max="50"
                step="1"
                value={crop.panY}
                onChange={(e) => onCropChange({ ...crop, panY: parseInt(e.target.value) })}
                className="w-full accent-amber-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Quick Actions */}
            <div className="flex items-end justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleRotate}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs font-mono text-zinc-200 border border-zinc-800 hover:border-amber-400/50 transition-all cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5 text-amber-400" />
                Rotate 90°
              </button>

              <button
                type="button"
                onClick={handleResetCrop}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs font-mono text-zinc-400 hover:text-white border border-zinc-800 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
