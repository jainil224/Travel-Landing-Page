import { useState, useEffect } from 'react';
import { Globe, Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="main-header"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '0 24px',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.4s ease, border-bottom 0.4s ease, backdrop-filter 0.4s ease',
        background: 'transparent',
        borderBottom: '1px solid transparent',
        backdropFilter: 'none',
        WebkitBackdropFilter: 'none',
      }}
    >
      {/* Logo */}
      <a
        href="#"
        id="header-logo"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: '#fff',
        }}
      >
        <img
          src="https://res.cloudinary.com/dsn0ks2hl/image/upload/v1783951192/ChatGPT_Image_Jul_13_2026_07_29_31_PM_zpflbl.png"
          alt="traval logo"
          style={{
            height: '64px', /* Larger and more visible */
            width: 'auto',
            display: 'block',
            objectFit: 'contain',
          }}
        />
      </a>

      {/* Desktop nav */}
      <nav
        id="desktop-nav"
        style={{
          display: 'flex',
          gap: '36px',
          listStyle: 'none',
        }}
      >
        {['Destinations', 'Experiences', 'AI Planner', 'About'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(' ', '-')}`}
            style={{
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
              letterSpacing: '0.01em',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
          >
            {item}
          </a>
        ))}
      </nav>

      {/* CTA */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <button
          id="header-cta-btn"
          style={{
            padding: '9px 22px',
            borderRadius: '100px',
            background: 'linear-gradient(135deg, #064663 0%, #ffffff 100%)',
            border: 'none',
            color: '#031b26', /* clean dark blue on the white-mixed gradient */
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
            letterSpacing: '0.01em',
            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(6, 70, 99, 0.4)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = '';
            e.currentTarget.style.boxShadow = '';
          }}
        >
          Get Started
        </button>

        {/* Mobile menu toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            background: 'transparent',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
