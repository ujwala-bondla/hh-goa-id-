export interface BuilderRank {
  level: number;
  title: string;
  shortBadge: string;
  description: string;
  color: string;
  borderColor: string;
  bgColor: string;
}

/**
 * Calculates a unique, deterministic Builder Rank badge based on the stack information provided.
 */
export function calculateBuilderRank(stackInput: string): BuilderRank {
  const stack = (stackInput || '').trim().toLowerCase();

  if (!stack) {
    return {
      level: 1,
      title: 'Level 1: Novice',
      shortBadge: 'LEVEL 1: NOVICE',
      description: 'Initiate builder assembling foundational code blocks.',
      color: '#38bdf8', // Sky 400
      borderColor: 'rgba(56, 189, 248, 0.5)',
      bgColor: 'rgba(56, 189, 248, 0.15)',
    };
  }

  // High-power tech keywords score points
  const powerKeywords = [
    { word: 'ai', points: 3 },
    { word: 'ml', points: 3 },
    { word: 'rust', points: 4 },
    { word: 'c++', points: 4 },
    { word: 'solana', points: 3 },
    { word: 'cuda', points: 5 },
    { word: 'web3', points: 3 },
    { word: 'kernel', points: 5 },
    { word: 'compiler', points: 5 },
    { word: 'distributed', points: 4 },
    { word: 'full stack', points: 3 },
    { word: 'architect', points: 4 },
    { word: 'founder', points: 4 },
    { word: 'gpu', points: 4 },
    { word: 'llm', points: 4 },
    { word: 'agent', points: 3 },
    { word: 'python', points: 2 },
    { word: 'typescript', points: 2 },
    { word: 'react', points: 2 },
    { word: 'golang', points: 3 },
    { word: 'go', points: 2 },
    { word: 'system', points: 3 },
    { word: 'assembly', points: 5 },
  ];

  let score = 0;

  // 1. Keyword points
  powerKeywords.forEach(({ word, points }) => {
    if (stack.includes(word)) {
      score += points;
    }
  });

  // 2. Stack items count
  const tokens = stack.split(/[,•/+|&\s]+/).filter((t) => t.length > 1);
  score += tokens.length * 2;

  // 3. Deterministic hash offset based on char codes
  let charHash = 0;
  for (let i = 0; i < stack.length; i++) {
    charHash = (charHash << 5) - charHash + stack.charCodeAt(i);
    charHash |= 0;
  }
  const hashBonus = Math.abs(charHash) % 5; // 0 to 4
  score += hashBonus;

  // Level determination:
  if (score < 5) {
    return {
      level: 1,
      title: 'Level 1: Novice',
      shortBadge: 'LEVEL 1: NOVICE',
      description: 'Initiate builder assembling foundational code blocks.',
      color: '#38bdf8', // Sky 400
      borderColor: 'rgba(56, 189, 248, 0.5)',
      bgColor: 'rgba(56, 189, 248, 0.15)',
    };
  } else if (score < 9) {
    return {
      level: 2,
      title: 'Level 2: Shipper',
      shortBadge: 'LEVEL 2: SHIPPER',
      description: 'Pragmatic developer focused on rapid deployment.',
      color: '#34d399', // Emerald 400
      borderColor: 'rgba(52, 211, 153, 0.5)',
      bgColor: 'rgba(52, 211, 153, 0.15)',
    };
  } else if (score < 14) {
    return {
      level: 3,
      title: 'Level 3: Architect',
      shortBadge: 'LEVEL 3: ARCHITECT',
      description: 'System designer engineering scalable infrastructure.',
      color: '#f59e0b', // Amber 400
      borderColor: 'rgba(245, 158, 11, 0.5)',
      bgColor: 'rgba(245, 158, 11, 0.15)',
    };
  } else if (score < 19) {
    return {
      level: 4,
      title: 'Level 4: Alchemist',
      shortBadge: 'LEVEL 4: ALCHEMIST',
      description: 'Advanced engineer turning complex algorithms into magic.',
      color: '#a855f7', // Purple 500
      borderColor: 'rgba(168, 85, 247, 0.5)',
      bgColor: 'rgba(168, 85, 247, 0.15)',
    };
  } else {
    return {
      level: 5,
      title: 'Level 5: Legend',
      shortBadge: 'LEVEL 5: LEGEND',
      description: 'Master hacker in Goa whose code shapes the future.',
      color: '#ec4899', // Pink 500
      borderColor: 'rgba(236, 72, 153, 0.6)',
      bgColor: 'rgba(236, 72, 153, 0.18)',
    };
  }
}
