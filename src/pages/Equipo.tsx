import { ArrowRight, MessageCircle, Target, Users, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/core/Badge';
import { Button } from '../components/core/Button';
import { GlassCard } from '../components/core/GlassCard';

// Equipo.jsx — Team page. No real Miami coaching roster was supplied, so
// this shows the founding story (verified from client) plus role-based
// cards describing standards/qualifications — not fabricated names or
// photos of specific people.

interface Role {
  icon: LucideIcon;
  tone: 'pink' | 'cyan';
  title: string;
  desc: string;
}

const ROLES: Role[] = [
  { icon: Target, tone: 'pink', title: 'Dirección Técnica', desc: 'Diseña el plan de trabajo de cada jugador/a y supervisa la metodología heredada de JP Preparation Barcelona.' },
  { icon: Zap, tone: 'cyan', title: 'Preparación Física', desc: 'Fuerza, velocidad y prevención de lesiones — trabajo específico según la edad y el nivel del jugador/a.' },
  { icon: Users, tone: 'pink', title: 'Entrenamiento Individual y Grupal', desc: 'Coordinan tanto las sesiones one-to-one como los grupos reducidos, manteniendo el mismo estándar de exigencia.' },
  { icon: MessageCircle, tone: 'cyan', title: 'Seguimiento con Familias', desc: 'Comunicación constante sobre la evolución técnica y física de cada jugador/a.' },
];

function RoleAvatar({ icon: Icon, tone }: { icon: LucideIcon; tone: 'pink' | 'cyan' }) {
  return (
    <div
      style={{
        width: 64,
        height: 64,
        borderRadius: '50%',
        background: tone === 'cyan' ? 'rgba(30,214,232,0.15)' : 'rgba(255,46,147,0.15)',
        border: `2px solid ${tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem',
      }}
    >
      <Icon size={26} color={tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)'} />
    </div>
  );
}

export function Equipo() {
  const navigate = useNavigate();
  return (
    <main>
      <section className="jpm-section" style={{ padding: '11rem 3rem 5rem', background: 'var(--black-1)', textAlign: 'center' }}>
        <Badge tone="pink">Nuestro Equipo</Badge>
        <h1 style={{ fontFamily: 'var(--font-accent)', fontSize: 'clamp(2.75rem, 7vw, 5.5rem)', textTransform: 'uppercase', color: '#fff', margin: '1.5rem 0', lineHeight: 0.92 }}>
          Entrenadores <span style={{ color: 'var(--brand-primary)' }}>Españoles</span> en Miami
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', maxWidth: 640, margin: '0 auto' }}>
          El equipo de JCR Elite se está formando en Miami ahora mismo — con el respaldo directo de JP Preparation,
          nuestra academia en Barcelona.
        </p>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 6rem', background: 'var(--black-1)' }}>
        <div className="jpm-founders-grid" style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <GlassCard accent="pink" style={{ padding: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', letterSpacing: 'var(--tracking-widest)', fontSize: 'var(--text-sm)' }}>ESPAÑA</span>
              <ArrowRight size={18} color="var(--brand-primary)" />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--brand-primary)', letterSpacing: 'var(--tracking-widest)', fontSize: 'var(--text-sm)' }}>MIAMI</span>
            </div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: '#fff', lineHeight: 1.3, fontStyle: 'italic', margin: 0 }}>
              "La élite no se alcanza en el entrenamiento grupal, se construye en el trabajo específico."
            </p>
          </GlassCard>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', margin: '0 0 1.5rem' }}>
              Quiénes somos
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              Somos un equipo de entrenadores españoles afincados en Miami. JCR Elite es un proyecto que acaba de
              empezar en esta ciudad, construido sobre la experiencia real de años formando futbolistas en España.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', lineHeight: 1.7 }}>
              Nuestro método viene directamente de JP Preparation, la academia hermana en Sant Vicenç dels Horts,
              Barcelona. El equipo local en Miami se está formando ahora — misma exigencia, ciudad nueva.
            </p>
          </div>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 7rem', background: 'var(--black-2)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', marginBottom: '0.75rem' }}>
            Cómo trabaja <span style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>el equipo</span>
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--text-base)', maxWidth: 560, margin: '0 auto 3rem' }}>
            Roles y estándares de trabajo — el roster completo de entrenadores en Miami se anunciará próximamente.
          </p>
          <div className="jpm-equipo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {ROLES.map((r) => (
              <GlassCard key={r.title} style={{ padding: '2rem' }}>
                <RoleAvatar icon={r.icon} tone={r.tone} />
                <h3 style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{r.title}</h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>{r.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '6rem 3rem', textAlign: 'center', background: 'var(--black-1)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', color: '#fff', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', marginBottom: '1.5rem' }}>
          ¿Quieres unirte al equipo?
        </h2>
        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-base)', maxWidth: 480, margin: '0 auto 2rem' }}>
          Escríbenos si eres entrenador certificado en Miami y quieres formar parte del proyecto.
        </p>
        <Button variant="primary" onClick={() => navigate('/contacto')}>
          Contactar
        </Button>
      </section>
    </main>
  );
}
