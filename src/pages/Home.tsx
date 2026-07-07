import { ArrowRight, Brain, Move, ShieldCheck, Target, Trophy, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/core/Badge';
import { Button } from '../components/core/Button';
import { GlassCard } from '../components/core/GlassCard';
import heroImg from '../assets/photography/training-06-hero.jpg';
import g1Img from '../assets/photography/training-01.jpg';
import g2Img from '../assets/photography/training-03.jpg';
import g3Img from '../assets/photography/training-04.jpg';
import g4Img from '../assets/photography/training-05.jpg';
import g5Img from '../assets/photography/training-07.jpg';
import g6Img from '../assets/photography/training-08.jpg';

// Home.tsx — JCR Elite Soccer Training Miami homepage.
// Diagonal color-block sections, a marquee ticker, a numbered roadmap, and
// a photo mosaic — deliberately departs from the JP Preparation BCN
// template's dark-photo hero + glass-card formula.

function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'var(--black-1)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '6rem',
      }}
    >
      <div
        className="jpm-hero-diagonal"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '58%',
          height: '100%',
          background: 'linear-gradient(160deg, var(--pink-1) 0%, var(--pink-3) 55%, var(--cyan-3) 130%)',
          clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)',
        }}
      />
      <div
        className="jpm-hero-diagonal"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '58%',
          height: '100%',
          background: 'rgba(5,5,6,0.35)',
          clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)',
        }}
      />
      <div
        className="jpm-hero-grid jpm-section"
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 1360,
          margin: '0 auto',
          padding: '0 3rem',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <Badge tone="pink" pulse>
              Nuevo · Miami, FL
            </Badge>
            <Badge tone="cyan">Fundado por Españoles</Badge>
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-accent)',
              fontWeight: 400,
              textTransform: 'uppercase',
              color: '#fff',
              margin: 0,
              fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
              lineHeight: 0.86,
              letterSpacing: '-0.01em',
            }}
          >
            <span style={{ display: 'block' }}>JCR</span>
            <span style={{ display: 'block', WebkitTextStroke: '2px #fff', color: 'transparent' }}>ELITE</span>
            <span style={{ display: 'block', color: 'var(--brand-primary)' }}>SOCCER</span>
          </h1>
          <p style={{ fontSize: 'var(--text-xl)', color: 'var(--text-secondary)', maxWidth: 480, lineHeight: 1.6, margin: '2rem 0 2.5rem', fontWeight: 500 }}>
            Tecnificación de fútbol en Miami, con metodología española. Sesiones{' '}
            <b style={{ color: '#fff' }}>individuales y grupales</b> para jugadores que quieren dar el salto.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <Button as={Link} to="/contacto" variant="primary" icon={ArrowRight}>
              Reservar sesión
            </Button>
            <Button as={Link} to="/programas" variant="outline">
              Ver programas
            </Button>
          </div>
        </div>

        <div className="jpm-hero-visual" style={{ position: 'relative' }}>
          <div
            style={{
              aspectRatio: '4/5',
              borderRadius: 'var(--radius-2xl)',
              overflow: 'hidden',
              transform: 'rotate(3deg)',
              border: '4px solid var(--black-1)',
              boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)',
            }}
          >
            <img src={heroImg} alt="Entrenamiento JCR Elite" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: '-1.5rem',
              left: '-2rem',
              background: 'var(--black-1)',
              border: '1px solid var(--border-brand)',
              borderRadius: 'var(--radius-xl)',
              padding: '1.25rem 1.75rem',
              boxShadow: 'var(--shadow-glow-pink)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--brand-primary)', lineHeight: 1 }}>
              MIA
            </div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', color: 'var(--text-tertiary)', marginTop: '0.25rem' }}>
              Nueva sede
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ['TECNIFICACIÓN', 'INDIVIDUAL', 'GRUPAL', 'MIAMI', 'MÉTODO ESPAÑOL', 'ALTO RENDIMIENTO'];
  const line = words.concat(words);
  return (
    <div style={{ background: 'var(--brand-primary)', color: 'var(--black-1)', padding: '1rem 0', overflow: 'hidden', transform: 'rotate(-1deg)', margin: '-0.5rem 0' }}>
      <div
        style={{
          display: 'flex',
          whiteSpace: 'nowrap',
          width: 'max-content',
          animation: 'jpm-marquee 22s linear infinite',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 'var(--text-xl)',
          textTransform: 'uppercase',
          letterSpacing: 'var(--tracking-tight)',
        }}
      >
        {line.map((w, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '1.5rem', marginRight: '2rem' }}>
            {w}
            <span style={{ color: 'var(--black-1)', opacity: 0.5 }}>●</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Founders() {
  return (
    <section className="jpm-section" style={{ padding: '8rem 3rem', background: 'var(--black-2)', position: 'relative' }}>
      <div
        className="jpm-founders-grid"
        style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: '4rem', alignItems: 'center' }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{ aspectRatio: '3/4', borderRadius: 'var(--radius-xl)', overflow: 'hidden', marginTop: '2.5rem' }}>
            <img src={g2Img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1)' }} />
          </div>
          <div style={{ aspectRatio: '3/4', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
            <img src={g3Img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1)' }} />
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', letterSpacing: 'var(--tracking-widest)', fontSize: 'var(--text-sm)' }}>
              ESPAÑA
            </span>
            <ArrowRight size={18} color="var(--brand-primary)" />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--brand-primary)', letterSpacing: 'var(--tracking-widest)', fontSize: 'var(--text-sm)' }}>
              MIAMI
            </span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: '#fff',
              fontSize: 'var(--text-5xl)',
              lineHeight: 0.98,
              letterSpacing: 'var(--tracking-tight)',
              margin: '0 0 2rem',
            }}
          >
            Un proyecto <span style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>hecho por españoles</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            Somos un equipo de entrenadores españoles afincados en Miami. JCR Elite es un proyecto que acaba de empezar
            — nuevo en esta ciudad — pero construido sobre años de experiencia real formando futbolistas en España.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            Nuestra metodología viene directamente de <b style={{ color: '#fff' }}>JP Preparation</b>, nuestra academia
            hermana en Sant Vicenç dels Horts, Barcelona. Ahora traemos ese mismo estándar de trabajo individualizado
            a Miami, empezando de cero pero sin improvisar.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '2rem' }}>
            {[
              ['Origen', 'Barcelona, España'],
              ['Ciudad nueva', 'Miami, Florida'],
              ['Metodología', 'JP Preparation'],
            ].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', color: 'var(--text-disabled)', marginBottom: '0.4rem' }}>
                  {label}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: 'var(--text-lg)' }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBlock() {
  const blocks = [
    { value: 100, suffix: '%', label: 'Personalizado', bg: 'var(--brand-primary)', fg: '#fff' },
    { value: 2, label: 'Modalidades: Individual y Grupal', bg: 'var(--black-1)', fg: '#fff', border: true },
    { value: 4, label: 'Edad Mínima', bg: 'var(--brand-secondary)', fg: 'var(--black-1)' },
  ];
  return (
    <div className="jpm-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {blocks.map((b, i) => (
        <div
          key={i}
          style={{
            background: b.bg,
            color: b.fg,
            padding: '3.5rem 2rem',
            textAlign: 'center',
            borderTop: b.border ? '1px solid var(--border-subtle)' : 'none',
            borderBottom: b.border ? '1px solid var(--border-subtle)' : 'none',
          }}
        >
          <div style={{ fontFamily: 'var(--font-accent)', fontSize: 'var(--text-6xl)', lineHeight: 1 }}>
            {b.value}
            {b.suffix || ''}
          </div>
          <div style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', fontWeight: 700, marginTop: '0.75rem', opacity: 0.85 }}>
            {b.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function Services() {
  const cols = [
    {
      num: '01',
      tag: 'Individual',
      title: 'One-to-One',
      desc: 'Sesiones 100% personalizadas. Máxima atención, corrección técnica milimétrica y un plan a tu medida.',
      bg: 'var(--pink-1)',
    },
    {
      num: '02',
      tag: 'Grupal',
      title: 'Grupos Reducidos',
      desc: 'Entrena junto a otros jugadores de tu nivel, con el mismo estándar de exigencia técnica.',
      bg: 'var(--cyan-1)',
    },
  ];
  return (
    <section style={{ padding: '7rem 0', background: 'var(--black-1)' }}>
      <div className="jpm-section" style={{ maxWidth: 1280, margin: '0 auto', padding: '0 3rem', marginBottom: '3rem' }}>
        <Badge tone="pink">Nuestros Servicios</Badge>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(2rem, 5vw, var(--text-5xl))', margin: '1.25rem 0 0' }}>
          Individual o Grupal
        </h2>
      </div>
      <div className="jpm-services-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        {cols.map((c) => (
          <div key={c.num} className="jpm-services-split" style={{ background: c.bg, color: 'var(--black-1)', padding: '4rem 3.5rem', position: 'relative', minHeight: 320 }}>
            <div style={{ fontFamily: 'var(--font-accent)', fontSize: 'var(--text-8xl)', position: 'absolute', top: '1rem', right: '2rem', opacity: 0.18 }}>{c.num}</div>
            <div style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', fontWeight: 800, marginBottom: '1rem' }}>{c.tag}</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-4xl)', textTransform: 'uppercase', margin: '0 0 1.25rem', fontWeight: 800 }}>{c.title}</h3>
            <p style={{ fontSize: 'var(--text-base)', lineHeight: 1.6, maxWidth: 420, marginBottom: '2rem', fontWeight: 500 }}>{c.desc}</p>
            <Link
              to="/programas"
              style={{
                display: 'inline-block',
                background: 'var(--black-1)',
                color: '#fff',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                padding: '0.9rem 2rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: 'var(--tracking-widest)',
                fontSize: 'var(--text-xs)',
                cursor: 'pointer',
                textDecoration: 'none',
              }}
            >
              Ver detalles
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    { n: '01', icon: Target, title: 'Control y Pase', description: 'Dominio del balón en espacios reducidos y precisión en la distribución del juego.' },
    { n: '02', icon: Trophy, title: 'Finalización', description: 'Técnicas avanzadas de golpeo y definición ante portería.' },
    { n: '03', icon: Zap, title: 'Velocidad', description: 'Explosividad, cambios de ritmo y coordinación motriz específica.' },
    { n: '04', icon: Brain, title: 'Toma de Decisiones', description: 'Lectura de juego e inteligencia táctica bajo presión.' },
    { n: '05', icon: Move, title: 'Regate y 1vs1', description: 'Recursos técnicos para desequilibrar y superar rivales.' },
    { n: '06', icon: ShieldCheck, title: 'Preparación Física', description: 'Acondicionamiento específico para prevenir lesiones.' },
  ];
  return (
    <section className="jpm-section" style={{ padding: '7rem 3rem', background: 'var(--black-2)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <Badge tone="cyan">Metodología</Badge>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(2rem, 5vw, var(--text-5xl))', margin: '1.25rem 0 0' }}>
            Habilidades que <span style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>Dominarás</span>
          </h2>
        </div>
        <div className="jpm-skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {skills.map((s) => {
            const Icon = s.icon;
            return (
              <GlassCard key={s.n} style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '-0.5rem', right: '0.5rem', fontFamily: 'var(--font-accent)', fontSize: 'var(--text-7xl)', color: 'var(--white-5)', lineHeight: 1 }}>
                  {s.n}
                </div>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255,46,147,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem',
                    position: 'relative',
                  }}
                >
                  <Icon size={24} color="var(--brand-primary)" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', textTransform: 'uppercase', marginBottom: '0.6rem', position: 'relative' }}>{s.title}</h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, position: 'relative' }}>{s.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Roadmap() {
  const steps = [
    { step: '01', title: 'Evaluación', desc: 'Análisis técnico y físico inicial.' },
    { step: '02', title: 'Fundamentos', desc: 'Base técnica y mecánica de movimiento.' },
    { step: '03', title: 'Especialización', desc: 'Entrenamiento según tu posición.' },
    { step: '04', title: 'Dominio', desc: 'Transferencia total al juego real.' },
  ];
  return (
    <section className="jpm-section" style={{ padding: '7rem 3rem', background: 'var(--black-1)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <Badge tone="pink">Tu Evolución</Badge>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(2rem, 5vw, var(--text-5xl))', margin: '1.25rem 0 0' }}>
            Roadmap de Alto Rendimiento
          </h2>
        </div>
        <div className="jpm-roadmap-grid" style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
          <div className="jpm-roadmap-line" style={{ position: 'absolute', top: 28, left: 0, width: '100%', height: 1, background: 'var(--border-subtle)' }} />
          {steps.map((s, i) => (
            <div key={s.step} style={{ textAlign: 'center', position: 'relative' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: 'var(--black-1)',
                  border: `2px solid ${i % 2 ? 'var(--brand-secondary)' : 'var(--brand-primary)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  color: i % 2 ? 'var(--brand-secondary)' : 'var(--brand-primary)',
                }}
              >
                {s.step}
              </div>
              <h4 style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{s.title}</h4>
              <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const items = [g1Img, g2Img, g3Img, g4Img, g5Img, g6Img];
  return (
    <section className="jpm-section" style={{ padding: '7rem 3rem', background: 'var(--black-2)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', margin: 0 }}>
            Vida en el campo
          </h2>
          <span className="jpm-hide-mobile" style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
            Fotos de referencia — se sustituirán por sesiones reales en Miami
          </span>
        </div>
        <div className="jpm-gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridTemplateRows: 'repeat(2, 160px)', gap: '0.75rem' }}>
          {items.map((src, i) => (
            <div
              key={src}
              style={{
                gridColumn: i === 0 ? 'span 3' : i === 3 ? 'span 3' : 'span 2',
                gridRow: i < 1 || (i >= 3 && i < 4) ? 'span 2' : 'span 1',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
              }}
            >
              <img
                src={src}
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1)', transition: 'filter 0.5s' }}
                onMouseEnter={(e) => (e.currentTarget.style.filter = 'grayscale(0)')}
                onMouseLeave={(e) => (e.currentTarget.style.filter = 'grayscale(1)')}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section
      className="jpm-section"
      style={{ padding: '8rem 3rem', textAlign: 'center', background: 'linear-gradient(120deg, var(--pink-1), var(--cyan-3))', position: 'relative', overflow: 'hidden' }}
    >
      <div style={{ position: 'relative', zIndex: 2 }}>
        <h2 style={{ fontFamily: 'var(--font-accent)', fontSize: 'clamp(2.75rem, 6vw, 5rem)', textTransform: 'uppercase', color: '#050506', marginBottom: '1.5rem', lineHeight: 0.95 }}>
          ¿Listo para la élite?
        </h2>
        <p style={{ color: 'rgba(5,5,6,0.75)', fontSize: 'var(--text-lg)', maxWidth: 560, margin: '0 auto 2.5rem', fontWeight: 600 }}>
          Plazas limitadas para garantizar la máxima calidad en cada sesión — individual o grupal.
        </p>
        <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/contacto"
            style={{
              display: 'inline-block',
              background: 'var(--black-1)',
              color: '#fff',
              border: 'none',
              borderRadius: 'var(--radius-full)',
              padding: '1.1rem 2.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 'var(--tracking-widest)',
              fontSize: 'var(--text-sm)',
              cursor: 'pointer',
              textDecoration: 'none',
            }}
          >
            Solicitar Prueba Gratuita
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <StatsBlock />
      <Founders />
      <Services />
      <Skills />
      <Roadmap />
      <Gallery />
      <CTA />
    </>
  );
}
