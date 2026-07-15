import { useState } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { Badge } from '../components/core/Badge';
import { Button } from '../components/core/Button';
import { GlassCard } from '../components/core/GlassCard';
import { IconInstagram } from '../components/navigation/icons';
import { useLanguage } from '../i18n/LanguageContext';

// Contacto.tsx — Contact page, diagonal color block + big type. Location is
// honestly TBD per the client (no fixed Miami facility yet). Also links out
// to the Barcelona sister academy (JP Preparation).

const JP_PREPARATION_URL = 'https://jppreparation.com';

interface ContactForm {
  nombre: string;
  email: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}

const INFO_ICONS = [MessageCircle, IconInstagram, MapPin];
const INFO_TONES: ('pink' | 'cyan')[] = ['pink', 'cyan', 'pink'];

const fieldLabel: React.CSSProperties = { fontSize: '11px', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', color: 'var(--text-tertiary)', fontWeight: 700 };
const fieldInput: React.CSSProperties = {
  background: 'var(--bg-glass)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-md)',
  padding: '1rem 1.25rem',
  color: '#fff',
  fontSize: 'var(--text-base)',
  fontFamily: 'var(--font-sans)',
  width: '100%',
};

export function Contacto() {
  const { dict } = useLanguage();
  const t = dict.contacto;
  const [form, setForm] = useState<ContactForm>({ nombre: '', email: '', telefono: '', servicio: t.form.servicioOptions[0], mensaje: '' });
  const [sent, setSent] = useState(false);

  const field = (label: string, name: keyof ContactForm, type = 'text', placeholder = '') => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <label style={fieldLabel}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={form[name]}
        onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
        style={fieldInput}
      />
    </div>
  );

  return (
    <main>
      <section style={{ position: 'relative', padding: '10rem 0 6rem', background: 'var(--black-1)', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(155deg, var(--pink-1) 0%, var(--cyan-1) 48%, var(--cyan-3) 75%, var(--pink-3) 100%)',
            boxShadow: 'inset -60px 0 100px -40px rgba(0,0,0,0.45)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at 90% 85%, rgba(255,255,255,0.22) 0%, transparent 42%)',
            mixBlendMode: 'overlay',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(155deg, rgba(5,5,6,0.5) 0%, rgba(5,5,6,0.1) 35%, transparent 55%)',
          }}
        />
        <div className="jpm-section" style={{ position: 'relative', zIndex: 5, maxWidth: 1280, margin: '0 auto', padding: '0 3rem' }}>
          <Badge tone="cyan">{t.hero.badge}</Badge>
          <h1 style={{ fontFamily: 'var(--font-accent)', fontSize: 'clamp(2.75rem, 7vw, 5.5rem)', textTransform: 'uppercase', color: '#fff', margin: '1.5rem 0', lineHeight: 0.92, maxWidth: 760 }}>
            {t.hero.titlePre} <span style={{ color: 'var(--brand-primary)' }}>{t.hero.titleAccent}</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', maxWidth: 560 }}>{t.hero.desc}</p>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '2rem 3rem 7rem', background: 'var(--black-1)' }}>
        <div className="jpm-contact-grid" style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '3rem' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, var(--text-3xl))', textTransform: 'uppercase', color: '#fff', marginBottom: '2rem', fontWeight: 800 }}>
              {dict.footer.contactHeading}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', marginBottom: '2.5rem' }}>
              {t.infoItems.map((it, i) => {
                const Icon = INFO_ICONS[i];
                const tone = INFO_TONES[i];
                return (
                  <div key={it.title} style={{ display: 'flex', gap: '1.25rem' }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 'var(--radius-lg)',
                        background: tone === 'cyan' ? 'rgba(30,214,232,0.12)' : 'rgba(255,46,147,0.12)',
                        border: `1px solid ${tone === 'cyan' ? 'var(--border-brand-cyan)' : 'var(--border-brand)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={22} color={tone === 'cyan' ? 'var(--brand-secondary)' : 'var(--brand-primary)'} />
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', color: 'var(--text-tertiary)', fontWeight: 700, marginBottom: '0.25rem' }}>
                        {it.title}
                      </div>
                      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: '#fff' }}>{it.info}</div>
                      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>{it.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <GlassCard accent="pink" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, margin: 0 }}>{t.noteCard}</p>
            </GlassCard>
            <GlassCard accent="cyan" style={{ padding: '2rem' }}>
              <h4 style={{ color: '#fff', fontSize: 'var(--text-base)', fontWeight: 700, margin: '0 0 0.5rem' }}>{t.barcelonaCard.title}</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, margin: '0 0 1rem' }}>{t.barcelonaCard.text}</p>
              <a href={JP_PREPARATION_URL} target="_blank" rel="noreferrer" style={{ color: 'var(--brand-secondary)', fontSize: 'var(--text-sm)', fontWeight: 700, textDecoration: 'none' }}>
                {t.barcelonaCard.linkLabel} →
              </a>
            </GlassCard>
          </div>

          <GlassCard style={{ padding: '2.5rem' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <h3 style={{ color: '#fff', fontSize: 'var(--text-2xl)', marginBottom: '1rem' }}>{t.form.sentTitle}</h3>
                <p style={{ color: 'var(--text-tertiary)' }}>{t.form.sentDesc}</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              >
                <h3 style={{ color: '#fff', fontSize: 'var(--text-xl)', margin: 0 }}>{t.form.title}</h3>
                {field(t.form.nombre, 'nombre', 'text', t.form.nombrePlaceholder)}
                {field(t.form.email, 'email', 'email', 'tu@email.com')}
                {field(t.form.telefono, 'telefono', 'tel', '+1 305 ...')}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={fieldLabel}>{t.form.servicio}</label>
                  <select
                    value={form.servicio}
                    onChange={(e) => setForm((f) => ({ ...f, servicio: e.target.value }))}
                    style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem', color: '#fff', fontFamily: 'var(--font-sans)' }}
                  >
                    {t.form.servicioOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <Button variant="primary" type="submit" style={{ width: '100%' }}>
                  {t.form.submit}
                </Button>
              </form>
            )}
          </GlassCard>
        </div>
      </section>

      <section className="jpm-section" style={{ padding: '6rem 3rem', background: 'var(--black-2)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, var(--text-4xl))', textTransform: 'uppercase', color: '#fff', marginBottom: '3rem', fontWeight: 800 }}>
            {t.afterTitlePre} <span style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>{t.afterTitleAccent}</span>
          </h2>
          <div className="jpm-programs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            {t.steps.map((s, i) => (
              <GlassCard key={s.title} style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-accent)', fontSize: 'var(--text-5xl)', color: i % 2 ? 'var(--brand-secondary)' : 'var(--brand-primary)', marginBottom: '1rem' }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h4 style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{s.title}</h4>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>{s.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
