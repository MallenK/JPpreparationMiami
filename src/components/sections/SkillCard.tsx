import type { LucideIcon } from 'lucide-react';
import { GlassCard } from '../core/GlassCard';

interface SkillCardProps {
  icon?: LucideIcon;
  title: string;
  description: string;
}

/** Icon + title + description tile used in the methodology grid. */
export function SkillCard({ icon: Icon, title, description }: SkillCardProps) {
  return (
    <GlassCard accent="none" style={{ padding: '2rem' }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 'var(--radius-md)',
          background: 'rgba(255,46,147,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.5rem',
        }}
      >
        {Icon && <Icon size={26} color="var(--brand-primary)" />}
      </div>
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-xl)',
          fontWeight: 'var(--weight-bold)',
          marginBottom: '1rem',
          textTransform: 'uppercase',
        }}
      >
        {title}
      </h3>
      <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>{description}</p>
    </GlassCard>
  );
}
