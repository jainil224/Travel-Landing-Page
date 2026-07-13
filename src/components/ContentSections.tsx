import { useEffect, useRef } from 'react';
import { MapPin, Star, Clock, ArrowRight, Compass, Zap, Shield, Sparkle, Users } from 'lucide-react';

/* ─── Intersection observer hook for reveal animations ─── */
function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          obs.disconnect();
        }
      },
      { threshold }
    );
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

/* ─── Destination Card ─── */
interface DestinationCardProps {
  tag: string;
  title: string;
  description: string;
  delay: number;
}

function DestinationCard({ tag, title, description, delay }: DestinationCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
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
      },
      { threshold: 0.1 }
    );
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        borderRadius: '24px',
        overflow: 'hidden',
        background: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative',
        cursor: 'pointer',
        transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, background 0.4s ease, box-shadow 0.4s ease',
        flexShrink: 0,
        width: '300px',
        height: '420px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '36px 24px',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)';
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
        e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      {/* Tag/Pill */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.10)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        padding: '6px 14px',
        borderRadius: '8px',
        fontSize: '0.72rem',
        fontWeight: 500,
        letterSpacing: '0.04em',
        color: 'rgba(255, 255, 255, 0.85)',
      }}>
        {tag}
      </div>

      {/* Content Block */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start', textAlign: 'left' }}>
        <Sparkle size={18} color="#fff" style={{ opacity: 0.8 }} />
        <h3 style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: '1.3rem',
          fontWeight: 700,
          lineHeight: '1.3',
          color: '#fff',
          margin: 0,
          letterSpacing: '-0.01em',
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: '0.85rem',
          lineHeight: '1.5',
          color: 'rgba(255, 255, 255, 0.55)',
          margin: 0,
        }}>
          {description}
        </p>
      </div>
    </div>
  );
}

/* ─── Section: Destinations ─── */
function DestinationsSection() {
  const headRef = useReveal();
  const destinations = [
    {
      tag: 'Monument',
      title: "Honoring Sardar Patel's colossal engineering feat",
      description: 'A massive 182-meter tribute standing as a global symbol of strength, unity, and pride.',
    },
    {
      tag: 'Observation',
      title: 'Witness breathtaking Narmada views at 153m',
      description: 'Step onto the high-speed deck for a panoramic sight of the Sardar Sarovar Dam and mountains.',
    },
    {
      tag: 'Nature',
      title: 'Breathe in the lush Valley of Flowers',
      description: 'Explore 24,000 square meters of colorful gardens and themed parks at the foot of the statue.',
    },
    {
      tag: 'Heritage',
      title: 'Deepen your historical knowledge at the Museum',
      description: "Discover Sardar Patel's journey through rich artifacts, exhibitions, and immersive media displays.",
    },
  ];

  return (
    <section id="destinations" style={{ padding: '120px 0', overflow: 'hidden', background: 'transparent' }}>
      <div ref={headRef} style={{ textAlign: 'center', marginBottom: '64px', padding: '0 24px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 16px', borderRadius: '100px',
          background: 'rgba(232,213,183,0.1)', border: '1px solid rgba(232,213,183,0.2)',
          fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
          color: '#e8d5b7', marginBottom: '20px',
        }}>
          <Compass size={12} /> Explore the Monument
        </div>
        <h2 style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '16px',
        }}>
          What Will You Discover?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.6 }}>
          From the world's tallest statue to serene riverside camps — explore every corner of this magnificent monument.
        </p>
      </div>

      {/* Horizontal scroll row */}
      <div style={{
        display: 'flex', gap: '24px',
        padding: '0 max(24px, calc((100vw - 1200px) / 2))',
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        WebkitOverflowScrolling: 'touch',
      }}>
        {destinations.map((d, i) => (
          <DestinationCard key={d.title} {...d} delay={i * 100} />
        ))}
      </div>
    </section>
  );
}

