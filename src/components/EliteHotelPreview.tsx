import { useEffect, useRef, useState, MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { ELITE_PREVIEW_SLIDES, HOTEL_INFO } from '../data/hotelData';
import { EliteCrest } from './EliteCrest';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useScrollMotion';

interface EliteHotelPreviewProps {
  onComplete: () => void;
}

export function EliteHotelPreview({ onComplete }: EliteHotelPreviewProps) {
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0);

  const frameRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  const slides = ELITE_PREVIEW_SLIDES;
  const activeSlide = slides[activeIndex];
  const totalSlides = slides.length;

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 120 : 780);
  };

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Auto-advance through Elite Hotel preview slides with smooth progress bar
  useEffect(() => {
    if (paused || exiting || completedRef.current) return;

    const duration = activeSlide.durationMs;
    const startTime = performance.now();
    let rafId: number | null = null;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      setSlideProgress(progress);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (activeIndex < totalSlides - 1) {
        setActiveIndex((prev) => prev + 1);
        setSlideProgress(0);
      } else {
        triggerExit();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [activeIndex, paused, exiting, activeSlide.durationMs, totalSlides]);

  const handleSelectSlide = (idx: number) => {
    setActiveIndex(idx);
    setSlideProgress(0);
  };

  // Subtle 3D perspective tilt on pointer-fine desktops
  const handleStageMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || exiting || !frameRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    frameRef.current.style.transform = `perspective(1400px) rotateX(${(-ny * 4.5).toFixed(2)}deg) rotateY(${(nx * 4.5).toFixed(2)}deg)`;
  };

  const handleStageLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <section
      aria-label="Elite Hotel Cinematic Preview"
      onMouseMove={handleStageMove}
      onMouseLeave={handleStageLeave}
      style={{
        opacity: exiting ? 0 : entered ? 1 : 0,
        transform: exiting ? 'scale(1.03)' : entered ? 'scale(1)' : 'scale(0.97)',
        transitionProperty: 'opacity, transform',
        transitionDuration: exiting ? '780ms' : '900ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full bg-[#090C0E] text-[#F5F6F7] overflow-hidden flex flex-col justify-between py-4 sm:py-6 px-4 sm:px-8 lg:px-12 select-none"
    >
      {/* Ambient Radial Brass-Slate Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,164,92,0.14)_0%,rgba(9,12,14,0.94)_70%)] animate-ambient-breath"
      />

      {/* Top Editorial Crest Bar */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, -14px, 0)',
          transition:
            'opacity 700ms cubic-bezier(0.16,1,0.3,1) 140ms, transform 700ms cubic-bezier(0.16,1,0.3,1) 140ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between gap-4 shrink-0"
      >
        <div className="flex items-center gap-3">
          <EliteCrest className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 shadow-md" />
          <div>
            <span className="block text-[10px] sm:text-xs text-[#C9A45C] tracking-widest font-medium">
              Hotel Preview
            </span>
            <span className="font-display text-lg sm:text-xl font-semibold text-[#F5F6F7] leading-none">
              {HOTEL_INFO.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume preview' : 'Pause preview'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#141A1E]/90 text-[#F5F6F7]/85 border border-white/15 rounded-md hover:border-[#C9A45C]/65 hover:text-[#C9A45C] transition-colors cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={triggerExit}
            className="group inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C9A45C] text-[#0E1214] rounded-md hover:bg-[#DEC080] transition-colors cursor-pointer sheen-sweep relative overflow-hidden"
          >
            <span>Enter Hotel</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </MagneticButton>
        </div>
      </div>

      {/* Central Gold-Framed Widescreen Cinema Stage */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center my-3 sm:my-5">
        <div
          ref={frameRef}
          style={{
            clipPath:
              entered && !exiting
                ? 'inset(0% 0% 0% 0% round 1rem)'
                : 'inset(10% 10% 10% 10% round 1rem)',
            opacity: entered && !exiting ? 1 : 0.25,
            transition:
              'clip-path 1050ms cubic-bezier(0.16, 1, 0.3, 1), opacity 800ms ease, transform 280ms ease-out',
          }}
          className="relative w-full max-w-5xl max-h-[72dvh] aspect-[16/10] rounded-2xl overflow-hidden border border-[#C9A45C]/40 bg-[#12171B] shadow-[0_32px_100px_rgba(0,0,0,0.92),0_0_55px_rgba(201,164,92,0.12)] will-change-transform"
        >
          {/* Cross-dissolving Elite Hotel Photography Slides with Slow Ken Burns Drift */}
          {slides.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isCurrent}
                style={{
                  opacity: isCurrent ? 1 : 0,
                  transition: 'opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="absolute inset-0 overflow-hidden"
              >
                <div
                  style={{
                    transform: reducedMotion
                      ? 'scale(1)'
                      : isCurrent
                        ? slide.panTo
                        : slide.panFrom,
                    transition: isCurrent
                      ? `transform ${slide.durationMs + 700}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`
                      : 'transform 1000ms ease',
                  }}
                  className="w-full h-full will-change-transform"
                >
                  <ResilientImage
                    src={slide.image}
                    alt={slide.title}
                    title={slide.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            );
          })}

          {/* Measured Vignette & Inner Brass Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090C0E]/88 via-black/15 to-[#090C0E]/42"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-xl border border-[#C9A45C]/22"
          />

          {/* Top-Left Subtle Chapter Counter */}
          <div className="absolute top-5 left-6 z-10 font-mono-tabular text-[11px] text-[#F5F6F7]/80">
            0{activeIndex + 1} / 0{totalSlides}
          </div>

          {/* Bottom Caption & Segmented Real-Time Gold Playback Bar */}
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 z-10">
            <div key={activeSlide.id} className="animate-metric-swap max-w-2xl mb-5">
              <p className="text-xs font-medium text-[#C9A45C] tracking-wide">
                {activeSlide.kicker}
              </p>
              <h2
                className="font-display font-semibold text-[#F5F6F7] mt-1 leading-[1.08]"
                style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              >
                {activeSlide.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#F5F6F7]/80 mt-2">
                {activeSlide.subtitle}
              </p>
            </div>

            {/* Interactive Segmented Gold Progress Timeline */}
            <div className="grid grid-cols-5 gap-2">
              {slides.map((slide, idx) => {
                const fill =
                  idx < activeIndex ? 1 : idx === activeIndex ? slideProgress : 0;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    aria-label={`Preview ${slide.title}`}
                    className="group py-2 cursor-pointer focus-visible:outline-none"
                  >
                    <div className="w-full h-[2.5px] bg-white/20 rounded-full overflow-hidden">
                      <div
                        style={{ transform: `scaleX(${fill.toFixed(4)})` }}
                        className="origin-left w-full h-full bg-gradient-to-r from-[#C9A45C] via-[#F7E0A0] to-[#C9A45C] will-change-transform"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Whisper Cue */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
          transition:
            'opacity 700ms cubic-bezier(0.16,1,0.3,1) 260ms, transform 700ms cubic-bezier(0.16,1,0.3,1) 260ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between text-[11px] sm:text-xs text-[#F5F6F7]/55 shrink-0"
      >
        <span>Select any segment to jump rooms, or allow the tour to open Elite Hotel automatically.</span>
        <span className="hidden sm:inline text-[#C9A45C]/80">{HOTEL_INFO.tagline}</span>
      </div>
    </section>
  );
}
