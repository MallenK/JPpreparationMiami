import type { ReactNode } from 'react';

type BadgeTone = 'pink' | 'cyan' | 'solid' | 'danger';

interface BadgeProps {
  tone?: BadgeTone;
  pulse?: boolean;
  children: ReactNode;
}

const TONE_STYLES: Record<BadgeTone, React.CSSProperties> = {
  pink: {
    background: 'rgba(255,46,147,0.1)',
    border: '1px solid rgba(255,46,147,0.2)',
    color: 'var(--brand-primary)',
  },
  cyan: {
    background: 'rgba(30,214,232,0.1)',
    border: '1px solid rgba(30,214,232,0.2)',
    color: 'var(--brand-secondary)',
  },
  solid: {
    background: 'var(--brand-primary)',
    border: 'none',
    color: 'var(--white-1)',
  },
  danger: {
    background: 'var(--state-danger)',
    border: 'none',
    color: 'var(--white-1)',
  },
};

/** Small uppercase pill label — eyebrow, "popular" flag, or live/pulse tag. */
export function Badge({ tone = 'pink', pulse = false, children }: BadgeProps) {
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius-full)',
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--weight-black)',
    fontSize: 'var(--text-xs)',
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-mega)',
    ...TONE_STYLES[tone],
  };

  const dotStyle: React.CSSProperties = {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: tone === 'cyan' ? 'var(--brand-secondary)' : 'currentColor',
  };

  return (
    <span style={style}>
      {pulse && <span style={dotStyle} />}
      {children}
    </span>
  );
}
