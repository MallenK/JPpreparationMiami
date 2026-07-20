import { useLanguage } from '../../i18n/LanguageContext';
import type { Lang } from '../../i18n/LanguageContext';
import { FlagES, FlagUS } from './flags';

const OPTIONS: { code: Lang; Flag: typeof FlagES; label: string }[] = [
  { code: 'es', Flag: FlagES, label: 'ES' },
  { code: 'en', Flag: FlagUS, label: 'EN' },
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
            <opt.Flag size={large ? 22 : 17} />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
