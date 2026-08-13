import { ThemePreset, SampleAvatar } from '../types';

export const THEMES: ThemePreset[] = [
  {
    id: 'cyber-dark',
    name: 'Cyber Goa (Default)',
    bgGradient: 'from-amber-500/20 via-zinc-900 to-black',
    cardBg: '#0d0f14',
    cardBorder: '#f59e0b', // Amber-500
    headerBg: '#181b22',
    accentColor: '#f59e0b',
    accentSecondary: '#fbbf24',
    textColor: '#ffffff',
    subtextColor: '#a1a1aa',
    badgeBg: '#f59e0b',
    badgeText: '#000000',
  },
  {
    id: 'neon-terminal',
    name: 'Matrix Neon',
    bgGradient: 'from-emerald-500/20 via-zinc-900 to-black',
    cardBg: '#09120e',
    cardBorder: '#10b981', // Emerald-500
    headerBg: '#0f1f18',
    accentColor: '#10b981',
    accentSecondary: '#34d399',
    textColor: '#ffffff',
    subtextColor: '#9ca3af',
    badgeBg: '#10b981',
    badgeText: '#000000',
  },
  {
    id: 'goa-sunset',
    name: 'Goa Sunset Glow',
    bgGradient: 'from-rose-500/20 via-purple-900/40 to-black',
    cardBg: '#140c17',
    cardBorder: '#f43f5e', // Rose-500
    headerBg: '#211326',
    accentColor: '#f43f5e',
    accentSecondary: '#fb7185',
    textColor: '#ffffff',
    subtextColor: '#d8b4fe',
    badgeBg: '#f43f5e',
    badgeText: '#ffffff',
  },
  {
    id: 'ocean-matrix',
    name: 'Arabian Sea Cyber',
    bgGradient: 'from-cyan-500/20 via-slate-900 to-black',
    cardBg: '#0a121d',
    cardBorder: '#06b6d4', // Cyan-500
    headerBg: '#101d2d',
    accentColor: '#06b6d4',
    accentSecondary: '#38bdf8',
    textColor: '#ffffff',
    subtextColor: '#94a3b8',
    badgeBg: '#06b6d4',
    badgeText: '#000000',
  },
  {
    id: 'monochrome-brutalist',
    name: 'Brutalist Mono',
    bgGradient: 'from-zinc-500/20 via-zinc-900 to-black',
    cardBg: '#121214',
    cardBorder: '#e4e4e7', // Zinc-200
    headerBg: '#1f1f23',
    accentColor: '#ffffff',
    accentSecondary: '#a1a1aa',
    textColor: '#ffffff',
    subtextColor: '#a1a1aa',
    badgeBg: '#ffffff',
    badgeText: '#000000',
  },
];

export const STACK_PRESETS = [
  'C++ • AI/ML • Systems',
  'Full Stack • React • Node',
  'AI / LLMs • Python • PyTorch',
  'Rust • Distributed Systems',
  'Product & UI/UX Design',
  'Solana • Web3 • Smart Contracts',
  'Cybersecurity • Reverse Eng',
  'iOS • React Native • Mobile',
  'Autonomous Agents • LangChain',
];

export const BUILDER_VIBES = [
  'Ship fast, break limits',
  'Build something crazy',
  '100x Engineer mode',
  'Sleep is optional in Goa',
  '0 to 1 in 72 hours',
  'Terminal-first mindset',
  'Debugging at 4 AM',
  'Deploying to production on Friday',
  'Code, Chai & Sunset',
];

