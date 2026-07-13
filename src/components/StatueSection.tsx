/**
 * StatueSection – Full-viewport "scroll reveal" text section.
 *
 * Appears immediately after the hero (first scroll stop).
 * Styled after the reference image: large italic serif headline
 * on the left, a subtitle beneath, and a stats row at the bottom.
 * Background is transparent so the scrubbed video shows through.
 */

import { useEffect, useRef } from 'react';

/* ─── Stat item ─── */
interface StatProps {
  value: string;
  label: string;
  delay: number;
}

function Stat({ value, label, delay }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          if (el) {
            el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }
        }, delay);
        obs.disconnect();
      }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
      {/* Thin divider line above stat */}
      <div style={{
        width: '32px', height: '1px',
        background: 'rgba(255,255,255,0.35)',
        marginBottom: '8px',
      }} />
      <span style={{
        fontFamily: "'Outfit', sans-serif",
        fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
        fontWeight: 800,
        letterSpacing: '-0.02em',
        color: '#fff',
        lineHeight: 1,
      }}>{value}</span>
      <span style={{
        fontSize: '0.78rem',
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.5)',
      }}>{label}</span>
    </div>
  );
}

/* ─── Main Section ─── */
export default function StatueSection() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const badgeRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [badgeRef.current, headlineRef.current];
    els.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(36px)';
    });

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        els.forEach((el, i) => {
          if (!el) return;
          setTimeout(() => {
            el.style.transition = 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, i * 180);
        });
        obs.disconnect();
      }
    }, { threshold: 0.15 });

    if (headlineRef.current) obs.observe(headlineRef.current);
    return () => obs.disconnect();
  }, []);

  const stats: StatProps[] = [
    { value: '182m',  label: 'Height — World\'s Tallest',  delay: 0   },
    { value: '3.2M+', label: 'Annual Visitors',            delay: 100 },
    { value: '2018',  label: 'Year of Inauguration',       delay: 200 },
    { value: '5 km²', label: 'Valley of Flowers',          delay: 300 },
  ];

  return (
    <section
      id="statue-section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 'clamp(100px, 12vh, 160px) clamp(24px, 5vw, 64px) clamp(140px, 20vh, 200px)',
        background: 'transparent',
        position: 'relative',
      }}
    >
      {/* Content — centered on screen */}
      <div style={{ width: '100%', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* Badge */}
        <div
          ref={badgeRef}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '100px',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase' as const,
            color: 'rgba(255,255,255,0.75)',
            marginBottom: '36px',
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#e8d5b7', display: 'inline-block' }} />
          Statue of Unity · Gujarat, India
        </div>

        {/* Headline — mix of regular + italic, matching reference style */}
        <div ref={headlineRef}>
          <h2
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 'clamp(2.4rem, 7vw, 5.6rem)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#fff',
              margin: 0,
            }}
          >
            {/* Line 1 — italic, lighter weight like reference */}
            <span style={{ fontStyle: 'italic', fontWeight: 400, display: 'block' }}>
              The World's Tallest
            </span>
            {/* Line 2 — bold, upright with blend gradient */}
            <span style={{
              fontStyle: 'normal',
              fontWeight: 700,
              display: 'block',
              background: 'linear-gradient(135deg, #064663 0%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Statue, Standing
            </span>
            {/* Line 3 — italic again, gold accent on superscript */}
            <span style={{ fontStyle: 'italic', fontWeight: 400, display: 'block' }}>
              Tall for Eternity
              <sup style={{
                fontSize: '0.35em',
                color: '#c9a96e',
                verticalAlign: 'super',
                fontStyle: 'normal',
                marginLeft: '4px',
              }}>®</sup>
            </span>
          </h2>
        </div>

      </div>

      {/* Stats row — pinned to the bottom portion, matching the brand-logos row in reference */}
      <div
        style={{
          position: 'absolute',
          bottom: 'clamp(48px, 8vh, 80px)',
          left: 'clamp(24px, 6vw, 80px)',
          right: 'clamp(24px, 6vw, 80px)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between', /* ← spreads 4 stats evenly across full width */
          flexWrap: 'wrap' as const,
          gap: '24px',
        }}
      >
        {stats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
