import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      id="main-footer"
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '24px 24px',
        color: 'rgba(255, 255, 255, 0.6)',
        position: 'relative',
        zIndex: 10,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          fontSize: '0.8rem',
          letterSpacing: '0.02em',
        }}
      >
        <span>&copy; {new Date().getFullYear()} Traval. All rights reserved.</span>
        
        {/* User Branding */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '6px 14px',
            borderRadius: '100px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#fff',
            fontWeight: 500,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
            transition: 'transform 0.3s ease, border-color 0.3s ease, background 0.3s ease',
            cursor: 'pointer',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = '';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
          }}
        >
          <span>Made with</span>
          <Heart size={12} fill="#ff4d4d" stroke="#ff4d4d" style={{ animation: 'heartbeat 1.5s infinite' }} />
          <span>by</span>
          <span
            style={{
              background: 'linear-gradient(135deg, #e8d5b7 0%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 700,
            }}
          >
            Jainil Patel
          </span>
        </div>
      </div>

      {/* Embedded Heartbeat Keyframes Style */}
      <style>{`
        @keyframes heartbeat {
          0% { transform: scale(1); }
          14% { transform: scale(1.15); }
          28% { transform: scale(1); }
          42% { transform: scale(1.15); }
          70% { transform: scale(1); }
        }
      `}</style>
    </footer>
  );
}
