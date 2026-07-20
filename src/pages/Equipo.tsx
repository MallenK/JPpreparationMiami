import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/core/Badge';
import { Button } from '../components/core/Button';
import { GlassCard } from '../components/core/GlassCard';
import { Modal } from '../components/core/Modal';
import { PersonPhotoSlider } from '../components/sections/PersonPhotoSlider';
import { useLanguage } from '../i18n/LanguageContext';
import { renderRich } from '../i18n/richText';
import joelPhoto1 from '../assets/photography/training-06-hero.jpg';
import joelPhoto2 from '../assets/photography/training-01.jpg';

// Equipo.tsx — Team page. Names and roles (Joel Paredes, Rubén Romera, Albert
// Cazorla) were supplied by the client. Rubén and Albert's bios are the real
// copy provided 2026-07-19; Joel's bio is still placeholder/invented pending
// real material — see PROJECT_CONTEXT.md §6. Each founder's card opens a
// full-bio modal that includes a small photo slider for that person.
//
// Rubén and Albert's real photos live in `public/team/` (ruben1-3.jpeg,
// albert1-2.jpeg — uploaded by the client 2026-07-20). Joel has no real
// photo yet, so his slider reuses two generic training stock photos as a
// placeholder until the client provides real ones.
//
// Below the 3 founders, a separate "specialized team" section holds
// collaborators outside the founding trio — Marina Rodríguez Acedo (sports
// psychology) and Jaume Escala Arnau (mental coaching), added 2026-07-21.
// No photos supplied yet for either, so their modal just skips the photo
// slider (PersonPhotoSlider renders nothing for an empty photos array).

const TONES: ('pink' | 'cyan')[] = ['pink', 'cyan', 'pink'];
const INITIALS = ['JP', 'R', 'A'];
const FOUNDER_PHOTOS: string[][] = [
  [joelPhoto1, joelPhoto2],
  [`${import.meta.env.BASE_URL}team/ruben1.jpeg`, `${import.meta.env.BASE_URL}team/ruben2.jpeg`, `${import.meta.env.BASE_URL}team/ruben3.jpeg`],
  [`${import.meta.env.BASE_URL}team/albert1.jpeg`, `${import.meta.env.BASE_URL}team/albert2.jpeg`],
];

const COLLAB_TONES: ('pink' | 'cyan')[] = ['cyan', 'pink'];
const COLLAB_INITIALS = ['MR', 'JE'];
const COLLAB_PHOTOS: string[][] = [[], []];

