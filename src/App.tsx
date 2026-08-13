import React, { useState, useEffect } from 'react';
import { PageRoute, BuilderCardData, CropState, SampleAvatar } from './types';
import { SAMPLE_AVATARS, generateTitleForStack } from './constants/templates';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { TerminalShortcutsBar } from './components/TerminalShortcutsBar';
import { LandingPage } from './pages/LandingPage';
import { CreatePage } from './pages/CreatePage';
import { CustomizePage } from './pages/CustomizePage';
import { CardPage } from './pages/CardPage';
import { SharePage } from './pages/SharePage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('landing');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Random serial number generated once per session
  const [serialNumber] = useState(() => {
    const num = Math.floor(1000 + Math.random() * 9000);
    const suffix = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    return `HHG-2026-${num}-${suffix}`;
  });

  // Persistent card state across all page routes
  const [cardData, setCardData] = useState<BuilderCardData>({
    name: 'Mittapalli Bhargav',
    stack: 'C++ • AI/ML • Full Stack',
    builderVibe: 'Ship fast, break limits',
    builderTitle: 'THE DEBUGGING ARCHITECT',
    imageSrc: SAMPLE_AVATARS[0].url,
    crop: { zoom: 1, panX: 0, panY: 0, rotate: 0 },
    format: 'card',
    themeId: 'cyber-dark',
    badgeLabel: 'VERIFIED BUILDER',
    serialNumber: serialNumber,
  });

  const handleNavigate = (page: PageRoute) => {
    if (page === currentPage) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      try {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
      setTimeout(() => {
        setIsTransitioning(false);
      }, 150);
    }, 200);
  };

  const handleUpdateCardData = (updated: Partial<BuilderCardData>) => {
    setCardData((prev) => ({ ...prev, ...updated }));
  };

  const handleImageSelected = (src: string) => {
    setCardData((prev) => ({
      ...prev,
      imageSrc: src,
      crop: { zoom: 1, panX: 0, panY: 0, rotate: 0 },
    }));
  };

  const handleCropChange = (crop: CropState) => {
    setCardData((prev) => ({ ...prev, crop }));
  };

  const handleSampleSelected = (avatar: SampleAvatar) => {
    const title = generateTitleForStack(avatar.role);
    setCardData((prev) => ({
      ...prev,
      name: avatar.name,
      stack: avatar.role,
      builderVibe: avatar.vibe,
      builderTitle: title,
      imageSrc: avatar.url,
      crop: { zoom: 1, panX: 0, panY: 0, rotate: 0 },
    }));
  };

  const handleRegenerateTitle = () => {
    const newTitle = generateTitleForStack(cardData.stack, cardData.builderTitle);
    setCardData((prev) => ({ ...prev, builderTitle: newTitle }));
  };

  const handleResetCard = () => {
    setCardData((prev) => ({
      ...prev,
      name: '',
      stack: '',
      builderVibe: '',
      builderTitle: 'THE LOGIC BUILDER',
      imageSrc: null,
      crop: { zoom: 1, panX: 0, panY: 0, rotate: 0 },
    }));
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#080A0E] text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-black relative overflow-x-hidden">
        
        {/* Page Transition Accent Line Overlay */}
        <div
          className={`fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 z-50 transition-all duration-300 pointer-events-none ${
            isTransitioning ? 'w-full opacity-100 scale-x-100' : 'w-0 opacity-0 scale-x-0'
          }`}
        />

        {/* Desktop Custom Subtle Cursor Accent */}
        <CustomCursor />

        {/* Global Minimal Navigation Bar */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          hasPhoto={Boolean(cardData.imageSrc)}
        />

        {/* Page Views with Smooth Fast Transitions */}
        <main className={`flex-1 transition-opacity duration-300 ${isTransitioning ? 'opacity-20' : 'opacity-100'}`}>
          {currentPage === 'landing' && (
            <LandingPage
              onNavigate={handleNavigate}
              sampleCardData={cardData}
            />
          )}

          {currentPage === 'create' && (
            <CreatePage
              imageSrc={cardData.imageSrc}
              crop={cardData.crop}
              onImageSelected={handleImageSelected}
              onCropChange={handleCropChange}
              onSampleSelected={handleSampleSelected}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'customize' && (
            <CustomizePage
              data={cardData}
              onChange={handleUpdateCardData}
              onRegenerateTitle={handleRegenerateTitle}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'card' && (
            <CardPage
              data={cardData}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'share' && (
            <SharePage
              data={cardData}
              onNavigate={handleNavigate}
              onReset={handleResetCard}
            />
          )}
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Global Terminal Keyboard Navigation Controller */}
        <TerminalShortcutsBar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onRegenerateTitle={handleRegenerateTitle}
          onReset={handleResetCard}
          hasPhoto={Boolean(cardData.imageSrc)}
          onSelectDefaultSample={() => handleSampleSelected(SAMPLE_AVATARS[0])}
        />

      </div>
    </ThemeProvider>
  );
}
