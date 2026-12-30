import type { CSSProperties } from 'react';
import { PaperType, PaperTexture } from '../types';

export interface PaperTextureOption {
  id: PaperTexture;
  label: string;
  shortLabel: string;
  description: string;
  bgColor: string;
  swatchStyle: CSSProperties;
}

export const PAPER_TEXTURE_OPTIONS: PaperTextureOption[] = [
  {
    id: 'clean-white',
    label: 'Clean White',
    shortLabel: 'Clean White',
    description: 'Crisp smooth bright sheet',
    bgColor: '#ffffff',
    swatchStyle: {
      backgroundColor: '#ffffff',
      backgroundImage:
        'radial-gradient(circle at 50% 45%, #ffffff 0%, #f5f5f2 100%)',
    },
  },
  {
    id: 'vintage-parchment',
    label: 'Aged Vintage Parchment',
    shortLabel: 'Parchment',
    description: 'Warm foxed ivory with soft grain',
    bgColor: '#f3e5c3',
    swatchStyle: {
      backgroundColor: '#f3e5c3',
      backgroundImage:
        'radial-gradient(circle at 30% 30%, rgba(255,250,235,0.65) 0%, transparent 55%), radial-gradient(circle at 80% 75%, rgba(145,98,45,0.22) 0%, transparent 65%), linear-gradient(135deg, #f8edd1 0%, #e9d2a1 100%)',
    },
  },
  {
    id: 'kraft-paper',
    label: 'Recycled Kraft Paper',
    shortLabel: 'Kraft Paper',
    description: 'Natural brown pulp & organic flecks',
    bgColor: '#d7b890',
    swatchStyle: {
      backgroundColor: '#d7b890',
      backgroundImage:
        'radial-gradient(circle at 25% 35%, rgba(255,244,225,0.25) 0%, transparent 50%), radial-gradient(circle at 75% 70%, rgba(92,58,28,0.26) 0%, transparent 60%), linear-gradient(135deg, #dfc39e 0%, #c9a579 100%)',
    },
  },
];

const TEXTURED_LEGACY_PAPERS: PaperType[] = ['vintage', 'parchment', 'kraft-recycled'];

// Subtle inline SVG grain & fiber data URIs (self-contained, offline-safe, no external requests)
const PARCHMENT_GRAIN_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.55  0 0 0 0 0.39  0 0 0 0 0.19  0 0 0 0.13 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E";

const KRAFT_FIBER_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='k'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 1.15' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.36  0 0 0 0 0.22  0 0 0 0 0.10  0 0 0 0.22 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23k)'/%3E%3Ccircle cx='28' cy='46' r='1.1' fill='%234a2e16' opacity='0.35'/%3E%3Ccircle cx='142' cy='22' r='0.9' fill='%233d2410' opacity='0.32'/%3E%3Ccircle cx='88' cy='112' r='1.2' fill='%2359381c' opacity='0.28'/%3E%3Ccircle cx='190' cy='84' r='0.8' fill='%23fff3dc' opacity='0.38'/%3E%3Ccircle cx='62' cy='178' r='1.0' fill='%234a2e16' opacity='0.3'/%3E%3Ccircle cx='164' cy='158' r='1.3' fill='%2359381c' opacity='0.26'/%3E%3Ccircle cx='18' cy='140' r='0.8' fill='%23fff3dc' opacity='0.34'/%3E%3Ccircle cx='118' cy='198' r='0.9' fill='%233d2410' opacity='0.28'/%3E%3Cpath d='M12 88 L36 86 M112 42 L134 44 M76 154 L104 152 M168 122 L196 124' stroke='%2359381c' stroke-width='0.6' opacity='0.22' stroke-linecap='round'/%3E%3C/svg%3E";

export function normalizePaperTexture(texture?: PaperTexture | string): PaperTexture {
  if (texture === 'vintage-parchment' || texture === 'kraft-paper') return texture;
  return 'clean-white';
}

export function resolvePaperBaseColor(
  paperType: PaperType,
  fallbackBgColor: string,
  paperTexture?: PaperTexture
): string {
  const texture = normalizePaperTexture(paperTexture);
  if (paperType === 'dark-aesthetic') return fallbackBgColor;
  if (texture === 'vintage-parchment') return '#f3e5c3';
  if (texture === 'kraft-paper') return '#d7b890';
  if (TEXTURED_LEGACY_PAPERS.includes(paperType)) return '#ffffff';
  return fallbackBgColor;
}