function FounderAvatar({ initials, tone, size = 88 }: { initials: string; tone: 'pink' | 'cyan'; size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: tone === 'cyan' ? 'rgba(30,214,232,0.15)' : 'rgba(255,46,147,0.15)',
        border: `2px solid ${tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: size > 64 ? 'var(--text-2xl)' : 'var(--text-lg)',
        color: tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)',
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

export function Equipo() {
  const navigate = useNavigate();
  const { dict } = useLanguage();
  const t = dict.equipo;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex !== null ? t.founders[openIndex] : null;
  const activeTone = openIndex !== null ? TONES[openIndex] : 'pink';

  const [openCollab, setOpenCollab] = useState<number | null>(null);
  const activeCollab = openCollab !== null ? t.collaborators[openCollab] : null;
  const activeCollabTone = openCollab !== null ? COLLAB_TONES[openCollab] : 'cyan';

  return (
    <main>
      <section className="jpm-section" style={{ padding: '11rem 3rem 5rem', background: 'var(--black-1)', textAlign: 'center' }}>
        <Badge tone="pink">{t.hero.badge}</Badge>
        <h1 style={{ fontFamily: 'var(--font-accent)', fontSize: 'clamp(2.75rem, 7vw, 5.5rem)', textTransform: 'uppercase', color: '#fff', margin: '1.5rem 0', lineHeight: 0.92 }}>
          {t.hero.titlePre} <span style={{ color: 'var(--brand-primary)' }}>{t.hero.titleAccent}</span> {t.hero.titlePost}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', maxWidth: 640, margin: '0 auto' }}>{t.hero.desc}</p>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 6rem', background: 'var(--black-1)' }}>
        <div className="jpm-founders-grid" style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <GlassCard accent="pink" style={{ padding: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', letterSpacing: 'var(--tracking-widest)', fontSize: 'var(--text-sm)' }}>ESPAÑA</span>
              <ArrowRight size={18} color="var(--brand-primary)" />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--brand-primary)', letterSpacing: 'var(--tracking-widest)', fontSize: 'var(--text-sm)' }}>MIAMI</span>
            </div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: '#fff', lineHeight: 1.3, fontStyle: 'italic', margin: 0 }}>{t.intro.quote}</p>
          </GlassCard>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', margin: '0 0 1.5rem' }}>
              {t.intro.title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7, marginBottom: '1.25rem' }}>{t.intro.p1}</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>{t.intro.p2}</p>
          </div>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 7rem', background: 'var(--black-2)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', marginBottom: '0.75rem' }}>
            {renderRich(t.foundersHeading.title)}
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--text-base)', maxWidth: 560, margin: '0 auto 3rem' }}>{t.foundersHeading.subtitle}</p>
          <div className="jpm-equipo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {t.founders.map((f, i) => (
              <GlassCard key={f.name} style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column' }}>
                <FounderAvatar initials={INITIALS[i]} tone={TONES[i]} />
                <h3 style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', textTransform: 'uppercase', margin: '1.5rem 0 0.35rem' }}>{f.name}</h3>
                <p
                  style={{
                    color: TONES[i] === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)',
                    fontSize: 'var(--text-xs)',
                    textTransform: 'uppercase',
                    letterSpacing: 'var(--tracking-wide)',
                    fontWeight: 700,
                    marginBottom: '1rem',
                  }}
                >
                  {f.role}
                </p>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>{f.shortDesc}</p>
                <Button variant="outline" size="sm" onClick={() => setOpenIndex(i)}>
                  {t.foundersHeading.cardCta}
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '6rem 3rem', background: 'var(--black-1)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', marginBottom: '0.75rem' }}>
            {renderRich(t.collaboratorsHeading.title)}
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--text-base)', maxWidth: 560, margin: '0 auto 3rem' }}>{t.collaboratorsHeading.subtitle}</p>
          <div className="jpm-equipo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            {t.collaborators.map((c, i) => (
              <GlassCard key={c.name} style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column' }}>
                <FounderAvatar initials={COLLAB_INITIALS[i]} tone={COLLAB_TONES[i]} />
                <h3 style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', textTransform: 'uppercase', margin: '1.5rem 0 0.35rem' }}>{c.name}</h3>
                <p
                  style={{
                    color: COLLAB_TONES[i] === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)',
                    fontSize: 'var(--text-xs)',
                    textTransform: 'uppercase',
                    letterSpacing: 'var(--tracking-wide)',
                    fontWeight: 700,
                    marginBottom: '1rem',
                  }}
                >
                  {c.role}
                </p>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>{c.shortDesc}</p>
                <Button variant="outline" size="sm" onClick={() => setOpenCollab(i)}>
                  {t.collaboratorsHeading.cardCta}
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '6rem 3rem', textAlign: 'center', background: 'var(--black-2)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', marginBottom: '1.5rem' }}>
          {t.join.title}
        </h2>
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-base)', maxWidth: 480, margin: '0 auto 2rem' }}>{t.join.desc}</p>
        <Button variant="primary" onClick={() => navigate('/contacto')}>
          {t.join.button}
        </Button>
      </section>

      <Modal open={openIndex !== null} onClose={() => setOpenIndex(null)} maxWidth={640}>
        {active && (
          <div>
            <PersonPhotoSlider photos={FOUNDER_PHOTOS[openIndex ?? 0]} alt={active.name} tone={activeTone} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
              <FounderAvatar initials={INITIALS[openIndex ?? 0]} tone={activeTone} size={56} />
              <div>
                <h3 style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', textTransform: 'uppercase', margin: 0 }}>{active.name}</h3>
                <p style={{ color: activeTone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)', fontSize: 'var(--text-sm)', fontWeight: 700, margin: '0.25rem 0 0' }}>{active.role}</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {active.bio.map((p, i) => (
                <p key={i} style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', lineHeight: 1.7, margin: 0, fontStyle: p.startsWith('"') ? 'italic' : 'normal' }}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        )}
      </Modal>

      <Modal open={openCollab !== null} onClose={() => setOpenCollab(null)} maxWidth={640}>
        {activeCollab && (
          <div>
            <PersonPhotoSlider photos={COLLAB_PHOTOS[openCollab ?? 0]} alt={activeCollab.name} tone={activeCollabTone} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
              <FounderAvatar initials={COLLAB_INITIALS[openCollab ?? 0]} tone={activeCollabTone} size={56} />
              <div>
                <h3 style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', textTransform: 'uppercase', margin: 0 }}>{activeCollab.name}</h3>
                <p style={{ color: activeCollabTone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)', fontSize: 'var(--text-sm)', fontWeight: 700, margin: '0.25rem 0 0' }}>{activeCollab.role}</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {activeCollab.bio.map((p, i) => (
                <p key={i} style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)', lineHeight: 1.7, margin: 0, fontStyle: p.startsWith('"') ? 'italic' : 'normal' }}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
