/**
 * Minimal inline icon set for internal chrome (menu/close/socials/pin) —
 * zero-dependency outline glyphs used by Header/Footer.
 */
interface IconProps {
  size?: number;
  color?: string;
}

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function IconMenu({ size = 24, color }: IconProps) {
  return (
    <svg {...base} width={size} height={size} color={color}>
      <line x1={4} y1={6} x2={20} y2={6} />
      <line x1={4} y1={12} x2={20} y2={12} />
      <line x1={4} y1={18} x2={20} y2={18} />
    </svg>
  );
}

export function IconClose({ size = 24, color }: IconProps) {
  return (
    <svg {...base} width={size} height={size} color={color}>
      <line x1={18} y1={6} x2={6} y2={18} />
      <line x1={6} y1={6} x2={18} y2={18} />
    </svg>
  );
}

export function IconInstagram({ size = 24, color }: IconProps) {
  return (
    <svg {...base} width={size} height={size} color={color}>
      <rect x={3} y={3} width={18} height={18} rx={5} />
      <circle cx={12} cy={12} r={4} />
      <circle cx={17.2} cy={6.8} r={0.6} fill="currentColor" />
    </svg>
  );
}

export function IconPhone({ size = 24, color }: IconProps) {
  return (
    <svg {...base} width={size} height={size} color={color}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.79.65 2.65a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.43-1.43a2 2 0 0 1 2.11-.45c.86.31 1.75.53 2.65.65A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function IconPin({ size = 24, color }: IconProps) {
  return (
    <svg {...base} width={size} height={size} color={color}>
      <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" />
      <circle cx={12} cy={10} r={3} />
    </svg>
  );
}

export function IconChevronRight({ size = 24, color }: IconProps) {
  return (
    <svg {...base} width={size} height={size} color={color}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function IconMusicNote({ size = 24, color }: IconProps) {
  return (
    <svg {...base} width={size} height={size} color={color}>
      <path d="M9 18V5l12-2v13" />
      <circle cx={6} cy={18} r={3} />
      <circle cx={18} cy={16} r={3} />
    </svg>
  );
}
