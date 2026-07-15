import { Link } from 'react-router-dom';
import type { NavLink } from './Header';
import { IconChevronRight, IconInstagram, IconMusicNote, IconPhone, IconPin } from './icons';
import { useLanguage } from '../../i18n/LanguageContext';

const JP_PREPARATION_URL = 'https://jppreparation.com';

interface FooterProps {
  logo: string;
  brandName?: string;
  links: NavLink[];
  address?: string;
  whatsapp?: string;
  instagram?: string;
  mapsUrl?: string;
}

const heading: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-lg)',
  textTransform: 'uppercase',
  letterSpacing: 'var(--tracking-widest)',
  marginBottom: '2rem',
  color: 'var(--text-primary)',
};

const listItem: React.CSSProperties = {
  color: 'var(--text-disabled)',
  textDecoration: 'none',
  fontSize: 'var(--text-sm)',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
};

const socialBtn: React.CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: 'var(--radius-md)',
  background: 'var(--bg-glass)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--text-primary)',
  textDecoration: 'none',
};

/** 4-column marketing footer: brand + socials, sitemap links, contact details, location CTA. */
export function Footer({
  logo,
  brandName = 'JCR ELITE',
  links,
  address = 'Miami, FL — ubicación por confirmar',
  whatsapp,
  instagram,
  mapsUrl,
}: FooterProps) {
  const { dict } = useLanguage();
  return (
    <footer style={{ background: 'var(--black-1)', borderTop: '1px solid var(--border-subtle)', padding: '5rem 2rem 2.5rem' }}>
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {logo && <img src={logo} style={{ height: 44 }} alt={brandName} />}
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-black)', textTransform: 'uppercase' }}>
              {brandName}
            </span>
          </div>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            {dict.footer.description}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {instagram && (
              <a href={instagram} style={socialBtn} target="_blank" rel="noreferrer">
                <IconInstagram size={18} />
              </a>
            )}
            <a href="#" style={socialBtn}>
              <IconMusicNote size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 style={heading}>{dict.footer.exploreHeading}</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {links.map((l) => (
              <Link key={l.path} to={l.path} style={listItem}>
                <IconChevronRight size={14} />
                {l.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 style={heading}>{dict.footer.contactHeading}</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ ...listItem, alignItems: 'flex-start' }}>
              <IconPin size={16} color="var(--brand-primary)" />
              {address}
            </div>
            {whatsapp && (
              <a href={`https://wa.me/${whatsapp}`} style={listItem}>
                <IconPhone size={16} color="var(--brand-primary)" />
                {whatsapp}
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 style={heading}>{dict.barcelona.heading}</h4>
          <p style={{ color: 'var(--text-disabled)', fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            {dict.barcelona.text}
          </p>
          <a
            href={JP_PREPARATION_URL}
            target="_blank"
            rel="noreferrer"
            style={{ ...listItem, color: 'var(--brand-secondary)', fontWeight: 'var(--weight-bold)' }}
          >
            <IconChevronRight size={14} />
            {dict.barcelona.linkLabel}
          </a>
        </div>

        <div>
          <h4 style={heading}>{dict.footer.locationHeading}</h4>
          <p style={{ color: 'var(--text-disabled)', fontSize: 'var(--text-sm)', marginBottom: '1.5rem' }}>
            {dict.footer.locationText.replace('{address}', address)}
          </p>
          {mapsUrl && (
            <a
              href={mapsUrl}
              style={{
                display: 'inline-block',
                border: '2px solid var(--white-4)',
                borderRadius: 'var(--radius-full)',
                padding: '0.75rem 1.5rem',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--weight-bold)',
              }}
            >
              {dict.footer.mapsCta}
            </a>
          )}
        </div>
      </div>

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          paddingTop: '2rem',
          borderTop: '1px solid var(--white-5)',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          color: 'var(--text-disabled)',
          fontSize: '10px',
          textTransform: 'uppercase',
          letterSpacing: 'var(--tracking-wide)',
          fontWeight: 'var(--weight-bold)',
        }}
      >
        <p>© 2026 {brandName}. {dict.footer.rights}</p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>
            {dict.footer.legalNotice}
          </a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>
            {dict.footer.privacy}
          </a>
        </div>
      </div>
    </footer>
  );
}