/**
 * Subtle surface overlay rendered beneath ink/diagrams for aged parchment or recycled kraft paper.
 */
export function getPaperTextureOverlayStyle(
  paperType: PaperType,
  paperTexture?: PaperTexture
): CSSProperties | null {
  if (paperType === 'dark-aesthetic') return null;
  const texture = normalizePaperTexture(paperTexture);

  if (texture === 'vintage-parchment') {
    return {
      backgroundImage: `
        url("${PARCHMENT_GRAIN_SVG}"),
        radial-gradient(ellipse at 18% 22%, rgba(255, 250, 232, 0.45) 0%, transparent 48%),
        radial-gradient(ellipse at 82% 76%, rgba(164, 118, 58, 0.16) 0%, transparent 52%),
        radial-gradient(ellipse at 50% 50%, transparent 56%, rgba(122, 82, 34, 0.24) 100%)
      `,
      backgroundSize: '180px 180px, 100% 100%, 100% 100%, 100% 100%',
      mixBlendMode: 'multiply',
      boxShadow: 'inset 0 0 68px rgba(122, 82, 34, 0.18)',
    };
  }

  if (texture === 'kraft-paper') {
    return {
      backgroundImage: `
        url("${KRAFT_FIBER_SVG}"),
        repeating-linear-gradient(178deg, rgba(102, 66, 30, 0.03) 0px, rgba(102, 66, 30, 0.03) 2px, transparent 2px, transparent 9px),
        radial-gradient(ellipse at 26% 18%, rgba(255, 240, 214, 0.22) 0%, transparent 52%),
        radial-gradient(ellipse at 50% 50%, transparent 54%, rgba(84, 52, 22, 0.24) 100%)
      `,
      backgroundSize: '220px 220px, 100% 100%, 100% 100%, 100% 100%',
      mixBlendMode: 'multiply',
      boxShadow: 'inset 0 0 56px rgba(78, 48, 20, 0.2)',
    };
  }

  return null;
}

export interface PaperDefinition {
  id: PaperType;
  name: string;
  category: 'school' | 'aesthetic' | 'realistic' | 'math';
  badge: string;
  tags: string[];
  description: string;
  bgColor: string;
  lineColor: string;
  marginColor: string;
  recommendedLineHeight: number;
  recommendedTopMargin: number;
}

