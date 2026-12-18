import { useEffect, useRef, useState, MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { HOTEL_INFO, HOTEL_LOGO_SRC } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useScrollMotion';

interface CinematicIntroVideoProps {
  onComplete: () => void;
}

const INTRO_VIDEO_SRC = '/assets/aistudio/monaco_cinema_master.mp4';

export function CinematicIntroVideo({ onComplete }: CinematicIntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const completedRef = useRef(false);

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 120 : 850);
  };

  // Trigger dramatic architectural clip-path reveal immediately after mount
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setEntered(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Play native 1.0x pre-mastered slow cinema video with clean audio fallback & 60fps progress bar
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultPlaybackRate = 1.0;
    video.playbackRate = 1.0;
    video.volume = 0.88;
    video.muted = false;

    const startPlayback = async () => {
      try {
        await video.play();
        setIsMuted(false);
      } catch {
        // Fallback if browser blocks unmuted autoplay after door animation delay
        video.muted = true;
        setIsMuted(true);
        try {
          await video.play();
        } catch {
          window.setTimeout(() => {
            if (!completedRef.current) triggerExit();
          }, 1200);
        }
      }
    };

    startPlayback();

    let rafId: number | null = null;
    const syncProgress = () => {
      if (video && progressRef.current && video.duration > 0) {
        const ratio = Math.min(1, Math.max(0, video.currentTime / video.duration));
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (!completedRef.current) {
        rafId = window.requestAnimationFrame(syncProgress);
      }
    };
    rafId = window.requestAnimationFrame(syncProgress);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    if (nextMuted) {
      video.muted = true;
      setIsMuted(true);
    } else {
      video.volume = 0.05;
      video.muted = false;
      setIsMuted(false);
      if (video.paused) {
        video.play().catch(() => {});
      }
      const start = performance.now();
      const ramp = (now: number) => {
        const t = Math.min(1, (now - start) / 320);
        if (videoRef.current && !videoRef.current.muted) {
          videoRef.current.volume = 0.05 + t * 0.83;
        }
        if (t < 1) window.requestAnimationFrame(ramp);
      };
      window.requestAnimationFrame(ramp);
    }
  };

  // Subtle 3D perspective tilt on desktop pointer-fine devices
  const handleStageMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || exiting || !frameRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rotY = nx * 5.5;
    const rotX = -ny * 5.5;
    frameRef.current.style.transform = `perspective(1400px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  };

  const handleStageMouseLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <section
      aria-label="Monaco Luxe Hotel Cinematic Showcase"
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      style={{
        opacity: exiting ? 0 : entered ? 1 : 0,
        transform: exiting
          ? 'scale(1.04)'
          : entered
            ? 'scale(1)'
            : 'scale(0.96)',
        transitionProperty: 'opacity, transform',
        transitionDuration: exiting ? '850ms' : '950ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full bg-[#060A09] text-[#F7F5F0] overflow-hidden flex flex-col justify-between py-4 sm:py-6 px-4 sm:px-8 lg:px-12 select-none"
    >
      {/* Ambient Radial Golden Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,156,83,0.16)_0%,rgba(6,10,9,0.92)_68%)] animate-ambient-breath"
      />

      {/* Top Editorial Crest Bar */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, -14px, 0)',
          transition: 'opacity 750ms cubic-bezier(0.16,1,0.3,1) 180ms, transform 750ms cubic-bezier(0.16,1,0.3,1) 180ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between gap-4 shrink-0"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#C69C53]/80 bg-[#FAF7F0] shrink-0 shadow-md">
            <ResilientImage
              src={HOTEL_LOGO_SRC}
              alt="Monaco Luxe Hotel Crest"
              title={HOTEL_INFO.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="block text-[10px] sm:text-xs text-[#C69C53] tracking-widest uppercase font-medium">
              Private Showcase
            </span>
            <span className="font-display text-lg sm:text-xl font-semibold text-[#F7F5F0] leading-none">
              {HOTEL_INFO.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isMuted ? 'Unmute showcase audio' : 'Mute showcase audio'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#121D19]/85 text-[#F7F5F0]/85 border border-white/15 rounded-md hover:border-[#C69C53]/65 hover:text-[#C69C53] transition-colors cursor-pointer"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Sound Off</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#C69C53]" aria-hidden="true" />
                <span className="hidden sm:inline">Sound On</span>
              </>
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={triggerExit}
            className="group inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C69C53] text-[#0B1210] rounded-md hover:bg-[#DFB770] transition-colors cursor-pointer sheen-sweep relative overflow-hidden"
          >
            <span>Enter Hotel</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </MagneticButton>
        </div>
      </div>

      {/* Central Gold-Framed Cinematic Video Stage */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center my-3 sm:my-5">
        <div
          ref={frameRef}
          style={{
            clipPath:
              entered && !exiting
                ? 'inset(0% 0% 0% 0% round 1rem)'
                : 'inset(10% 14% 10% 14% round 1rem)',
            opacity: entered && !exiting ? 1 : 0.25,
            transition:
              'clip-path 1150ms cubic-bezier(0.16, 1, 0.3, 1), opacity 900ms ease, transform 300ms ease-out',
          }}
          className="relative w-full max-w-[420px] max-h-[74dvh] aspect-[9/15] rounded-2xl overflow-hidden border border-[#C69C53]/45 bg-[#0B1210] shadow-[0_32px_100px_rgba(0,0,0,0.92),0_0_55px_rgba(198,156,83,0.14)] will-change-transform"
        >
          {/* Slow Architectural Ken Burns Scale Drift Around the Playing Video */}
          <div className="w-full h-full animate-cinema-drift will-change-transform">
            <video
              ref={videoRef}
              src={INTRO_VIDEO_SRC}
              autoPlay
              muted={isMuted}
              playsInline
              preload="auto"
              onEnded={triggerExit}
              onError={triggerExit}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Subtle Specular Sheen & Top/Bottom Cinematic Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A09]/80 via-transparent to-[#060A09]/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C69C53]/20"
          />

          {/* Bottom Caption & Real-Time Gold Playback Hairline */}
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10">
            <div
              style={{
                opacity: entered && !exiting ? 1 : 0,
                transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
                transition: 'opacity 850ms cubic-bezier(0.16,1,0.3,1) 420ms, transform 850ms cubic-bezier(0.16,1,0.3,1) 420ms',
              }}
              className="flex items-end justify-between gap-3 mb-3"
            >
              <div>
                <p className="text-[11px] font-medium text-[#C69C53] tracking-wider uppercase">
                  Ekete Inland · Ovwian
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-[#F7F5F0]">
                  Inside Monaco Luxe Hotel
                </p>
              </div>
            </div>

            {/* 60fps Champagne-Gold Playback Timeline */}
            <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden">
              <div
                ref={progressRef}
                style={{ transform: 'scaleX(0)' }}
                className="origin-left w-full h-full bg-gradient-to-r from-[#C69C53] via-[#F7E09E] to-[#C69C53] will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Whisper Cue */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
          transition: 'opacity 750ms cubic-bezier(0.16,1,0.3,1) 300ms, transform 750ms cubic-bezier(0.16,1,0.3,1) 300ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between text-[11px] sm:text-xs text-[#F7F5F0]/55 shrink-0"
      >
        <span>Architectural preview — the main hotel residence opens automatically as the film finishes.</span>
        <span className="hidden sm:inline font-mono-tabular text-[#C69C53]/80">
          {HOTEL_INFO.streetAddress}
        </span>
      </div>
    </section>
  );
}
