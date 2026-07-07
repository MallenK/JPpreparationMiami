import type { ComponentPropsWithoutRef } from 'react';

type GlassCardAccent = 'none' | 'pink' | 'cyan';

interface GlassCardProps extends ComponentPropsWithoutRef<'div'> {
  accent?: GlassCardAccent;
  hoverable?: boolean;
}

/** Frosted, translucent card used everywhere on the site — brightens + glows pink on hover. */
export function GlassCard({
  accent = 'none',
  hoverable = true,
  className,
  children,
  ...rest
}: GlassCardProps) {
  const classes = [
    'glass-card',
    accent !== 'none' && `accent-${accent}`,
    hoverable && 'hoverable',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
