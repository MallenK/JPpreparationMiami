import { useState } from 'react';
import { CheckCircle2, Clock, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/core/Badge';
import { Button } from '../components/core/Button';
import { GlassCard } from '../components/core/GlassCard';
import { Modal } from '../components/core/Modal';
import { SectionHeader } from '../components/sections/SectionHeader';
import { useLanguage } from '../i18n/LanguageContext';
import { renderRich } from '../i18n/richText';

// Programas.tsx — Services/pricing page. Three tiers of individual coaching
// (Básico / Pro / Élite) plus Duo and Grupal formats, per the pricing the
// client supplied — see PROJECT_CONTEXT.md §2. Every card opens a modal with
// the full breakdown instead of only the summary.

interface Pack {
  tag: string;
  title: string;
  subtitle: string;
  price: string;
  priceNote: string;
  summary: string;
  features: string[];
  cadence: string;
  popular?: boolean;
  modalExtra: string;
}

function PackCard({ pack, tone, onDetails }: { pack: Pack; tone: 'pink' | 'cyan'; onDetails: () => void }) {
  const { dict } = useLanguage();
  return (
    <GlassCard accent={pack.popular ? 'pink' : 'none'} style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      {pack.popular && (
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
          <Badge tone="solid">{dict.common.popular}</Badge>
        </div>
      )}
      <Badge tone={tone}>{pack.tag}</Badge>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', textTransform: 'uppercase', margin: '1.25rem 0 0.25rem' }}>{pack.title}</h3>
      <p style={{ color: tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', fontWeight: 700, marginBottom: '1.25rem' }}>
        {pack.subtitle}
      </p>
      <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: '1.5rem' }}>{pack.summary}</p>
      <ul style={{ listStyle: 'none', margin: '0 0 2rem', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
        {pack.features.map((f) => (
          <li key={f} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            <CheckCircle2 size={16} color={tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)'} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
        <div>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', color: 'var(--text-disabled)', marginBottom: '0.25rem' }}>
            {dict.programas.priceLabel}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: '#fff' }}>
            {pack.price}
            {pack.priceNote && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', fontWeight: 500, marginLeft: '0.4rem' }}>{pack.priceNote}</span>}
          </div>
        </div>
        <Button variant={pack.popular ? 'primary' : 'outline'} size="sm" onClick={onDetails}>
          {dict.common.verDetalles}
        </Button>
      </div>
    </GlassCard>
  );
}

function PackModal({ pack, tone, open, onClose }: { pack: Pack | null; tone: 'pink' | 'cyan'; open: boolean; onClose: () => void }) {
  const { dict } = useLanguage();
  const navigate = useNavigate();
  if (!pack) return null;
  return (
    <Modal open={open} onClose={onClose} maxWidth={620}>
      <Badge tone={tone}>{pack.tag}</Badge>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', textTransform: 'uppercase', color: '#fff', margin: '1.25rem 0 0.25rem' }}>{pack.title}</h3>
      <p style={{ color: tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)', fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: '1.5rem' }}>{pack.subtitle}</p>
      <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', lineHeight: 1.7, marginBottom: '1.75rem' }}>{pack.modalExtra}</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
        <Clock size={16} color={tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)'} />
        <span style={{ textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', fontWeight: 700, color: 'var(--text-disabled)', fontSize: '11px' }}>{dict.programas.modal.cadenceTitle}</span>
        <span>{pack.cadence}</span>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', fontWeight: 700, color: 'var(--text-disabled)', fontSize: '11px', marginBottom: '0.9rem' }}>
          {dict.programas.modal.includesTitle}
        </div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {pack.features.map((f) => (
            <li key={f} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
              <CheckCircle2 size={16} color={tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)'} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
        <div>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', color: 'var(--text-disabled)', marginBottom: '0.25rem' }}>
            {dict.programas.modal.priceTitle}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: '#fff' }}>
            {pack.price}
            {pack.priceNote && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', fontWeight: 500, marginLeft: '0.4rem' }}>{pack.priceNote}</span>}
          </div>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            onClose();
            navigate('/contacto');
          }}
        >
          {dict.programas.reservar}
        </Button>
      </div>
    </Modal>
  );
}

export function Programas() {
  const { dict } = useLanguage();
  const t = dict.programas;
  const [openPack, setOpenPack] = useState<{ pack: Pack; tone: 'pink' | 'cyan' } | null>(null);

  return (
    <main>
      <section className="jpm-section" style={{ padding: '11rem 3rem 5rem', textAlign: 'center', background: 'var(--black-1)' }}>
        <Badge tone="pink">{t.hero.badge}</Badge>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 7vw, var(--text-7xl))', textTransform: 'uppercase', letterSpacing: 'var(--tracking-tight)', color: '#fff', margin: '1.5rem 0' }}>
          {t.hero.titlePre} <span style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>{t.hero.titleAccent}</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', maxWidth: 640, margin: '0 auto' }}>{t.hero.desc}</p>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 5rem', background: 'var(--black-1)', maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader subtitle={t.individual.badge} accent="pink" title={renderRich(t.individual.title)} />
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-base)', maxWidth: 680, margin: '-2rem 0 2.5rem' }}>{t.individual.intro}</p>
        <div className="jpm-packs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {t.individual.packs.map((p) => (
            <PackCard key={p.title} pack={p} tone="pink" onDetails={() => setOpenPack({ pack: p, tone: 'pink' })} />
          ))}
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 3rem', background: 'var(--black-1)', maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader subtitle={t.duo.badge} accent="cyan" title={renderRich(t.duo.title)} />
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-base)', maxWidth: 680, margin: '-2rem 0 2.5rem' }}>{t.duo.intro}</p>
      </section>

      <section className="jpm-section" style={{ padding: '0 3rem 6rem', background: 'var(--black-1)', maxWidth: 1280, margin: '0 auto' }}>
        <div className="jpm-programs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
          <PackCard pack={t.duo.pack} tone="cyan" onDetails={() => setOpenPack({ pack: t.duo.pack, tone: 'cyan' })} />
          <PackCard pack={t.grupal.pack} tone="cyan" onDetails={() => setOpenPack({ pack: t.grupal.pack, tone: 'cyan' })} />
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '6rem 3rem', background: 'var(--black-2)', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', textTransform: 'uppercase', color: '#fff', marginBottom: '1.5rem' }}>
          {renderRich(t.faqHeading)}
        </h2>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {t.faq.map(({ q, a }) => (
            <GlassCard key={q} style={{ padding: '1.75rem' }}>
              <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <HelpCircle size={18} color="var(--brand-primary)" />
                {q}
              </h4>
              <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>{a}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <PackModal pack={openPack?.pack ?? null} tone={openPack?.tone ?? 'pink'} open={openPack !== null} onClose={() => setOpenPack(null)} />
    </main>
  );
}
