import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '../components/core/Badge';
import { Button } from '../components/core/Button';
import { Modal } from '../components/core/Modal';
import { useLanguage } from '../i18n/LanguageContext';
import training01 from '../assets/photography/training-01.jpg';
import training02 from '../assets/photography/training-02.jpg';
import training03 from '../assets/photography/training-03.jpg';
import training04 from '../assets/photography/training-04.jpg';
import training05 from '../assets/photography/training-05.jpg';
import training06 from '../assets/photography/training-06-hero.jpg';
import training07 from '../assets/photography/training-07.jpg';
import training08 from '../assets/photography/training-08.jpg';

// Galeria.tsx — Photo gallery. Reuses the generic training-stock photography
// already in the repo (no real Miami session photos yet) — see
// PROJECT_CONTEXT.md §6. Click/tap opens a full lightbox with prev/next.

const PHOTOS = [training01, training02, training03, training06, training04, training05, training07, training08];

export function Galeria() {
  const navigate = useNavigate();
  const { dict } = useLanguage();
  const t = dict.galeria;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const showPrev = () => setActiveIndex((i) => (i === null ? null : (i - 1 + PHOTOS.length) % PHOTOS.length));
  const showNext = () => setActiveIndex((i) => (i === null ? null : (i + 1) % PHOTOS.length));

  return (
    <main>
      <section className="jpm-section" style={{ padding: '11rem 3rem 4rem', textAlign: 'center', background: 'var(--black-1)' }}>
        <Badge tone="pink">{t.hero.badge}</Badge>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.5rem, 7vw, var(--text-7xl))', textTransform: 'uppercase', letterSpacing: 'var(--tracking-tight)', color: '#fff', margin: '1.5rem 0' }}>
          {t.hero.titlePre} <span style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>{t.hero.titleAccent}</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', maxWidth: 640, margin: '0 auto' }}>{t.hero.desc}</p>
      </section>

      <section className="jpm-section" style={{ padding: '1rem 3rem 6rem', background: 'var(--black-1)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <p style={{ textAlign: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginBottom: '2.5rem' }}>{t.note}</p>
          <div className="jpm-photo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.85rem' }}>
            {PHOTOS.map((src, i) => (
              <button
                key={src}
                onClick={() => setActiveIndex(i)}
                aria-label={t.lightboxHint}
                style={{
                  border: 'none',
                  padding: 0,
                  cursor: 'zoom-in',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  aspectRatio: i % 5 === 0 ? '4/5' : '1/1',
                  background: 'none',
                }}
              >
                <img
                  src={src}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(1)', transition: 'filter 0.4s, transform 0.4s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.filter = 'grayscale(0)')}
                  onMouseLeave={(e) => (e.currentTarget.style.filter = 'grayscale(1)')}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '7rem 3rem', textAlign: 'center', background: 'var(--black-2)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', marginBottom: '1.25rem' }}>
          {t.cta.title}
        </h2>
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-base)', maxWidth: 480, margin: '0 auto 2rem' }}>{t.cta.desc}</p>
        <Button variant="primary" onClick={() => navigate('/contacto')}>
          {t.cta.button}
        </Button>
      </section>

      <Modal open={activeIndex !== null} onClose={() => setActiveIndex(null)} maxWidth={900}>
        {activeIndex !== null && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              onClick={showPrev}
              aria-label="Previous"
              style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)', borderRadius: '50%', width: 40, height: 40, flexShrink: 0, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <ChevronLeft size={20} />
            </button>
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', flexGrow: 1 }}>
              <img src={PHOTOS[activeIndex]} alt="" style={{ width: '100%', maxHeight: '65vh', objectFit: 'contain', display: 'block' }} />
            </div>
            <button
              onClick={showNext}
              aria-label="Next"
              style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)', borderRadius: '50%', width: 40, height: 40, flexShrink: 0, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </Modal>
    </main>
  );
}
