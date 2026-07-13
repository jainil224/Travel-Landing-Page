/**
 * App – Traval travel website root.
 *
 * Layout:
 *  • ScrollScrubVideo: fixed fullscreen video at z-1. Drives currentTime via scroll.
 *    Zero overlays, zero visual effects after entrance.
 *  • HeroOverlay: 100vh first screen of text/CTA at z-10, transparent background.
 *  • ContentSections: solid #000 background sections that scroll OVER the video naturally.
 *  • Header: fixed at z-50 always on top.
 *
 * The video is visible through the entire page height — the black content sections
 * slide in from below once you scroll past the hero, giving the illusion of depth.
 */

import ScrollScrubVideo from './components/ScrollScrubVideo';
import HeroOverlay from './components/HeroOverlay';
import StatueSection from './components/StatueSection';
import ContentSections from './components/ContentSections';
import Header from './components/Header';
import Footer from './components/Footer';

export default function App() {
  return (
    <div
      id="app-root"
      style={{
        color: '#fff',
        overflowX: 'hidden',
        fontFamily: "'Inter', sans-serif",
        userSelect: 'none',
        /* background intentionally omitted — fixed video at z:1 provides it */
      }}
    >
      {/* ── Fixed navigation – z-index 50, always on top ── */}
      <Header />

      {/* ── Scroll-scrubbed fullscreen video ──
          Fixed at z-1. As the page scrolls, currentTime scrubs through the video.
          The video stays at exact 100vw × 100vh — no scale, no blur, no overlay. */}
      <ScrollScrubVideo>
        {/* Hero text layer – 100vh tall, transparent background, floats over video */}
        <HeroOverlay />
      </ScrollScrubVideo>

      {/* ── Content sections ──
          These appear after the full-viewport hero.
          They have a solid black background so they read clearly as they scroll
          into view over the still-visible video background. */}
      <div
        id="page-sections"
        style={{
          position: 'relative',
          zIndex: 10,
          /* Start immediately after the first 100vh hero screen */
          marginTop: '100vh',
          background: 'transparent',  /* video (z:1 fixed) shows through */
        }}
      >
        {/* ── StatueSection: first stop after hero — text overlay on video ── */}
        <StatueSection />

        {/* ── Remaining content sections ── */}
        <ContentSections />

        {/* ── Footer with branding ── */}
        <Footer />
      </div>
    </div>
  );
}
