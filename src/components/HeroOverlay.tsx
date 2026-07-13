import { useEffect, useRef } from 'react';
import { ArrowDown, Sparkles, MapPin } from 'lucide-react';

export default function HeroOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    // Stagger children in
    const children = Array.from(el.querySelectorAll<HTMLElement>('[data-animate]'));
    children.forEach((child, i) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(24px)';
      setTimeout(() => {
        child.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)';
        child.style.opacity = '1';
        child.style.transform = 'translateY(0)';
      }, 600 + i * 120);
    });
  }, []);

  return (
    <div
      ref={containerRef}
      id="hero-overlay"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'transparent', /* video must show through — no background fill */
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 24px',
        textAlign: 'center',
      }}
    >
      {/* Badge */}
      <div
        data-animate
        id="hero-badge"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 18px',
          borderRadius: '100px',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          fontSize: '0.78rem',
          fontWeight: 500,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: '#7cc1e4', /* readable light blue tint of #064663 */
          marginBottom: '28px',
        }}
      >
        <Sparkles size={13} color="#7cc1e4" />
        Statue of Unity · Gujarat, India
      </div>

      {/* Headline */}
      <h1
        data-animate
        id="hero-headline"
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 'clamp(2.5rem, 6.5vw, 5.4rem)',
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: '-0.04em',
          marginBottom: '28px',
          maxWidth: '900px',
          background: 'linear-gradient(160deg, #ffffff 30%, rgba(255,255,255,0.65) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Discover India's<br />
        <span style={{
          background: 'linear-gradient(135deg, #064663 0%, #ffffff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Tallest Pride
        </span>
      </h1>

      {/* Subtitle */}
      <p
        data-animate
        id="hero-subtitle"
        style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: 'rgba(255,255,255,0.65)',
          maxWidth: '560px',
          lineHeight: 1.6,
          marginBottom: '48px',
          fontWeight: 400,
        }}
      >
        Experience the world's tallest statue — the 182m Statue of Unity rising above
          the Narmada River, a timeless tribute to Sardar Vallabhbhai Patel.
      </p>

      {/* CTA buttons */}
      <div
        data-animate
        id="hero-cta-group"
        style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '80px' }}
      >
        <button
          id="hero-explore-btn"
          style={{
            padding: '14px 36px',
            borderRadius: '100px',
            background: 'linear-gradient(135deg, #064663, #1572a1)',
            border: 'none',
            color: '#fff',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            letterSpacing: '0.01em',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
            e.currentTarget.style.boxShadow = '0 16px 50px rgba(6, 70, 99, 0.45)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = '';
            e.currentTarget.style.boxShadow = '';
          }}
        >
          <MapPin size={16} />
          Explore the Monument
        </button>
        <button
          id="hero-plan-btn"
          style={{
            padding: '14px 36px',
            borderRadius: '100px',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#fff',
            fontWeight: 500,
            fontSize: '0.95rem',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            transition: 'background 0.3s ease, border-color 0.3s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
          }}
        >
          Plan Your Visit
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        data-animate
        id="hero-scroll-indicator"
        style={{
          position: 'absolute',
          bottom: '40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '0.7rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll to explore</span>
        <div style={{ animation: 'scroll-bounce 1.6s ease-in-out infinite' }}>
          <ArrowDown size={16} />
        </div>
      </div>
    </div>
  );
}