export const TITLE_DICTIONARY: Record<string, string[]> = {
  ai: [
    'THE MODEL WHISPERER',
    'THE AI ARCHITECT',
    'THE PROMPT SORCERER',
    'THE AGENT BUILDER',
    'THE NEURAL OPERATOR',
    'THE VECTOR ALCHEMIST',
    'THE TENSOR ENGINE',
  ],
  ml: [
    'THE MODEL WHISPERER',
    'THE DATA SYNTHESIZER',
    'THE ALGORITHM WARRIOR',
    'THE TENSOR HACKER',
  ],
  frontend: [
    'THE PIXEL ENGINEER',
    'THE UI SORCERER',
    'THE INTERFACE ALCHEMIST',
    'THE RENDER MACHINE',
    'THE COMPONENT CRAFTSMAN',
  ],
  backend: [
    'THE SYSTEM BREAKER',
    'THE LOGIC ARCHITECT',
    'THE API ARCHITECT',
    'THE DATABASE WHISPERER',
    'THE INFRASTRUCTURE WARRIOR',
  ],
  fullstack: [
    'THE STACK ARCHITECT',
    'THE FULL-STACK NOMAD',
    'THE SHIP MACHINE',
    'THE END-TO-END BUILDER',
    'THE RAPID PROTOTYPER',
  ],
  rust: [
    'THE MEMORY WHISPERER',
    'THE ZERO-COST WARRIOR',
    'THE SYSTEMS ALCHEMIST',
    'THE CONCURRENCY KING',
  ],
  cpp: [
    'THE POINTER ARCHITECT',
    'THE SPEED WARRIOR',
    'THE HARDWARE WHISPERER',
    'THE BARE-METAL HACKER',
  ],
  web3: [
    'THE BLOCKCHAIN ARCHITECT',
    'THE SMART CONTRACT WARRIOR',
    'THE ON-CHAIN BUILDER',
    'THE CRYPTO ALCHEMIST',
  ],
  design: [
    'THE INTERFACE ALCHEMIST',
    'THE PIXEL CRAFTSMAN',
    'THE VECTOR WARRIOR',
    'THE UX STRATEGIST',
  ],
  mobile: [
    'THE TOUCH ENGINEER',
    'THE POCKET BUILDER',
    'THE APP CRAFTSMAN',
    'THE NATIVE WARRIOR',
  ],
  security: [
    'THE BUG HUNTER',
    'THE ZERO-DAY ARCHITECT',
    'THE CYBER SENTINEL',
    'THE REVERSE ENGINEER',
  ],
  general: [
    'THE DEBUGGING ARCHITECT',
    'THE CODE ALCHEMIST',
    'THE SHIP MACHINE',
    'THE LOGIC BUILDER',
    'THE NIGHT SHIPPER',
    'THE PRODUCT HACKER',
    'THE TERMINAL WARRIOR',
    'THE RAPID PROTOTYPER',
    'THE SYSTEM ARCHITECT',
    'THE DISRUPTIVE BUILDER',
  ],
};

export function generateTitleForStack(stack: string, currentTitle?: string): string {
  const stackLower = (stack || '').toLowerCase();
  let pool: string[] = [];

  if (stackLower.includes('ai') || stackLower.includes('llm') || stackLower.includes('gpt') || stackLower.includes('agent')) {
    pool.push(...TITLE_DICTIONARY.ai);
  }
  if (stackLower.includes('ml') || stackLower.includes('pytorch') || stackLower.includes('python')) {
    pool.push(...TITLE_DICTIONARY.ml);
  }
  if (stackLower.includes('front') || stackLower.includes('react') || stackLower.includes('ui') || stackLower.includes('web')) {
    pool.push(...TITLE_DICTIONARY.frontend);
  }
  if (stackLower.includes('back') || stackLower.includes('node') || stackLower.includes('api') || stackLower.includes('database')) {
    pool.push(...TITLE_DICTIONARY.backend);
  }
  if (stackLower.includes('full') || stackLower.includes('stack')) {
    pool.push(...TITLE_DICTIONARY.fullstack);
  }
  if (stackLower.includes('rust')) {
    pool.push(...TITLE_DICTIONARY.rust);
  }
  if (stackLower.includes('c++') || stackLower.includes('cpp') || stackLower.includes('c/c++')) {
    pool.push(...TITLE_DICTIONARY.cpp);
  }
  if (stackLower.includes('web3') || stackLower.includes('solana') || stackLower.includes('crypto') || stackLower.includes('chain')) {
    pool.push(...TITLE_DICTIONARY.web3);
  }
  if (stackLower.includes('design') || stackLower.includes('ux') || stackLower.includes('figma')) {
    pool.push(...TITLE_DICTIONARY.design);
  }
  if (stackLower.includes('mobile') || stackLower.includes('ios') || stackLower.includes('android')) {
    pool.push(...TITLE_DICTIONARY.mobile);
  }
  if (stackLower.includes('cyber') || stackLower.includes('security') || stackLower.includes('reverse')) {
    pool.push(...TITLE_DICTIONARY.security);
  }

  // Always blend with general pool
  pool.push(...TITLE_DICTIONARY.general);

  // Filter out current title if pool length > 1
  if (currentTitle && pool.length > 1) {
    pool = pool.filter((t) => t !== currentTitle);
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex] || 'THE DEBUGGING ARCHITECT';
}

