import { CheckCircle2, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/core/Badge';
import { Button } from '../components/core/Button';
import { GlassCard } from '../components/core/GlassCard';
import { SectionHeader } from '../components/sections/SectionHeader';

// Programas.jsx — Programs/pricing page. Individual vs Grupal split, both
// service types clearly represented.

interface Program {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  price: string;
  popular?: boolean;
}

function ProgramCard({ tag, title, subtitle, description, features, price, popular }: Program) {
  const navigate = useNavigate();
  return (
    <GlassCard accent={popular ? 'pink' : 'none'} style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      {popular && (
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
          <Badge tone="solid">Más Solicitado</Badge>
        </div>
      )}
      <Badge tone={tag === 'Individual' ? 'pink' : 'cyan'}>{tag}</Badge>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', textTransform: 'uppercase', margin: '1.25rem 0 0.25rem' }}>{title}</h3>
      <p style={{ color: 'var(--brand-primary)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', fontWeight: 700, marginBottom: '1.25rem' }}>
        {subtitle}
      </p>
      <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>{description}</p>
      <ul style={{ listStyle: 'none', margin: '0 0 2rem', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {features.map((f) => (
          <li key={f} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            <CheckCircle2 size={16} color="var(--brand-primary)" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
        <div>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', color: 'var(--text-disabled)', marginBottom: '0.25rem' }}>Precio</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: '#fff' }}>{price}</div>
        </div>
        <Button variant={popular ? 'primary' : 'outline'} size="sm" onClick={() => navigate('/contacto')}>
          Reservar
        </Button>
      </div>
    </GlassCard>
  );
}

const INDIVIDUAL: Program[] = [
  {
    tag: 'Individual',
    title: 'One-to-One',
    subtitle: 'Sesión única',
    description: 'Entrenamiento individual totalmente adaptado a las necesidades del jugador/a.',
    features: ['Trabajo técnico específico', 'Corrección en tiempo real', 'Adaptado a cada jugador'],
    price: 'Consultar',
  },
  {
    tag: 'Individual',
    title: 'One-to-One',
    subtitle: 'Plan mensual',
    description: 'Plan continuo con sesiones personalizadas y seguimiento del jugador/a.',
    features: ['Plan individualizado', 'Seguimiento continuo', 'Comunicación con familias'],
    price: 'Consultar',
    popular: true,
  },
];

const GRUPAL: Program[] = [
  {
    tag: 'Grupal',
    title: 'Grupo Reducido',
    subtitle: 'Máx. 4 jugadores',
    description: 'Entrenamiento técnico en grupo reducido, con el mismo nivel de exigencia que en las sesiones individuales.',
    features: ['Grupos de máximo 4', 'Trabajo técnico compartido', 'Ambiente competitivo'],
    price: 'Consultar',
  },
  {
    tag: 'Grupal',
    title: 'Preparación Física',
    subtitle: 'En grupo',
    description: 'Fuerza, velocidad y prevención de lesiones trabajadas en formato grupal.',
    features: ['Trabajo de fuerza', 'Pliometría', 'Asesoramiento deportivo'],
    price: 'Consultar',
  },
];

const FAQ: [string, string][] = [
  ['¿Necesito llevar material propio?', 'Solo tus botas y ropa de entrenamiento.'],
  ['¿Puedo cambiar de individual a grupal?', 'Sí, con disponibilidad, y ajustamos el plan según tu objetivo.'],
];

export function Programas() {
  return (
    <main>
      <section className="jpm-section" style={{ padding: '11rem 3rem 5rem', textAlign: 'center', background: 'var(--black-1)' }}>
        <Badge tone="pink">Nuestros Planes</Badge>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 7vw, var(--text-7xl))', textTransform: 'uppercase', letterSpacing: 'var(--tracking-tight)', color: '#fff', margin: '1.5rem 0' }}>
          PROGRAMAS DE <span style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>ALTO RENDIMIENTO</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', maxWidth: 640, margin: '0 auto' }}>
          Servicios individuales y grupales, adaptados a cada jugador/a.
        </p>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 5rem', background: 'var(--black-1)', maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader subtitle="Servicios" accent="pink" title='SESIONES <span style="color:var(--brand-primary)">INDIVIDUALES</span>' />
        <div className="jpm-programs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
          {INDIVIDUAL.map((p) => (
            <ProgramCard key={p.subtitle} {...p} />
          ))}
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 6rem', background: 'var(--black-1)', maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader subtitle="Servicios" accent="cyan" title='SESIONES <span style="color:var(--brand-secondary)">GRUPALES</span>' />
        <div className="jpm-programs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
          {GRUPAL.map((p) => (
            <ProgramCard key={p.subtitle} {...p} />
          ))}
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '6rem 3rem', background: 'var(--black-2)', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', textTransform: 'uppercase', color: '#fff', marginBottom: '1.5rem' }}>
          Dudas <span style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>Frecuentes</span>
        </h2>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {FAQ.map(([q, a]) => (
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
    </main>
  );
}
