import { useEffect, useRef, useState } from 'react';

interface StatItemProps {
  value: number;
  label: string;
  suffix?: string;
  duration?: number;
  bordered?: boolean;
}

/** Big animated counter with a label underneath, triggered when scrolled into view. */
export function StatItem({ value, label, suffix = '', duration = 2000, bordered = true }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let start = 0;
        const increment = value / (duration / 16);
        const timer = setInterval(() => {
          start += increment;
          if (start >= value) {
            setCount(value);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);

  return (
    <div ref={ref} style={{ textAlign: 'center', padding: '1.5rem', borderRight: bordered ? '1px solid var(--white-5)' : 'none' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-5xl)', color: 'var(--brand-primary)', marginBottom: '0.5rem' }}>
        {count}
        {suffix}
      </div>
      <div style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-widest)', color: 'var(--text-tertiary)', fontWeight: 'var(--weight-medium)' }}>
        {label}
      </div>
    </div>
  );
}