// Built-in high quality SVG / sample avatars for 1-click test drive
export const SAMPLE_AVATARS: SampleAvatar[] = [
  {
    id: 'sample-1',
    name: 'Mittapalli Bhargav',
    role: 'C++ • AI/ML • Full Stack',
    vibe: 'Building autonomous AI agents at 3 AM',
    url: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'><rect width='800' height='800' fill='%230b0e14'/><circle cx='400' cy='400' r='380' fill='none' stroke='%23f59e0b' stroke-width='4' opacity='0.3'/><circle cx='400' cy='320' r='140' fill='%23181c24' stroke='%23f59e0b' stroke-width='6'/><path d='M180 680 C 180 520, 620 520, 620 680 Z' fill='%23181c24' stroke='%23f59e0b' stroke-width='6'/><circle cx='350' cy='300' r='18' fill='%23f59e0b'/><circle cx='450' cy='300' r='18' fill='%23f59e0b'/><path d='M350 380 Q400 410 450 380' stroke='%23f59e0b' stroke-width='8' fill='none' stroke-linecap='round'/><text x='400' y='740' font-family='monospace' font-size='28' font-weight='bold' fill='%23f59e0b' text-anchor='middle'>BUILDER // AI_01</text></svg>`,
  },
  {
    id: 'sample-2',
    name: 'Aarav Sharma',
    role: 'Rust • Distributed Systems',
    vibe: 'Zero allocations, 100x performance',
    url: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'><rect width='800' height='800' fill='%23081410'/><circle cx='400' cy='400' r='380' fill='none' stroke='%2310b981' stroke-width='4' opacity='0.3'/><circle cx='400' cy='320' r='140' fill='%2310241b' stroke='%2310b981' stroke-width='6'/><path d='M180 680 C 180 520, 620 520, 620 680 Z' fill='%2310241b' stroke='%2310b981' stroke-width='6'/><circle cx='350' cy='300' r='18' fill='%2310b981'/><circle cx='450' cy='300' r='18' fill='%2310b981'/><path d='M350 380 Q400 410 450 380' stroke='%2310b981' stroke-width='8' fill='none' stroke-linecap='round'/><text x='400' y='740' font-family='monospace' font-size='28' font-weight='bold' fill='%2310b981' text-anchor='middle'>BUILDER // RUST_02</text></svg>`,
  },
  {
    id: 'sample-3',
    name: 'Ananya Patel',
    role: 'Product Designer • Frontend',
    vibe: 'Crafting pixel-perfect interface magic',
    url: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'><rect width='800' height='800' fill='%23170b18'/><circle cx='400' cy='400' r='380' fill='none' stroke='%23f43f5e' stroke-width='4' opacity='0.3'/><circle cx='400' cy='320' r='140' fill='%2328122a' stroke='%23f43f5e' stroke-width='6'/><path d='M180 680 C 180 520, 620 520, 620 680 Z' fill='%2328122a' stroke='%23f43f5e' stroke-width='6'/><circle cx='350' cy='300' r='18' fill='%23f43f5e'/><circle cx='450' cy='300' r='18' fill='%23f43f5e'/><path d='M350 380 Q400 410 450 380' stroke='%23f43f5e' stroke-width='8' fill='none' stroke-linecap='round'/><text x='400' y='740' font-family='monospace' font-size='28' font-weight='bold' fill='%23f43f5e' text-anchor='middle'>BUILDER // DESIGN_03</text></svg>`,
  },
  {
    id: 'sample-4',
    name: 'Vikram Mehta',
    role: 'Solana • Web3 Infrastructure',
    vibe: 'On-chain speed & decentralized future',
    url: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'><rect width='800' height='800' fill='%230a131c'/><circle cx='400' cy='400' r='380' fill='none' stroke='%2306b6d4' stroke-width='4' opacity='0.3'/><circle cx='400' cy='320' r='140' fill='%23102233' stroke='%2306b6d4' stroke-width='6'/><path d='M180 680 C 180 520, 620 520, 620 680 Z' fill='%23102233' stroke='%2306b6d4' stroke-width='6'/><circle cx='350' cy='300' r='18' fill='%2306b6d4'/><circle cx='450' cy='300' r='18' fill='%2306b6d4'/><path d='M350 380 Q400 410 450 380' stroke='%2306b6d4' stroke-width='8' fill='none' stroke-linecap='round'/><text x='400' y='740' font-family='monospace' font-size='28' font-weight='bold' fill='%2306b6d4' text-anchor='middle'>BUILDER // WEB3_04</text></svg>`,
  },
];
