import { Calendar, MapPin, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/core/Badge';
import { Button } from '../components/core/Button';
import { GlassCard } from '../components/core/GlassCard';
import { SectionHeader } from '../components/sections/SectionHeader';
import { useLanguage } from '../i18n/LanguageContext';
import { renderRich } from '../i18n/richText';
import introImg from '../assets/photography/training-02.jpg';

// Torneos.tsx — Tournaments & training stages that the parent academy, JP
// Preparation, runs in Spain. Event details (dates/venues) are placeholder
// content pending real data from the client — see PROJECT_CONTEXT.md §6.

export function Torneos() {
  const navigate = useNavigate();
  const { dict } = useLanguage();
  const t = dict.torneos;

  return (
    <main>
      <section className="jpm-section" style={{ padding: '11rem 3rem 5rem', textAlign: 'center', background: 'var(--black-1)' }}>
        <Badge tone="cyan">{t.hero.badge}</Badge>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.5rem, 7vw, var(--text-7xl))', textTransform: 'uppercase', letterSpacing: 'var(--tracking-tight)', color: '#fff', margin: '1.5rem 0' }}>
          {t.hero.titlePre} <span style={{ color: 'var(--brand-secondary)', fontStyle: 'italic' }}>{t.hero.titleAccent}</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', maxWidth: 680, margin: '0 auto' }}>{t.hero.desc}</p>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 6rem', background: 'var(--black-1)' }}>
        <div className="jpm-founders-grid" style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '3rem', alignItems: 'center' }}>
          <div style={{ borderRadius: 'var(--radius-2xl)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
            <img src={introImg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(0.3)' }} />
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', margin: '0 0 1.5rem' }}>
              {t.intro.title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7, marginBottom: '1.25rem' }}>{t.intro.p1}</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>{t.intro.p2}</p>
          </div>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 7rem', background: 'var(--black-2)', maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader subtitle={t.eventsHeading.badge} accent="cyan" title={renderRich(t.eventsHeading.title)} />
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', maxWidth: 640, margin: '-2rem 0 2.5rem' }}>{t.eventsHeading.note}</p>
        <div className="jpm-packs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.75rem' }}>
          {t.events.map((ev) => (
            <GlassCard key={ev.name} accent="cyan" style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column' }}>
              <Badge tone="cyan">{ev.tag}</Badge>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', textTransform: 'uppercase', color: '#fff', margin: '1.25rem 0 1rem', lineHeight: 1.15 }}>{ev.name}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
                  <MapPin size={15} color="var(--brand-secondary)" />
                  {ev.location}
                </div>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
                  <Calendar size={15} color="var(--brand-secondary)" />
                  {ev.dates}
                </div>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
                  <Users size={15} color="var(--brand-secondary)" />
                  {ev.category}
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, margin: 0 }}>{ev.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '7rem 3rem', textAlign: 'center', background: 'linear-gradient(120deg, var(--cyan-3), var(--pink-1))' }}>
        <h2 style={{ fontFamily: 'var(--font-accent)', fontSize: 'clamp(2.25rem, 5vw, 4rem)', textTransform: 'uppercase', color: '#050506', marginBottom: '1.25rem', lineHeight: 0.98 }}>
          {t.cta.title}
        </h2>
        <p style={{ color: 'rgba(5,5,6,0.75)', fontSize: 'var(--text-lg)', maxWidth: 560, margin: '0 auto 2.25rem', fontWeight: 600 }}>{t.cta.desc}</p>
        <Button
          onClick={() => navigate('/contacto')}
          style={{ background: 'var(--black-1)', color: '#fff', boxShadow: 'none' }}
        >
          {t.cta.button}
        </Button>
      </section>
    </main>
  );
}