export const PAPER_DEFINITIONS: PaperDefinition[] = [
  // =========================================================================
  // CATEGORY 1: AUTHENTIC SCHOOL NOTEBOOKS (Classroom & Homework)
  // =========================================================================
  {
    id: 'ruled',
    name: 'Classic Blue Ruled School Notebook',
    category: 'school',
    badge: 'Standard School',
    tags: ['Ruled', 'Margin Line', 'School'],
    description: 'Traditional school notebook with light blue ruling and red vertical margin rule.',
    bgColor: '#fafaf9',
    lineColor: '#93c5fd',
    marginColor: '#ef4444',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'college-ruled',
    name: 'US/UK College Ruled Notebook',
    category: 'school',
    badge: 'Popular College',
    tags: ['Ruled', 'Margin Line', 'School', 'Study'],
    description: 'Crisp 7.1mm dense lines with soft gray-blue rules and standard red margin.',
    bgColor: '#ffffff',
    lineColor: '#cbd5e1',
    marginColor: '#ef4444',
    recommendedLineHeight: 26,
    recommendedTopMargin: 56,
  },
  {
    id: 'wide-ruled',
    name: 'Wide Ruled School Notebook',
    category: 'school',
    badge: 'Wide Spaced',
    tags: ['Ruled', 'Wide', 'Margin Line', 'School'],
    description: 'Generous 8.7mm line spacing for larger cursive or print handwriting with pink margin.',
    bgColor: '#ffffff',
    lineColor: '#93c5fd',
    marginColor: '#f43f5e',
    recommendedLineHeight: 32,
    recommendedTopMargin: 60,
  },
  {
    id: 'composition-book',
    name: 'Classic Marble Composition Book',
    category: 'school',
    badge: 'Classroom Classic',
    tags: ['Ruled', 'Margin Line', 'School'],
    description: 'Signature dual top header line and classic classroom notebook blue ruling.',
    bgColor: '#fdfdfc',
    lineColor: '#93c5fd',
    marginColor: '#ef4444',
    recommendedLineHeight: 28,
    recommendedTopMargin: 64,
  },
  {
    id: 'spiral-notebook',
    name: 'Spiral Bound Wire Notebook',
    category: 'school',
    badge: 'Spiral Rings',
    tags: ['Ruled', 'Spiral & Punched', 'Margin Line', 'School'],
    description: 'Authentic metallic spiral rings on left margin with micro-perforated tear guide line.',
    bgColor: '#fafaf9',
    lineColor: '#93c5fd',
    marginColor: '#ef4444',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'perforated-binder',
    name: '3-Hole Punched Binder Paper',
    category: 'school',
    badge: 'Loose-Leaf',
    tags: ['Ruled', 'Spiral & Punched', 'Margin Line', 'School'],
    description: 'Standard 3-hole punched notebook loose-leaf sheet with realistic hole cutouts and red margin.',
    bgColor: '#ffffff',
    lineColor: '#93c5fd',
    marginColor: '#ef4444',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'french-seyes',
    name: 'French Ruled (Grands Carreaux Séyès)',
    category: 'school',
    badge: 'French Séyès',
    tags: ['Ruled', 'Grid', 'Wide', 'Margin Line', 'School'],
    description: 'Authentic 8mm purple major rules with 2mm fine auxiliary lines for cursive calligraphy.',
    bgColor: '#fcfcfc',
    lineColor: '#818cf8',
    marginColor: '#ef4444',
    recommendedLineHeight: 32,
    recommendedTopMargin: 64,
  },
  {
    id: 'yellow-legal',
    name: 'Canary Yellow Legal Pad',
    category: 'school',
    badge: 'Legal Pad',
    tags: ['Ruled', 'Margin Line', 'Study'],
    description: 'Canary yellow tinted writing tablet with double vertical red left margin line.',
    bgColor: '#fef9c3',
    lineColor: '#93c5fd',
    marginColor: '#ef4444',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'cornell-notes',
    name: 'Cornell System Study Notes',
    category: 'school',
    badge: 'Cornell System',
    tags: ['Ruled', 'Cornell', 'Margin Line', 'Study'],
    description: 'Cue column on the left (25% width), main note area, and summary review footer box.',
    bgColor: '#ffffff',
    lineColor: '#cbd5e1',
    marginColor: '#6366f1',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },

  // =========================================================================
  // CATEGORY 2: AESTHETIC & STUDY JOURNAL PAGES
  // =========================================================================
  {
    id: 'aesthetic-cream',
    name: 'Aesthetic Warm Cream Journal',
    category: 'aesthetic',
    badge: 'Studygram Vibe',
    tags: ['Ruled', 'Pastel', 'Vintage', 'Study'],
    description: 'Soft warm ivory sheet with delicate muted taupe lines. Highly aesthetic study notes.',
    bgColor: '#faf6ee',
    lineColor: '#d6cfc4',
    marginColor: '#b45309',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'aesthetic-blush',
    name: 'Pastel Blush Rose Journal',
    category: 'aesthetic',
    badge: 'Pastel Rose',
    tags: ['Ruled', 'Pastel', 'Study'],
    description: 'Delicate pastel pink parchment with gentle rose-tinted ruled lines.',
    bgColor: '#fff1f2',
    lineColor: '#fecdd3',
    marginColor: '#f43f5e',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'aesthetic-sage',
    name: 'Matcha Sage Green Notes',
    category: 'aesthetic',
    badge: 'Matcha Sage',
    tags: ['Ruled', 'Pastel', 'Study'],
    description: 'Calm earthy sage-green sheet with soft botanical olive ruling.',
    bgColor: '#f0fdf4',
    lineColor: '#bbf7d0',
    marginColor: '#16a34a',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'aesthetic-lavender',
    name: 'Pastel Lavender Lilac Journal',
    category: 'aesthetic',
    badge: 'Lilac Vibe',
    tags: ['Ruled', 'Pastel', 'Study'],
    description: 'Gentle pastel lavender sheet with dreamy violet ruled lines.',
    bgColor: '#faf5ff',
    lineColor: '#e9d5ff',
    marginColor: '#9333ea',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'dot-grid',
    name: 'Modern Bullet Journal (Dot Grid)',
    category: 'aesthetic',
    badge: 'Dot Matrix 5mm',
    tags: ['Dot Matrix', 'Study'],
    description: 'Minimalist 5mm slate dot grid for neat aesthetic student bullet journaling.',
    bgColor: '#fafaf7',
    lineColor: '#94a3b8',
    marginColor: '#6366f1',
    recommendedLineHeight: 26,
    recommendedTopMargin: 50,
  },
  {
    id: 'korean-grid',
    name: 'Korean Aesthetic Study Grid',
    category: 'aesthetic',
    badge: 'K-Study Grid',
    tags: ['Grid', 'Pastel', 'Study'],
    description: 'Soft pastel square grid notebook popular in Korean and Japanese study planners.',
    bgColor: '#fcfbf7',
    lineColor: '#e2e8f0',
    marginColor: '#f43f5e',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },

  // =========================================================================
  // CATEGORY 3: REALISTIC & TEXTURED BOOK PAGES
  // =========================================================================
  {
    id: 'crinkled-paper',
    name: 'Crinkled / Scanned Physical Paper',
    category: 'realistic',
    badge: 'Realistic Scanned',
    tags: ['Ruled', 'Margin Line', 'Vintage', 'School'],
    description: 'Real wrinkled paper light folds, organic lighting gradients, completely undetectable.',
    bgColor: '#f8f7f4',
    lineColor: '#93c5fd',
    marginColor: '#ef4444',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'vintage',
    name: 'Vintage Aged Book Paper',
    category: 'realistic',
    badge: 'Aged Book',
    tags: ['Ruled', 'Vintage'],
    description: 'Warm sepia-tinted aged book paper with natural edge foxing and sepia ruling.',
    bgColor: '#fbf4dc',
    lineColor: '#cfb78f',
    marginColor: '#b45309',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'parchment',
    name: 'Antique Vellum Parchment',
    category: 'realistic',
    badge: 'Parchment',
    tags: ['Ruled', 'Vintage'],
    description: 'Organic vellum parchment with subtle fiber variations and rich antique ruling.',
    bgColor: '#f6eed9',
    lineColor: '#be9f77',
    marginColor: '#92400e',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'kraft-recycled',
    name: 'Recycled Kraft Eco Notebook',
    category: 'realistic',
    badge: 'Kraft Eco',
    tags: ['Ruled', 'Vintage'],
    description: 'Natural brown cardboard pulp paper with organic specks and earth-tone ruling.',
    bgColor: '#ebdccb',
    lineColor: '#9c846d',
    marginColor: '#78350f',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'leather-diary',
    name: 'Hardcover Diary Page',
    category: 'realistic',
    badge: 'Hardcover Diary',
    tags: ['Ruled', 'Vintage'],
    description: 'Subtle gilded edge lighting, rich antique ivory tone, and fine fountain pen ruling.',
    bgColor: '#f5efe0',
    lineColor: '#b0a18f',
    marginColor: '#b45309',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },

  // =========================================================================
  // CATEGORY 4: MATH, SCIENCE & DARK MODES
  // =========================================================================
  {
    id: 'grid',
    name: 'Engineering Quad Graph (5mm x 5mm)',
    category: 'math',
    badge: 'Math/Physics',
    tags: ['Grid', 'Study'],
    description: 'High-precision 5mm x 5mm quad grid for math formulas, science labs, and engineering diagrams.',
    bgColor: '#ffffff',
    lineColor: '#e2e8f0',
    marginColor: '#6366f1',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'dark-aesthetic',
    name: 'Dark Obsidian Blackboard',
    category: 'math',
    badge: 'Dark Mode',
    tags: ['Ruled', 'Dark', 'Study'],
    description: 'Deep obsidian matte chalkboard with faint light ruled lines for white or pastel ink.',
    bgColor: '#18181f',
    lineColor: '#2e2e38',
    marginColor: '#6366f1',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
  {
    id: 'plain',
    name: 'Plain White A4 Bond Paper',
    category: 'math',
    badge: 'Clean Plain',
    tags: ['Plain', 'Study'],
    description: 'Clean unruled 80gsm copier sheet for freehand essays and assignments without guidelines.',
    bgColor: '#ffffff',
    lineColor: 'transparent',
    marginColor: 'transparent',
    recommendedLineHeight: 28,
    recommendedTopMargin: 56,
  },
];

export const PAPER_DEFINITIONS_MAP: Record<PaperType, PaperDefinition> = PAPER_DEFINITIONS.reduce(
  (acc, def) => {
    acc[def.id] = def;
    return acc;
  },
  {} as Record<PaperType, PaperDefinition>
);

/**
 * Returns CSS background styles for the React paper preview component.
 */
export function getPaperBackgroundStyle(
  paperType: PaperType,
  lineHeight: number,
  topMargin: number,
  paperTexture?: PaperTexture
): CSSProperties {
  const def = PAPER_DEFINITIONS_MAP[paperType] || PAPER_DEFINITIONS[0];
  const texture = normalizePaperTexture(paperTexture);
  const effectiveLineColor =
    paperType === 'dark-aesthetic'
      ? def.lineColor
      : texture === 'kraft-paper'
      ? 'rgba(92, 62, 34, 0.34)'
      : texture === 'vintage-parchment'
      ? 'rgba(138, 102, 58, 0.34)'
      : def.lineColor;

  const baseBg = (fallback: string) => resolvePaperBaseColor(paperType, fallback, texture);
  const ruledLine = (fallback: string) =>
    texture === 'clean-white' ? fallback : effectiveLineColor;

  switch (paperType) {
    case 'ruled':
    case 'spiral-notebook':
    case 'perforated-binder':
      return {
        backgroundColor: baseBg(def.bgColor),
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(255,255,255,0.22) 0%, rgba(0,0,0,0.015) 100%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'college-ruled':
      return {
        backgroundColor: baseBg('#ffffff'),
        backgroundImage: `
          linear-gradient(to right, rgba(0,0,0,0.01) 1px, transparent 1px),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#cbd5e1')} ${lineHeight - 1}px, ${ruledLine('#cbd5e1')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'wide-ruled':
      return {
        backgroundColor: baseBg('#ffffff'),
        backgroundImage: `
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight}px)
        `,
        backgroundPosition: `0px ${topMargin}px`,
      };

    case 'composition-book':
      return {
        backgroundColor: baseBg('#fdfdfc'),
        backgroundImage: `
          radial-gradient(circle at 50% 10%, rgba(0,0,0,0.02) 0%, transparent 60%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'french-seyes': {
      // Seyes has 2mm auxiliary lines between 8mm main lines
      const subLineH = Math.round(lineHeight / 4);
      const subColor =
        texture === 'kraft-paper'
          ? 'rgba(92, 62, 34, 0.16)'
          : texture === 'vintage-parchment'
          ? 'rgba(138, 102, 58, 0.18)'
          : '#e0e7ff';
      const majorColor = ruledLine('#818cf8');
      return {
        backgroundColor: baseBg('#fcfcfc'),
        backgroundImage: `
          linear-gradient(to right, ${subColor} 1px, transparent 1px),
          repeating-linear-gradient(transparent 0px, transparent ${subLineH - 1}px, ${subColor} ${subLineH - 1}px, ${subColor} ${subLineH}px),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${majorColor} ${lineHeight - 1}px, ${majorColor} ${lineHeight}px)
        `,
        backgroundSize: `8mm 100%, 100% ${lineHeight}px, 100% ${lineHeight}px`,
        backgroundPosition: `0 0, 0px ${topMargin}px, 0px ${topMargin}px`,
      };
    }

    case 'cornell-notes':
      return {
        backgroundColor: baseBg('#ffffff'),
        backgroundImage: `
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#cbd5e1')} ${lineHeight - 1}px, ${ruledLine('#cbd5e1')} ${lineHeight}px)
        `,
        backgroundPosition: `0px ${topMargin}px`,
      };

    case 'yellow-legal':
      return {
        backgroundColor: baseBg('#fef9c3'),
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(255,255,255,0.28) 0%, rgba(202, 138, 4, 0.05) 100%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'grid': {
      const gridColor = ruledLine('#e2e8f0');
      return {
        backgroundColor: baseBg('#ffffff'),
        backgroundImage: `
          linear-gradient(to right, ${gridColor} 1px, transparent 1px),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${gridColor} ${lineHeight - 1}px, ${gridColor} ${lineHeight}px)
        `,
        backgroundSize: `20px 20px, 100% ${lineHeight}px`,
        backgroundPosition: `0px 0px, 0px ${topMargin}px`,
      };
    }

    case 'korean-grid': {
      const kGridColor = ruledLine('#e5e7eb');
      return {
        backgroundColor: baseBg('#fcfbf7'),
        backgroundImage: `
          linear-gradient(to right, ${kGridColor} 1px, transparent 1px),
          linear-gradient(to bottom, ${kGridColor} 1px, transparent 1px)
        `,
        backgroundSize: '24px 24px',
        backgroundPosition: `0px ${topMargin % 24}px`,
      };
    }

    case 'dot-grid':
      return {
        backgroundColor: baseBg('#fafaf7'),
        backgroundImage: `radial-gradient(${ruledLine('#94a3b8')} 1.2px, transparent 1.2px)`,
        backgroundSize: '20px 20px',
        backgroundPosition: `0px ${topMargin % 20}px`,
      };

    case 'aesthetic-cream':
      return {
        backgroundColor: baseBg('#faf6ee'),
        backgroundImage: `
          radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.28) 0%, rgba(180, 150, 100, 0.04) 100%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#d6cfc4')} ${lineHeight - 1}px, ${ruledLine('#d6cfc4')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'aesthetic-blush':
      return {
        backgroundColor: baseBg('#fff1f2'),
        backgroundImage: `
          radial-gradient(circle at 80% 20%, rgba(255,255,255,0.45) 0%, transparent 60%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#fecdd3')} ${lineHeight - 1}px, ${ruledLine('#fecdd3')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'aesthetic-sage':
      return {
        backgroundColor: baseBg('#f0fdf4'),
        backgroundImage: `
          radial-gradient(circle at 20% 80%, rgba(255,255,255,0.35) 0%, transparent 50%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#bbf7d0')} ${lineHeight - 1}px, ${ruledLine('#bbf7d0')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'aesthetic-lavender':
      return {
        backgroundColor: baseBg('#faf5ff'),
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(255,255,255,0.35) 0%, transparent 60%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#e9d5ff')} ${lineHeight - 1}px, ${ruledLine('#e9d5ff')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'crinkled-paper':
      return {
        backgroundColor: baseBg('#f8f7f4'),
        backgroundImage: `
          linear-gradient(135deg, rgba(0,0,0,0.02) 0%, transparent 40%, rgba(255,255,255,0.32) 50%, transparent 60%, rgba(0,0,0,0.03) 100%),
          radial-gradient(circle at 40% 30%, rgba(255,255,255,0.3) 0%, transparent 50%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight - 1}px, ${ruledLine('#93c5fd')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0 0, 0px ${topMargin}px`,
      };

    case 'vintage':
      return {
        backgroundColor: baseBg('#fbf4dc'),
        backgroundImage: `
          radial-gradient(ellipse at center, rgba(255,255,255,0.16) 0%, rgba(138, 103, 58, 0.06) 100%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${texture === 'clean-white' ? '#cbd5e1' : ruledLine('#cfb78f')} ${lineHeight - 1}px, ${texture === 'clean-white' ? '#cbd5e1' : ruledLine('#cfb78f')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'parchment':
      return {
        backgroundColor: baseBg('#f6eed9'),
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(205, 175, 130, 0.12) 0%, transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(180, 140, 95, 0.1) 0%, transparent 50%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${texture === 'clean-white' ? '#cbd5e1' : ruledLine('#be9f77')} ${lineHeight - 1}px, ${texture === 'clean-white' ? '#cbd5e1' : ruledLine('#be9f77')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0 0, 0px ${topMargin}px`,
      };

    case 'leather-diary':
      return {
        backgroundColor: baseBg('#f5efe0'),
        backgroundImage: `
          radial-gradient(circle at 10% 20%, rgba(0,0,0,0.03) 0%, transparent 50%),
          radial-gradient(circle at 90% 80%, rgba(0,0,0,0.04) 0%, transparent 60%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${ruledLine('#b0a18f')} ${lineHeight - 1}px, ${ruledLine('#b0a18f')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0 0, 0px ${topMargin}px`,
      };

    case 'kraft-recycled':
      return {
        backgroundColor: baseBg('#ebdccb'),
        backgroundImage: `
          radial-gradient(circle at 30% 40%, rgba(120, 80, 40, 0.05) 0%, transparent 60%),
          radial-gradient(circle at 70% 60%, rgba(255,255,255,0.12) 0%, transparent 50%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, ${texture === 'clean-white' ? '#cbd5e1' : ruledLine('#9c846d')} ${lineHeight - 1}px, ${texture === 'clean-white' ? '#cbd5e1' : ruledLine('#9c846d')} ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0 0, 0px ${topMargin}px`,
      };

    case 'dark-aesthetic':
      return {
        backgroundColor: '#18181f',
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 100%),
          repeating-linear-gradient(transparent 0px, transparent ${lineHeight - 1}px, #2e2e38 ${lineHeight - 1}px, #2e2e38 ${lineHeight}px)
        `,
        backgroundPosition: `0 0, 0px ${topMargin}px`,
      };

    case 'plain':
    default:
      return {
        backgroundColor: baseBg('#ffffff'),
        backgroundImage:
          texture === 'clean-white'
            ? `radial-gradient(circle at 50% 50%, rgba(255,255,255,1) 0%, rgba(248, 250, 252, 0.8) 100%)`
            : undefined,
      };
  }
}
