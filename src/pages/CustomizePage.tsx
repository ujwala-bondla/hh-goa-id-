import React, { useState } from 'react';
import { PageRoute, BuilderCardData } from '../types';
import { CardPreview } from '../components/CardPreview';
import { THEMES, STACK_PRESETS, BUILDER_VIBES, generateTitleForStack } from '../constants/templates';
import { calculateBuilderRank } from '../utils/rankCalculator';
import { Terminal, RefreshCw, Sparkles, Layout, Palette, Award, ArrowRight, ArrowLeft, ShieldCheck, Zap } from 'lucide-react';

interface CustomizePageProps {
  data: BuilderCardData;
  onChange: (updated: Partial<BuilderCardData>) => void;
  onRegenerateTitle: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const CustomizePage: React.FC<CustomizePageProps> = ({
  data,
  onChange,
  onRegenerateTitle,
  onNavigate,
}) => {
  const [isRerolling, setIsRerolling] = useState(false);
  const [rerollText, setRerollText] = useState('');

  const handleRerollWithAnimation = () => {
    if (isRerolling) return;
    setIsRerolling(true);

    setRerollText('SCANNING STACK...');
    setTimeout(() => {
      setRerollText('GENERATING IDENTITY...');
      setTimeout(() => {
        onRegenerateTitle();
        setIsRerolling(false);
        setRerollText('');
      }, 180);
    }, 180);
  };

  const handleSelectStackPreset = (preset: string) => {
    const newTitle = generateTitleForStack(preset, data.builderTitle);
    onChange({ stack: preset, builderTitle: newTitle });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-medium uppercase tracking-wider mb-2">
            02 // CUSTOMIZE STAGE
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-white uppercase tracking-tight">
            DEFINE YOUR BUILDER.
          </h1>
          <p className="text-xs sm:text-sm font-sans text-zinc-400 mt-1">
            "Give the card a little context."
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('create')}
            className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-sans text-xs font-semibold border border-zinc-800 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK</span>
          </button>

          <button
            onClick={() => onNavigate('card')}
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold font-sans text-sm uppercase tracking-wide transition-all shadow-xl shadow-amber-500/20 cursor-pointer flex items-center gap-2"
          >
            <span>GENERATE CARD →</span>
          </button>
        </div>
      </div>

      {/* Split Responsive Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Editorial Form Controls (7 cols) */}
        <div className="lg:col-span-7 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-6">
          
          {/* Field 1: NAME */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-display font-medium text-white uppercase tracking-wider flex items-center gap-2">
                <span className="font-mono text-amber-400 font-bold">01 /</span> YOUR NAME
              </label>
              <span className="text-[10px] font-mono text-zinc-500 uppercase">IDENTITY</span>
            </div>
            <input
              type="text"
              value={data.name}
              onChange={(e) => onChange({ name: e.target.value })}
              placeholder="> Enter your name"
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-sans font-medium focus:outline-none focus:border-amber-400 transition-colors"
            />
          </div>

          {/* Field 2: STACK / ROLE */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-display font-medium text-white uppercase tracking-wider flex items-center gap-2">
                <span className="font-mono text-amber-400 font-bold">02 /</span> YOUR STACK
              </label>
              <span className="text-[10px] font-mono text-zinc-500 uppercase">STACK</span>
            </div>
            <input
              type="text"
              value={data.stack}
              onChange={(e) => onChange({ stack: e.target.value })}
              placeholder="> C++ / AI / FULL STACK"
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-sans font-medium focus:outline-none focus:border-amber-400 transition-colors"
            />

            {/* Quick Stack Preset Tags */}
            <div className="pt-1">
              <span className="text-[10px] font-mono text-zinc-400 block mb-1.5">
                Quick Preset Roles:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['FULL STACK DEVELOPER', 'AI ENGINEER', 'DESIGNER', 'PRODUCT BUILDER', 'FOUNDER', 'STUDENT BUILDER'].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => handleSelectStackPreset(preset)}
                    className={`px-2.5 py-1 rounded text-[11px] font-sans border transition-all cursor-pointer ${
                      data.stack === preset
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-semibold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Calculated Builder Rank Badge */}
            {(() => {
              const rank = calculateBuilderRank(data.stack);
              return (
                <div className="mt-3 p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-black text-xs shadow-md"
                      style={{ backgroundColor: rank.bgColor, color: rank.color, border: `1px solid ${rank.borderColor}` }}
                    >
                      L{rank.level}
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                        <span>CALCULATED BUILDER RANK</span>
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider"
                          style={{ backgroundColor: rank.bgColor, color: rank.color, border: `1px solid ${rank.borderColor}` }}
                        >
                          {rank.title}
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
                        {rank.description}
                      </p>
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 shrink-0" style={{ color: rank.color }} />
                </div>
              );
            })()}
          </div>

          {/* Builder Title Generation Callout */}
          <div className="p-4 rounded-xl bg-zinc-900 border border-amber-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-display font-medium text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                BUILDER TITLE
              </label>

              <button
                type="button"
                onClick={handleRerollWithAnimation}
                disabled={isRerolling}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-sans font-semibold border border-amber-500/40 transition-all cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRerolling ? 'animate-spin' : ''}`} />
                <span>↻ REROLL</span>
              </button>
            </div>

            {isRerolling ? (
              <div className="p-3 bg-zinc-950 rounded-lg text-amber-400 font-mono text-xs font-medium flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{rerollText}</span>
              </div>
            ) : (
              <input
                type="text"
                value={data.builderTitle}
                onChange={(e) => onChange({ builderTitle: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-amber-500/50 text-amber-300 font-display font-bold text-lg uppercase tracking-wider focus:outline-none focus:border-amber-400"
              />
            )}
          </div>

          {/* Field 3: BUILDER VIBE */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-display font-medium text-white uppercase tracking-wider flex items-center gap-2">
                <span className="font-mono text-amber-400 font-bold">03 /</span> BUILDER VIBE
              </label>
              <span className="text-[10px] font-mono text-zinc-500 uppercase">MISSION</span>
            </div>
            <input
              type="text"
              value={data.builderVibe}
              onChange={(e) => onChange({ builderVibe: e.target.value })}
              placeholder="> What are you building in Goa?"
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-sans text-sm focus:outline-none focus:border-amber-400 transition-colors"
            />

            <div className="flex flex-wrap gap-1.5 pt-1">
              {BUILDER_VIBES.slice(0, 4).map((vibe) => (
                <button
                  key={vibe}
                  onClick={() => onChange({ builderVibe: vibe })}
                  className={`px-2 py-1 rounded text-[10px] font-sans border transition-all cursor-pointer ${
                    data.builderVibe === vibe
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-semibold'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  "{vibe}"
                </button>
              ))}
            </div>
          </div>

          {/* Output Format Switcher & Theme Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-zinc-800/80 pt-4">
            
            {/* Format */}
            <div className="space-y-2">
              <label className="text-xs font-display font-medium text-zinc-300 uppercase flex items-center gap-1.5">
                <Layout className="w-3.5 h-3.5 text-amber-400" />
                FORMAT
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onChange({ format: 'card' })}
                  className={`p-2.5 rounded-xl border text-xs font-sans font-semibold cursor-pointer transition-all ${
                    data.format === 'card'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  CARD (4:5)
                </button>
                <button
                  onClick={() => onChange({ format: 'pfp' })}
                  className={`p-2.5 rounded-xl border text-xs font-sans font-semibold cursor-pointer transition-all ${
                    data.format === 'pfp'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  PFP (1:1)
                </button>
              </div>
            </div>

            {/* Badge Status */}
            <div className="space-y-2">
              <label className="text-xs font-display font-medium text-zinc-300 uppercase flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                BADGE TAG
              </label>
              <select
                value={data.badgeLabel}
                onChange={(e) => onChange({ badgeLabel: e.target.value })}
                className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-mono font-medium text-amber-300 focus:outline-none focus:border-amber-400"
              >
                {['VERIFIED BUILDER', '100x SHIPPER', 'VIP HACKER', 'OCT 28-31 2026'].map((badge) => (
                  <option key={badge} value={badge}>
                    {badge}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Theme Preset Selector */}
          <div className="space-y-2 border-t border-zinc-800/80 pt-4">
            <label className="text-xs font-display font-medium text-zinc-300 uppercase flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-amber-400" />
              THEME COLOR STYLING
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => onChange({ themeId: theme.id })}
                  className={`flex items-center gap-2 p-2 rounded-xl border text-left cursor-pointer transition-all ${
                    data.themeId === theme.id
                      ? 'bg-zinc-800 border-amber-400'
                      : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div
                    className="w-4 h-4 rounded-full border border-white/20 shrink-0"
                    style={{ backgroundColor: theme.accentColor }}
                  />
                  <span className="text-[11px] font-sans font-medium text-white truncate">
                    {theme.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Generate CTA Button */}
          <div className="pt-2">
            <button
              onClick={() => onNavigate('card')}
              className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold font-sans text-base tracking-wide transition-all shadow-xl shadow-amber-500/20 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>GENERATE BUILDER CARD →</span>
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: Live Responsive Card Preview (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
          <div className="text-center lg:text-left">
            <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest">
              LIVE PREVIEW
            </span>
          </div>
          <CardPreview data={data} />
        </div>

      </div>

    </div>
  );
};
