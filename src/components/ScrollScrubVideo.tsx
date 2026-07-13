/**
 * ScrollScrubVideo – Scroll-scrubbed video background component.
 *
 * Rules (strict):
 *  • Video is FIXED, FULLSCREEN, always 100vw × 100vh — NO scale or size changes during scroll.
 *  • NO overlays, NO blur, NO tint, NO dark layer on top of the video at any time.
 *  • Entrance animation ONLY: scale 1.12→1, opacity 0→1 over 1.4s, then transform is cleared forever.
 *  • After entrance, only video.currentTime is written per rAF — nothing touches the DOM size/visual.
 *  • Frame-accurate seek guard prevents black-frame flashes.
 *  • 3.5s safety timeout forces entrance if video never fires ready events.
 *  • Error retry up to 3 times, then fallback.
 *
 * Z-index contract:
 *  video wrapper  → z-index: 1   (fixed fullscreen behind everything)
 *  page content   → z-index: 10  (children slot — floats over video)
 *  header / nav   → z-index: 50  (set by Header component)
 */

import { useEffect, useRef, useCallback } from 'react';

/* ─── Constants ─── */
const VIDEO_URL =
  'https://res.cloudinary.com/dsn0ks2hl/video/upload/plan_video_aujt8u';

const ENTRANCE_DURATION = 1400; // ms
const ENTRANCE_EASING   = 'cubic-bezier(0.16, 1, 0.3, 1)';
const SAFETY_TIMEOUT    = 3500; // ms — force entrance even if video never fires events
const LERP_FACTOR       = 0.12; // scroll smoothing (eased feel vs jumpy linear)
const MAX_RETRIES       = 3;    // consecutive error retry cap

/* ─── Types ─── */
interface ScrollScrubVideoProps {
  scrollContainer?: HTMLElement | null;
  children?: React.ReactNode;
}

