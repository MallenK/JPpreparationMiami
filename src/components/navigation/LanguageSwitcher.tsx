import { useLanguage } from '../../i18n/LanguageContext';
import type { Lang } from '../../i18n/LanguageContext';

const OPTIONS: { code: Lang; flag: string; label: string }[] = [
  { code: 'es', flag: '🇪🇸', label: 'ES' },
  { code: 'en', flag: '🇺🇸', label: 'EN' },
];

interface LanguageSwitcherProps {
  variant?: 'compact' | 'large';
}

/** ES/EN toggle with flags + text, used in the desktop nav and the mobile menu. */
export function LanguageSwitcher({ variant = 'compact' }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();
  const large = variant === 'large';

  return (
    <div
      role="group"
      aria-label="Language / Idioma"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.25rem',
        border: `1px solid ${large ? 'var(--border-strong)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-full)',
        padding: '0.25rem',
      }}
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: large ? '0.6rem 1rem' : '0.35rem 0.7rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: active ? 'var(--brand-primary)' : 'transparent',
              color: active ? '#fff' : 'var(--text-secondary)',
              fontSize: large ? 'var(--text-sm)' : '11px',
              fontWeight: 'var(--weight-bold)',
              textTransform: 'uppercase',
              letterSpacing: 'var(--tracking-wide)',
              cursor: 'pointer',
              transition: 'all var(--duration-fast) var(--ease-standard)',
            }}
          >
            <span aria-hidden="true" style={{ fontSize: large ? '1.1rem' : '0.95rem', lineHeight: 1 }}>
              {opt.flag}
            </span>
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
