/**
 * Birth Hub 360° — Constantes e Tipos de Tokens de Identidade Visual
 */
export const BH_COLORS = {
  neonBlue: '#00D4FF',
  neonPink: '#FF2D9B',
  neonGold: '#FFC107',
  neonBlack: '#0D0D0D',
  neonCard: '#14141A',
  neonWhite: '#F8F9FF',
  neonBorder: 'rgba(0, 212, 255, 0.22)',
  lightBg: '#F8FAFC',
  lightSurface: '#FFFFFF',
  lightSurfaceSubtle: '#F1F5F9',
  lightInk: '#0B132B',
  lightInkMuted: '#475569',
  semantics: {
    ok: '#22C55E',
    warn: '#FFC107',
    critical: '#EF4444',
    info: '#3B82F6',
    iris: '#8B7DFF',
  },
  coolors: {
    yellow: '#FFC107',
    orange: '#FF6B35',
    pink: '#FF2D9B',
    purple: '#8B7DFF',
    blue: '#00D4FF',
    green: '#4ADE80',
    violet: '#C4B5FD',
    teal: '#2DD4BF',
    slate: '#94A3B8',
  },
} as const;

export const BH_FONTS = {
  display: 'Sora',
  sans: 'Inter',
  mono: 'IBM Plex Mono',
} as const;

export const BH_RADII = {
  control: '12px',
  card: '16px',
  modal: '20px',
  pill: '9999px',
} as const;

export const BH_GRADIENTS = {
  brand: 'linear-gradient(135deg, #00D4FF 0%, #FF2D9B 50%, #FFC107 100%)',
  cta: 'linear-gradient(135deg, #FF2D9B 0%, #00D4FF 100%)',
  vancouver: 'linear-gradient(135deg, #0EA5E9 0%, #3B82F6 50%, #8B5CF6 100%)',
  orbit: 'conic-gradient(from 0deg, #FFC107, #FF2D9B, #00D4FF, #FFC107)',
} as const;
