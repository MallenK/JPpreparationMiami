import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../core/Button';
import { IconClose, IconMenu } from './icons';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface NavLink {
  name: string;
  path: string;
}

interface HeaderProps {
  logo: string;
  brandName?: string;
  tagline?: string;
  links: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * Fixed top nav. Transparent over the hero, gains a blurred black bar once
 * scrolled. Active link gets a pink underline.
 */
export function Header({
  logo,
  brandName = 'JCR ELITE',
  tagline = 'Soccer Training Miami',
  links,
  ctaLabel = 'Contacto',
  ctaHref = '/contacto',
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const headerStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 50,
    padding: '1rem 2rem',
    transition: 'all 0.5s var(--ease-standard)',
    background: scrolled ? 'rgba(5,5,6,0.9)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
  };

  const linkStyle = (active: boolean): React.CSSProperties => ({
    position: 'relative',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-widest)',
    color: active ? 'var(--brand-primary)' : 'var(--text-secondary)',
    textDecoration: 'none',
    paddingBottom: '4px',
    borderBottom: active ? '2px solid var(--brand-primary)' : '2px solid transparent',
  });

  return (
    <header style={headerStyle}>
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          {logo && (
            <img src={logo} alt={brandName} style={{ height: 40, width: 'auto', objectFit: 'contain' }} />
          )}
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 'var(--weight-black)',
                fontSize: 'var(--text-xl)',
                letterSpacing: 'var(--tracking-tight)',
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
              }}
            >
              {brandName}
            </span>
            <span
              style={{
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: 'var(--tracking-mega)',
                color: 'var(--brand-primary)',
                fontWeight: 'var(--weight-bold)',
              }}
            >
              {tagline}
            </span>
          </div>
        </Link>

        <nav className="jpm-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          {links.map((l) => (
            <Link key={l.path} to={l.path} style={linkStyle(location.pathname === l.path)}>
              {l.name}
            </Link>
          ))}
          <LanguageSwitcher />
          <Button as={Link} to={ctaHref} size="sm">
            {ctaLabel}
          </Button>
        </nav>

        <button
          className="jpm-mobile-toggle"
          onClick={() => setMobileOpen((v) => !v)}
          style={{
            display: 'none',
            width: 40,
            height: 40,
            borderRadius: 'var(--radius-full)',
            background: 'var(--bg-glass)',
            color: 'var(--text-primary)',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--black-1)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            padding: '2rem',
          }}
        >
          {links.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-4xl)',
                textTransform: 'uppercase',
                color: location.pathname === l.path ? 'var(--brand-primary)' : 'var(--text-primary)',
                textDecoration: 'none',
                padding: '0.75rem 0',
              }}
            >
              {l.name}
            </Link>
          ))}
          <div style={{ marginTop: '2rem' }}>
            <LanguageSwitcher variant="large" />
          </div>
        </div>
      )}
    </header>
  );
}