/* ─── Feature Card ─── */
function FeatureCard({ icon: Icon, title, desc, color, delay }: { icon: any; title: string; desc: string; color: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (el) {
              el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)';
              el.style.opacity = '1';
              el.style.transform = 'translateY(0) scale(1)';
            }
          }, delay);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px) scale(0.95)';
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        background: 'rgba(255,255,255,0.035)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        padding: '36px 28px',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        cursor: 'default',
        transition: 'background 0.3s ease, border-color 0.3s ease, transform 0.3s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.035)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
        e.currentTarget.style.transform = '';
      }}
    >
      <div style={{
        width: 52, height: 52, borderRadius: '14px',
        background: color + '22',
        border: `1px solid ${color}44`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '24px',
      }}>
        <Icon size={22} color={color} />
      </div>
      <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.15rem', fontWeight: 700, marginBottom: '10px' }}>{title}</h3>
      <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, fontSize: '0.9rem' }}>{desc}</p>
    </div>
  );
}

/* ─── Section: Features ─── */
function FeaturesSection() {
  const headRef = useReveal();
  const features = [
    { icon: Zap, title: 'Statue Observatory', desc: 'Ride the high-speed lift to the observation deck at 153m and witness a breathtaking 360° panoramic view of the Narmada Valley.', color: '#e8d5b7' },
    { icon: MapPin, title: 'Valley of Flowers', desc: 'Stroll through 17 varieties of blooming flowers spread across a beautifully landscaped garden at the foot of the statue.', color: '#7ecfb3' },
    { icon: Shield, title: 'Sardar Patel Legacy', desc: 'Explore the museum and audio-visual gallery inside the base, showcasing the life, vision, and legacy of India\'s Iron Man.', color: '#9b8ec4' },
  ];

  return (
    <section id="ai-planner" style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto', background: 'transparent' }}>
      <div ref={headRef} style={{ textAlign: 'center', marginBottom: '64px' }}>
        <h2 style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 'clamp(1.8rem, 4vw, 3rem)',
          fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '16px',
        }}>
          Experiences at the Monument
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.6 }}>
          Every visit to the Statue of Unity is a journey through history, nature, and India's enduring spirit.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {features.map((f, i) => <FeatureCard key={f.title} {...f} delay={i * 120} />)}
      </div>
    </section>
  );
}

interface SymmetricalCardProps {
  icon: any;
  title: string;
  description: string;
  delay: number;
}

function SymmetricalCard({ icon: Icon, title, description, delay }: SymmetricalCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '24px',
        padding: '32px 28px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        textAlign: 'left',
        cursor: 'default',
        transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, background 0.4s ease, box-shadow 0.4s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.16)';
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      {/* Icon circular wrapper */}
      <div style={{
        width: '42px',
        height: '42px',
        borderRadius: '50%',
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px',
        boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
      }}>
        <Icon size={20} color="#000" />
      </div>

      <h3 style={{
        fontFamily: "'Outfit', sans-serif",
        fontSize: '1.2rem',
        fontWeight: 700,
        color: '#fff',
        marginBottom: '10px',
        letterSpacing: '-0.01em',
      }}>
        {title}
      </h3>
      
      <p style={{
        fontSize: '0.85rem',
        lineHeight: '1.5',
        color: 'rgba(255, 255, 255, 0.55)',
        margin: 0,
      }}>
        {description}
      </p>
    </div>
  );
}

function SymmetricalShowcaseSection() {
  return (
    <section id="experiences" style={{ padding: '100px 24px 180px', background: 'transparent' }}>
      <div className="showcase-grid" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Left Column Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <SymmetricalCard
            icon={Compass}
            title="Tailored Experiences"
            description="Every detail is customized to match your unique preferences and style of travel."
            delay={0}
          />
          <SymmetricalCard
            icon={Users}
            title="Expert Guides"
            description="Explore with passionate locals who share insider knowledge and hidden gems."
            delay={100}
          />
        </div>

        {/* Center Space: Empty area so the Statue of Unity in the video shows through perfectly */}
        <div className="showcase-center-space" style={{ minHeight: '300px' }} />

        {/* Right Column Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <SymmetricalCard
            icon={Zap}
            title="Seamless Logistics"
            description="From transport to ticketing, we handle everything so you can relax and enjoy."
            delay={200}
          />
          <SymmetricalCard
            icon={Shield}
            title="24/7 Support"
            description="We're always available to ensure your journey is smooth and worry-free."
            delay={300}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Exported composite ─── */
export default function ContentSections() {
  return (
    <div style={{ background: 'transparent' }}>
      <DestinationsSection />
      <FeaturesSection />
      <SymmetricalShowcaseSection />
    </div>
  );
}