/* ─── Component ─── */
export default function ScrollScrubVideo({ scrollContainer, children }: ScrollScrubVideoProps) {
  const wrapperRef  = useRef<HTMLDivElement>(null);
  const videoRef    = useRef<HTMLVideoElement>(null);
  const contentRef  = useRef<HTMLDivElement>(null);

  /* rAF state in refs — never triggers re-renders */
  const rafIdRef           = useRef<number>(0);
  const scrollProgressRef  = useRef(0);
  const currentProgressRef = useRef(0);
  const isSeekingRef       = useRef(false);
  const nextSeekTimeRef    = useRef<number | null>(null);
  const entranceDoneRef    = useRef(false);
  const retryCountRef      = useRef(0);
  const safetyTimerRef     = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ─── Scroll progress [0,1] ─── */
  const getScrollProgress = useCallback(() => {
    if (scrollContainer) {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      const max = scrollHeight - clientHeight;
      return max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0;
    }
    const scrollTop    = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const vh           = window.innerHeight;
    const max          = scrollHeight - vh;
    return max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0;
  }, [scrollContainer]);

  /* ─── Entrance animation (one-shot) ─── */
  const triggerEntrance = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || entranceDoneRef.current) return;

    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    /* Animate in */
    wrapper.style.transition = `transform ${ENTRANCE_DURATION}ms ${ENTRANCE_EASING}, opacity ${ENTRANCE_DURATION}ms ${ENTRANCE_EASING}`;
    wrapper.style.transform  = 'scale(1)';
    wrapper.style.opacity    = '1';

    /* After entrance ends — strip transition AND transform entirely.
       The video wrapper will never have transform written to it again.
       This keeps the video at its natural 100% fixed size forever. */
    setTimeout(() => {
      if (wrapperRef.current) {
        wrapperRef.current.style.transition = 'none';
        wrapperRef.current.style.transform  = 'none'; // clear — no scale artifact
      }
      entranceDoneRef.current = true;
    }, ENTRANCE_DURATION + 60);
  }, []);

  const seekStartTimeRef = useRef(0);

  /* ─── Seek guard ─── */
  const seekTo = useCallback((time: number) => {
    const video = videoRef.current;
    if (!video) return;
    if (!isSeekingRef.current && !video.seeking) {
      isSeekingRef.current = true;
      seekStartTimeRef.current = performance.now();
      video.currentTime = time;
    } else {
      /* Only latest request survives while browser is mid-seek */
      nextSeekTimeRef.current = time;
    }
  }, []);

  /* ─── rAF loop — ONLY updates video.currentTime, nothing visual ─── */
  const tick = useCallback(() => {
    const video = videoRef.current;

    if (video && (entranceDoneRef.current || scrollProgressRef.current > 0)) {
      /* Safety check: if seek takes longer than 150ms, assume browser missed seeked event and force-unblock */
      if (isSeekingRef.current && seekStartTimeRef.current > 0) {
        if (performance.now() - seekStartTimeRef.current > 150) {
          isSeekingRef.current = false;
          seekStartTimeRef.current = 0;
        }
      }

      /* LERP toward target scroll progress */
      const target = scrollProgressRef.current;
      currentProgressRef.current += (target - currentProgressRef.current) * LERP_FACTOR;
      const p = currentProgressRef.current;

      /* Map progress → video time and seek */
      if (video.duration && isFinite(video.duration)) {
        const clampedTime = Math.min(
          Math.max(0, p * video.duration),
          video.duration - 0.1  // stay 100ms away from the last frame — prevents loop-jump pop
        );
        seekTo(clampedTime);
      }

      /* ── No blur, no scale, no filters written to the DOM.
         The video remains 100% natural size and brightness. ── */
    }

    rafIdRef.current = requestAnimationFrame(tick);
  }, [seekTo]);

  /* ─── Mount / unmount ─── */
  useEffect(() => {
    const video   = videoRef.current;
    const wrapper = wrapperRef.current;
    if (!video || !wrapper) return;

    /* Entrance start state */
    wrapper.style.transform  = 'scale(1.12)';
    wrapper.style.opacity    = '0';
    wrapper.style.transition = 'none';
    wrapper.style.filter     = 'none'; // ensure no inherited blur

    /* ── Seek guard listeners ── */
    const onSeeking = () => { isSeekingRef.current = true; };
    const onSeeked  = () => {
      isSeekingRef.current = false;
      seekStartTimeRef.current = 0;
      if (nextSeekTimeRef.current !== null) {
        const t = nextSeekTimeRef.current;
        nextSeekTimeRef.current = null;
        isSeekingRef.current = true;
        seekStartTimeRef.current = performance.now();
        video.currentTime = t;
      }
    };
    video.addEventListener('seeking', onSeeking);
    video.addEventListener('seeked',  onSeeked);

    /* ── Video ready listeners ── */
    const onReady = () => {
      retryCountRef.current = 0;
      triggerEntrance();
    };
    video.addEventListener('loadeddata', onReady);
    video.addEventListener('canplay',    onReady);

    /* ── Error handling with retry ── */
    const onError = () => {
      retryCountRef.current += 1;
      if (retryCountRef.current <= MAX_RETRIES) {
        console.warn(`[ScrollScrubVideo] Video error — retry ${retryCountRef.current}/${MAX_RETRIES}`);
        setTimeout(() => {
          if (videoRef.current) videoRef.current.load();
        }, 500 * retryCountRef.current);
      } else {
        console.error('[ScrollScrubVideo] Max retries exceeded — showing fallback.');
        triggerEntrance(); // unblock the page
      }
    };
    const onTimeUpdate = () => { retryCountRef.current = 0; };
    video.addEventListener('error',      onError);
    video.addEventListener('timeupdate', onTimeUpdate);

    /* ── Safety timeout ── */
    safetyTimerRef.current = setTimeout(triggerEntrance, SAFETY_TIMEOUT);

    /* ── Scroll listener ── */
    const onScroll = () => {
      scrollProgressRef.current = getScrollProgress();
      // If user scrolls before entrance completes, trigger entrance immediately
      if (scrollProgressRef.current > 0 && !entranceDoneRef.current) {
        triggerEntrance();
      }
    };
    const scroller = scrollContainer ?? window;
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize',   onScroll, { passive: true });

    /* ── Start rAF loop ── */
    rafIdRef.current = requestAnimationFrame(tick);

    /* ── ended guard ──
       If the video somehow reaches the natural end (e.g. browser decided to play
       instead of staying paused after a seek), freeze it at the last safe frame.
       Without this, the browser resets currentTime to 0 causing a visual pop. */
    const onEnded = () => {
      if (videoRef.current) {
        videoRef.current.currentTime = (videoRef.current.duration || 1) - 0.1;
        videoRef.current.pause();
      }
    };
    video.addEventListener('ended', onEnded);

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize',   onScroll);
      video.removeEventListener('seeking',    onSeeking);
      video.removeEventListener('seeked',     onSeeked);
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('canplay',    onReady);
      video.removeEventListener('error',      onError);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended',      onEnded);
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, [getScrollProgress, tick, triggerEntrance, scrollContainer]);

  return (
    <>
      {/* ── VIDEO WRAPPER ─ fixed fullscreen, z-index 1 ── */}
      {/* NO filter, NO scale after entrance, NO overlay of any kind */}
      <div
        ref={wrapperRef}
        id="scroll-scrub-video-wrapper"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1,
          background: '#000', // visible only before video loads
          overflow: 'hidden',
          // willChange intentionally NOT set here — avoids creating stacking context
          // that can cause compositing issues on some browsers
        }}
      >
        <video
          ref={videoRef}
          id="scroll-scrub-video"
          src={VIDEO_URL}
          muted          // ← loop intentionally REMOVED: loop causes browser to auto-reset
          playsInline    //   currentTime to 0 at end, which fights our scrubbing and
          preload="auto" //   creates the visible "pop" jump. We freeze the last frame instead.
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            /* Full natural brightness — zero visual modification */
          }}
        />
      </div>

      {/* ── PAGE CONTENT SLOT – z-index 10 ── */}
      {/* Transparent background so video shows through. Pointer events on children only. */}
      {children && (
        <div
          ref={contentRef}
          id="scroll-scrub-content"
          style={{
            position: 'relative',
            zIndex: 10,
            background: 'transparent',
            pointerEvents: 'none', // pass clicks through to children
          }}
        >
          <div style={{ pointerEvents: 'auto' }}>
            {children}
          </div>
        </div>
      )}
    </>
  );
}
