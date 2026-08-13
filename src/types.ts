export type CardFormat = 'card' | 'pfp';

export type PageRoute = 'landing' | 'create' | 'customize' | 'card' | 'share';

export type ThemeId = 'cyber-dark' | 'neon-terminal' | 'goa-sunset' | 'ocean-matrix' | 'monochrome-brutalist';

export interface CropState {
  zoom: number; // 1 to 3
  panX: number; // -100 to 100 (% offset)
  panY: number; // -100 to 100 (% offset)
  rotate: number; // 0, 90, 180, 270
}

export interface ThemePreset {
  id: ThemeId;
  name: string;
  bgGradient: string;
  cardBg: string;
  cardBorder: string;
  headerBg: string;
  accentColor: string;
  accentSecondary: string;
  textColor: string;
  subtextColor: string;
  badgeBg: string;
  badgeText: string;
}

export interface BuilderCardData {
  name: string;
  stack: string;
  builderVibe: string;
  builderTitle: string;
  imageSrc: string | null;
  crop: CropState;
  format: CardFormat;
  themeId: ThemeId;
  badgeLabel: string;
  serialNumber: string;
}

export interface SampleAvatar {
  id: string;
  name: string;
  role: string;
  vibe: string;
  url: string;
}
