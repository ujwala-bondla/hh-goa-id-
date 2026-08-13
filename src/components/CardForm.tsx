import React, { useState } from 'react';
import { User, Code2, Flame, RefreshCw, Palette, Layout, Award, Sparkles, Terminal } from 'lucide-react';
import { BuilderCardData, CardFormat, ThemeId } from '../types';
import { THEMES, STACK_PRESETS, BUILDER_VIBES, generateTitleForStack } from '../constants/templates';

interface CardFormProps {
  data: BuilderCardData;
  onChange: (updated: Partial<BuilderCardData>) => void;
  onRegenerateTitle: () => void;
}

export const CardForm: React.FC<CardFormProps> = ({
  data,
  onChange,
  onRegenerateTitle,
}) => {
  const [isRerolling, setIsRerolling] = useState(false);
  const [scanStepText, setScanStepText] = useState('');

  const handleRerollTitleWithAnimation = () => {
    if (isRerolling) return;
    setIsRerolling(true);

    setScanStepText('SCANNING BUILDER PROFILE...');
    setTimeout(() => {
      setScanStepText('ANALYZING STACK...');
      setTimeout(() => {
        setScanStepText('GENERATING TITLE...');
        setTimeout(() => {
          onRegenerateTitle();
          setIsRerolling(false);
          setScanStepText('');
        }, 150);
      }, 150);
    }, 150);
  };

  const handleSelectStackPreset = (preset: string) => {
    const newTitle = generateTitleForStack(preset, data.builderTitle);
    onChange({
      stack: preset,
      builderTitle: newTitle,
    });
  };

  const handleSelectVibePreset = (vibe: string) => {
    onChange({ builderVibe: vibe });
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-6">
      
      {/* Header */}
      <div className="border-b border-zinc-800/80 pb-4">
        <div className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest mb-1">
          02 // DEVELOPER PROFILE
        </div>
        <h3 className="text-xl font-black font-display text-white flex items-center gap-2 uppercase">
          <Terminal className="w-5 h-5 text-amber-400" />
          BUILDER DATA INPUT
        </h3>
        <p className="text-xs text-zinc-400 font-mono mt-0.5">
          Enter your profile details to encode on your Hacker House pass.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* Name Field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="text-amber-400 font-extrabold">01 /</span> YOUR NAME
            </label>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              IDENTITY
            </span>
          </div>
          <div className="relative">
            <input
              type="text"
              value={data.name}
              onChange={(e) => onChange({ name: e.target.value })}
              placeholder="> Enter your name"
              className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 font-mono font-medium focus:outline-none focus:border-amber-400 transition-colors"
            />
          </div>
        </div>

        {/* Stack Field */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="text-amber-400 font-extrabold">02 /</span> YOUR STACK
            </label>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              STACK
            </span>
          </div>

          <input
            type="text"
            value={data.stack}
            onChange={(e) => onChange({ stack: e.target.value })}
            placeholder="> C++ / AI / FULL STACK"
            className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 font-mono font-medium focus:outline-none focus:border-amber-400 transition-colors"
          />

          {/* Quick Stack Presets */}
          <div className="pt-1">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2 block">
              Quick Stack Presets:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {STACK_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleSelectStackPreset(preset)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                    data.stack === preset
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Builder Title Generation Box */}
        <div className="space-y-2 p-4 rounded-xl bg-zinc-950 border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              BUILDER TITLE GENERATOR
            </label>

            <button
              type="button"
              onClick={handleRerollTitleWithAnimation}
              disabled={isRerolling}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRerolling ? 'animate-spin' : ''}`} />
              <span>↻ REROLL TITLE</span>
            </button>
          </div>

          {/* Large Typographic Title Treatment */}
          <div className="relative pt-1">
            {isRerolling ? (
              <div className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-amber-500/60 text-amber-400 font-mono text-xs font-bold flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{scanStepText}</span>
              </div>
            ) : (
              <input
                type="text"
                value={data.builderTitle}
                onChange={(e) => onChange({ builderTitle: e.target.value })}
                placeholder="THE DEBUGGING ARCHITECT"
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-amber-500/50 text-amber-300 font-black font-display text-lg uppercase tracking-wider focus:outline-none focus:border-amber-400"
              />
            )}
          </div>
        </div>

        {/* Builder Vibe Field */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="text-amber-400 font-extrabold">03 /</span> YOUR BUILDER VIBE
            </label>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              MISSION
            </span>
          </div>

          <input
            type="text"
            value={data.builderVibe}
            onChange={(e) => onChange({ builderVibe: e.target.value })}
            placeholder="> What are you building in Goa?"
            className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-600 font-mono text-sm focus:outline-none focus:border-amber-400 transition-colors"
          />

          <div className="flex flex-wrap gap-1.5 pt-1">
            {BUILDER_VIBES.slice(0, 4).map((vibe) => (
              <button
                key={vibe}
                type="button"
                onClick={() => handleSelectVibePreset(vibe)}
                className={`px-2 py-1 rounded text-[11px] font-mono transition-all cursor-pointer ${
                  data.builderVibe === vibe
                    ? 'bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30'
                    : 'bg-zinc-950 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                }`}
              >
                "{vibe}"
              </button>
            ))}
          </div>
        </div>

        {/* Output Format Switcher */}
        <div className="space-y-2 border-t border-zinc-800/80 pt-4">
          <label className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
            <Layout className="w-3.5 h-3.5 text-amber-400" />
            OUTPUT FORMAT
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChange({ format: 'card' })}
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${
                data.format === 'card'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-md shadow-amber-500/10'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span>BUILDER CARD (4:5)</span>
            </button>

            <button
              type="button"
              onClick={() => onChange({ format: 'pfp' })}
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${
                data.format === 'pfp'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-md shadow-amber-500/10'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span>PFP FRAME (1:1)</span>
            </button>
          </div>
        </div>

        {/* Theme Preset Selector */}
        <div className="space-y-2 border-t border-zinc-800/80 pt-4">
          <label className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-amber-400" />
            CARD THEME STYLING
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => onChange({ themeId: theme.id })}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all text-left cursor-pointer ${
                  data.themeId === theme.id
                    ? 'bg-zinc-800 border-amber-400 ring-1 ring-amber-400/50'
                    : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div
                  className="w-5 h-5 rounded-full border border-white/20 shrink-0"
                  style={{ backgroundColor: theme.accentColor }}
                />
                <span className="text-xs font-mono font-bold text-white truncate">
                  {theme.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Badge Label Tag */}
        <div className="space-y-2 border-t border-zinc-800/80 pt-4">
          <label className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            BADGE STATUS TAG
          </label>

          <div className="flex flex-wrap gap-1.5">
            {['VERIFIED BUILDER', '100x SHIPPER', 'VIP HACKER', 'OCT 28-31 2026'].map((badge) => (
              <button
                key={badge}
                type="button"
                onClick={() => onChange({ badgeLabel: badge })}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  data.badgeLabel === badge
                    ? 'bg-amber-500 text-black font-extrabold'
                    : 'bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {badge}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
