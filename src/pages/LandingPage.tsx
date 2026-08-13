import React, { useState, useEffect, useRef } from 'react';
import { PageRoute, BuilderCardData } from '../types';
import { RadarGraphic } from '../components/RadarGraphic';
import { DataStreamGrid } from '../components/DataStreamGrid';
import { CardPreview } from '../components/CardPreview';
import { ShowcaseGallery } from '../components/ShowcaseGallery';
import { BuilderManifesto } from '../components/BuilderManifesto';
import { Terminal, ArrowRight, Sparkles, HelpCircle, X, ExternalLink, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: PageRoute) => void;
  sampleCardData: BuilderCardData;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  sampleCardData,
}) => {
  // Hero Entrance Sequence Steps (0 to 6)
  const [seqStep, setSeqStep] = useState<number>(0);
  const [showModal, setShowModal] = useState(false);
  const [activeScrollSection, setActiveScrollSection] = useState<number>(0);

  // Mouse Parallax Offsets
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cardTilt, setCardTilt] = useState({ rotX: 0, rotY: 0, shineX: 50, shineY: 50 });

  const cardRef = useRef<HTMLDivElement>(null);

  // Timed Entrance Sequence (<1.8s)
  useEffect(() => {
    const t1 = setTimeout(() => setSeqStep(1), 200);  // scanline sweep
    const t2 = setTimeout(() => setSeqStep(2), 400);  // metadata fade
    const t3 = setTimeout(() => setSeqStep(3), 600);  // "BUILD."
    const t4 = setTimeout(() => setSeqStep(4), 850);  // "SHIP."
    const t5 = setTimeout(() => setSeqStep(5), 1100); // "SHARE." + radar
    const t6 = setTimeout(() => setSeqStep(6), 1400); // CTA + Card
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, []);

  // Mouse Parallax Handler
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 768) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const y = (e.clientY / innerHeight - 0.5) * 2; // -1 to 1
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Card 3D Perspective Tilt Handler
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.innerWidth < 768) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Max 3-4 degree rotation
    const rotX = ((y - centerY) / centerY) * -4;
    const rotY = ((x - centerX) / centerX) * 4;
    const shineX = (x / rect.width) * 100;
    const shineY = (y / rect.height) * 100;

    setCardTilt({ rotX, rotY, shineX, shineY });
  };

  const handleCardMouseLeave = () => {
    setCardTilt({ rotX: 0, rotY: 0, shineX: 50, shineY: 50 });
  };

  // Scroll Progress Tracker
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 400) setActiveScrollSection(0);
      else if (scrollY < 900) setActiveScrollSection(1);
      else if (scrollY < 1400) setActiveScrollSection(2);
      else if (scrollY < 1900) setActiveScrollSection(3);
      else setActiveScrollSection(4);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const progressSteps = [
    { num: '01', label: 'BUILD' },
    { num: '02', label: 'UPLOAD' },
    { num: '03', label: 'DEFINE' },
    { num: '04', label: 'GENERATE' },
    { num: '05', label: 'SHIP' },
  ];

  return (
    <div className="space-y-16 pb-16 relative">

      {/* Vertical Scroll Progress Indicator (Desktop Only) */}
      <div className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-4 font-mono text-[10px]">
        {progressSteps.map((s, idx) => {
          const isActive = activeScrollSection === idx;
          return (
            <div
              key={s.num}
              className={`flex items-center gap-2 transition-all duration-300 ${
                isActive ? 'text-amber-400 font-bold translate-x-1' : 'text-zinc-600 opacity-60'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-amber-400' : 'bg-zinc-700'}`} />
              <span>{s.num}</span>
              <span className="tracking-wider">{s.label}</span>
            </div>
          );
        })}
      </div>

      {/* ===================================================
          HERO SECTION WITH ENTRANCE SEQUENCE & PARALLAX
         =================================================== */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 border-b border-zinc-800/80 bg-[#080A0E] bg-tech-grid bg-noise-grain min-h-[85vh] flex flex-col justify-center">
        
        {/* Step 2: Thin Horizontal Scanning Sweep Line */}
        <div
          className={`absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent z-20 pointer-events-none transition-all duration-1000 ${
            seqStep >= 1 ? 'top-full opacity-0' : 'top-0 opacity-100'
          }`}
        />

        {/* Step 5: Goa Contour Radar Background with Mouse Parallax */}
        <div
          style={{
            transform: `translate3d(${mousePos.x * 12}px, ${mousePos.y * 12}px, 0)`,
            transition: 'transform 0.1s ease-out',
          }}
          className={`transition-opacity duration-700 ${seqStep >= 5 ? 'opacity-100' : 'opacity-20'}`}
        >
          <RadarGraphic />
          <DataStreamGrid />
        </div>

        {/* Step 3: Top Floating Coordinates & Technical Metadata */}
        <div
          className={`absolute top-4 left-4 right-4 max-w-6xl mx-auto flex items-center justify-between text-[10px] font-mono text-zinc-500 z-10 pointer-events-none hidden sm:flex transition-opacity duration-500 ${
            seqStep >= 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-amber-400 font-bold">15.2993° N  74.1240° E</span>
            <span>•</span>
            <span>HH_GOA_2026 // BUILDER_SYSTEM</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-emerald-400 font-bold">SYSTEM_STATUS / ONLINE</span>
            <span>•</span>
            <span>GOA / INDIA</span>
          </div>
        </div>

        {/* Hero Central Content */}
        <div
          style={{
            transform: `translate3d(${mousePos.x * 4}px, ${mousePos.y * 4}px, 0)`,
            transition: 'transform 0.1s ease-out',
          }}
          className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-6"
        >
          
          {/* Step 1: Technical Typewriter Terminal Label */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/90 border border-zinc-800 text-xs font-mono text-amber-400 shadow-inner">
              <Terminal className="w-3.5 h-3.5 text-amber-400" />
              <span>HH_GOA_2026 / BUILDER_SYSTEM</span>
              <span className="w-1.5 h-3 bg-amber-400 animate-cursor-blink" />
            </div>
          </div>

          {/* Step 4: Word-By-Word Choreographed Headline Reveal */}
          <div className="space-y-1">
            <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold font-display tracking-tight uppercase leading-[0.92] select-none flex flex-col items-center justify-center">
              
              {/* BUILD. */}
              <span
                className={`transition-all duration-500 transform ${
                  seqStep >= 3
                    ? 'opacity-100 translate-y-0 filter blur-0 text-white'
                    : 'opacity-0 translate-y-6 filter blur-sm'
                }`}
              >
                BUILD.
              </span>

              {/* SHIP. */}
              <span
                className={`transition-all duration-500 transform ${
                  seqStep >= 4
                    ? 'opacity-100 translate-y-0 filter blur-0 text-amber-400'
                    : 'opacity-0 translate-y-6 filter blur-sm'
                }`}
              >
                SHIP.
              </span>

              {/* SHARE. */}
              <span
                className={`transition-all duration-500 transform ${
                  seqStep >= 5
                    ? 'opacity-100 translate-y-0 filter blur-0 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500'
                    : 'opacity-0 translate-y-6 filter blur-sm'
                }`}
              >
                SHARE.
              </span>

            </h1>
          </div>

          {/* Description */}
          <p
            className={`text-base sm:text-lg text-zinc-400 font-normal max-w-xl mx-auto leading-relaxed transition-all duration-500 ${
              seqStep >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Turn your builder identity into an official HH Goa 2026 Builder Card.
          </p>

          {/* Step 6: Primary CTA Button */}
          <div
            className={`pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-500 ${
              seqStep >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <button
              onClick={() => onNavigate('create')}
              data-cursor-text="BUILD →"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-base sm:text-lg font-sans tracking-wide transition-all transform hover:-translate-y-1 active:translate-y-0 shadow-xl shadow-amber-500/25 cursor-pointer group"
            >
              <Sparkles className="w-5 h-5 fill-black group-hover:rotate-12 transition-transform" />
              <span>CREATE YOUR BUILDER CARD →</span>
            </button>

            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span>WHAT IS HH GOA?</span>
            </button>
          </div>

        </div>
      </section>

      {/* ===================================================
          HERO BUILDER CARD WITH 3D PERSPECTIVE TILT
         =================================================== */}
      <section className="max-w-5xl mx-auto px-4 relative z-10 pt-4">
        <div className="text-center mb-6">
          <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest block mb-1">
            01 // LIVE EXAMPLE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white uppercase tracking-tight">
            YOUR DIGITAL PASSPORT FOR GOA
          </h2>
        </div>

        <div className="relative max-w-md mx-auto perspective-1000">
          {/* Micro Floating Labels around Hero Card */}
          <div className="absolute -top-4 -left-4 sm:-left-8 z-20 px-3 py-1 rounded bg-black/90 border border-amber-500/40 text-[10px] font-mono text-amber-400 font-medium shadow-lg">
            BUILDER_001
          </div>

          <div className="absolute top-1/2 -right-4 sm:-right-10 z-20 px-3 py-1 rounded bg-black/90 border border-emerald-500/40 text-[10px] font-mono text-emerald-400 font-medium shadow-lg">
            STATUS / SHIPPING
          </div>

          <div className="absolute -bottom-4 left-4 z-20 px-3 py-1 rounded bg-black/90 border border-zinc-700 text-[10px] font-mono text-zinc-300 font-medium shadow-lg">
            #FrameInGoa
          </div>

          {/* 3D Perspective Interactive Builder Card */}
          <div
            ref={cardRef}
            onClick={() => onNavigate('create')}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{
              transform: `rotateX(${cardTilt.rotX}deg) rotateY(${cardTilt.rotY}deg)`,
              transition: cardTilt.rotX === 0 ? 'transform 0.5s ease-out' : 'none',
            }}
            className={`cursor-pointer shadow-2xl rounded-2xl overflow-hidden border border-amber-500/30 relative transition-all duration-700 ${
              seqStep >= 6 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
            }`}
            data-cursor-text="VIEW"
          >
            {/* Mouse Following Light Reflection Sheen Overlay */}
            <div
              style={{
                background: `radial-gradient(circle at ${cardTilt.shineX}% ${cardTilt.shineY}%, rgba(245, 158, 11, 0.15) 0%, transparent 60%)`,
              }}
              className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300"
            />

            <CardPreview data={sampleCardData} />
          </div>
        </div>
      </section>

      {/* ===================================================
          HOW IT WORKS (HORIZONTAL EDITORIAL SEQUENCE)
         =================================================== */}
      <section className="max-w-5xl mx-auto px-4 pt-12">
        <div className="border-t border-zinc-800/80 pt-14 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest">
              02 // PROCESS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-display text-white uppercase tracking-tight">
              HOW IT WORKS
            </h2>
          </div>

          {/* Horizontal Editorial Timeline Sequence */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            
            {/* Step 1 */}
            <div className="bg-zinc-950 border border-zinc-800/90 hover:border-amber-400/80 rounded-2xl p-6 relative group transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold font-mono text-amber-400">01</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                  PHOTO
                </span>
              </div>
              <h3 className="text-xl font-bold font-display text-white uppercase mb-2">
                UPLOAD
              </h3>
              <p className="text-xs font-sans text-zinc-400 leading-relaxed">
                Bring your photo or choose a sample avatar. We'll crop and extract your builder frame.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-zinc-950 border border-zinc-800/90 hover:border-amber-400/80 rounded-2xl p-6 relative group transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold font-mono text-amber-400">02</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                  IDENTITY
                </span>
              </div>
              <h3 className="text-xl font-bold font-display text-white uppercase mb-2">
                DEFINE
              </h3>
              <p className="text-xs font-sans text-zinc-400 leading-relaxed">
                Enter your name, stack, and vibe. Generate a custom builder title tailored to your skills.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-zinc-950 border border-zinc-800/90 hover:border-amber-400/80 rounded-2xl p-6 relative group transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold font-mono text-amber-400">03</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                  ASSEMBLY
                </span>
              </div>
              <h3 className="text-xl font-bold font-display text-white uppercase mb-2">
                GENERATE
              </h3>
              <p className="text-xs font-sans text-zinc-400 leading-relaxed">
                Watch your 1600px Builder Card assemble with serial metadata and verified badges.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-zinc-950 border border-zinc-800/90 hover:border-amber-400/80 rounded-2xl p-6 relative group transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold font-mono text-amber-400">04</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  SHARE
                </span>
              </div>
              <h3 className="text-xl font-bold font-display text-white uppercase mb-2">
                SHIP
              </h3>
              <p className="text-xs font-sans text-zinc-400 leading-relaxed">
                Download your high-res PNG and post directly to X with <span className="text-amber-400 font-mono">#FrameInGoa</span>.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Community Showcase Gallery */}
      <ShowcaseGallery />

      {/* Builder Manifesto Section */}
      <BuilderManifesto />

      {/* ===================================================
          FINAL LANDING CTA
         =================================================== */}
      <section className="max-w-4xl mx-auto px-4 text-center py-10">
        <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 border border-amber-500/40 rounded-3xl p-8 sm:p-12 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest">
            HACKER HOUSE GOA 2026
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white uppercase tracking-tight leading-tight">
            READY TO SHIP YOUR <br />
            <span className="text-amber-400">BUILDER IDENTITY?</span>
          </h2>

          <p className="text-xs sm:text-sm font-sans text-zinc-400 max-w-md mx-auto">
            100% Free. No signup required. Generate high-res export in 30 seconds.
          </p>

          <div>
            <button
              onClick={() => onNavigate('create')}
              data-cursor-text="BUILD →"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-base font-sans tracking-wide transition-all shadow-xl shadow-amber-500/25 cursor-pointer transform hover:scale-105"
            >
              <span>CREATE MY CARD →</span>
            </button>
          </div>
        </div>
      </section>

      {/* Info Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4 relative font-mono text-xs">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Terminal className="w-4 h-4" />
              <span>WHAT IS HH GOA 2026?</span>
            </div>

            <p className="text-zinc-300 leading-relaxed font-sans">
              Hacker House Goa is the flagship gathering for developers, architects, and founders in Goa, India (October 28–31, 2026).
            </p>

            <p className="text-zinc-400 leading-relaxed font-sans">
              Use this digital tool to encode your name, stack, and vibe onto an official Builder Card to share on X with <span className="text-amber-400 font-mono font-bold">#FrameInGoa</span>.
            </p>

            <div className="pt-2 flex items-center justify-between">
              <a
                href="https://hhgoa.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:underline flex items-center gap-1 font-bold font-mono"
              >
                <span>Visit hhgoa.com</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-amber-500 text-black font-bold rounded-lg cursor-pointer font-sans"
              >
                GOT IT
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
