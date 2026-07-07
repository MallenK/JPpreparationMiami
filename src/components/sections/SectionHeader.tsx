interface SectionHeaderProps {
  subtitle: string;
  /** Accepts inline HTML so a fragment can be wrapped for accent color. */
  title: string;
  centered?: boolean;
  accent?: 'pink' | 'cyan';
}

/** Eyebrow badge + big uppercase headline, used to open nearly every marketing section. */
export function SectionHeader({ subtitle, title, centered = false, accent = 'pink' }: SectionHeaderProps) {
  return (
    <div style={{ textAlign: centered ? 'center' : 'left', marginBottom: '3rem' }}>
      <span
        style={{
          display: 'inline-block',
          fontFamily: 'var(--font-sans)',
          fontWeight: 'var(--weight-black)',
          letterSpacing: 'var(--tracking-mega)',
          textTransform: 'uppercase',
          fontSize: 'var(--text-xs)',
          color: accent === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)',
          background: accent === 'cyan' ? 'rgba(30,214,232,0.1)' : 'rgba(255,46,147,0.1)',
          border: `1px solid ${accent === 'cyan' ? 'rgba(30,214,232,0.2)' : 'rgba(255,46,147,0.2)'}`,
          borderRadius: 'var(--radius-full)',
          padding: '0.5rem 1rem',
        }}
      >
        {subtitle}
      </span>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 'var(--weight-black)',
          textTransform: 'uppercase',
          letterSpacing: 'var(--tracking-tight)',
          fontSize: 'var(--text-5xl)',
          lineHeight: 'var(--text-5xl-lh)',
          marginTop: '1.25rem',
          color: 'var(--text-primary)',
        }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
    </div>
  );
}
