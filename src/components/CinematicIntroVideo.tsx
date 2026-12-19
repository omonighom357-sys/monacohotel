import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useScrollMotion';

interface CinematicIntroVideoProps {
  onComplete: () => void;
}

const PLAYBACK_RATE = 1.0;

export function CinematicIntroVideo({ onComplete }: CinematicIntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 120 : 800);
  };

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setEntered(true));
    const vid = videoRef.current;
    if (!vid) {
      return () => window.cancelAnimationFrame(raf);
    }

    // Play natively at 1.0x — audio is already studio-mastered and gently slowed in-file
    vid.playbackRate = PLAYBACK_RATE;
    vid.defaultPlaybackRate = PLAYBACK_RATE;
    vid.volume = 0.95;
    vid.muted = false;

    const startPlayback = async () => {
      try {
        await vid.play();
        setMuted(false);
        setPaused(false);
      } catch {
        // Fallback to muted autoplay if browser blocks unmuted playback
        try {
          vid.muted = true;
          setMuted(true);
          await vid.play();
          setPaused(false);
        } catch {
          setPaused(true);
        }
      }
    };

    startPlayback();

    const handleTimeUpdate = () => {
      if (vid.duration && Number.isFinite(vid.duration)) {
        setProgress(Math.min(1, vid.currentTime / vid.duration));
      }
    };

    const handleEnded = () => {
      triggerExit();
    };

    const handleError = () => {
      triggerExit();
    };

    vid.addEventListener('timeupdate', handleTimeUpdate);
    vid.addEventListener('ended', handleEnded);
    vid.addEventListener('error', handleError);

    return () => {
      window.cancelAnimationFrame(raf);
      vid.removeEventListener('timeupdate', handleTimeUpdate);
      vid.removeEventListener('ended', handleEnded);
      vid.removeEventListener('error', handleError);
    };
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.playbackRate = PLAYBACK_RATE;
      vid.play().then(() => setPaused(false)).catch(() => {});
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !muted;
    vid.muted = nextMuted;
    if (!nextMuted && vid.volume < 0.8) {
      vid.volume = 0.9;
    }
    setMuted(nextMuted);
  };

  return (
    <section
      aria-label="Monaco Luxe Hotel Cinematic Preview"
      style={{
        opacity: exiting ? 0 : entered ? 1 : 0,
        transform: exiting ? 'scale(1.03)' : entered ? 'scale(1)' : 'scale(0.97)',
        transitionProperty: 'opacity, transform',
        transitionDuration: exiting ? '780ms' : '900ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full bg-[#060A08] text-[#F7F6F2] overflow-hidden flex flex-col justify-between py-4 sm:py-6 px-4 sm:px-8 lg:px-12 select-none"
    >
      {/* Ambient Radial Emerald-Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,156,83,0.14)_0%,rgba(6,10,8,0.95)_70%)] animate-ambient-breath"
      />

      {/* Top Crest & Controls */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, -14px, 0)',
          transition:
            'opacity 700ms cubic-bezier(0.16,1,0.3,1) 120ms, transform 700ms cubic-bezier(0.16,1,0.3,1) 120ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between gap-4 shrink-0"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C69C53]/60 bg-[#F7F6F2] shrink-0 shadow-md">
            <img
              src={HOTEL_INFO.logoImage}
              alt={HOTEL_INFO.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="block text-[10px] sm:text-xs text-[#C69C53] tracking-widest font-medium">
              Hotel Preview
            </span>
            <span className="font-display text-lg sm:text-xl font-semibold text-[#F7F6F2] leading-none">
              {HOTEL_INFO.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute preview audio' : 'Mute preview audio'}
            className="inline-flex items-center justify-center w-9 h-9 bg-[#101814]/90 text-[#F7F6F2]/85 border border-[#C69C53]/30 rounded-md hover:border-[#C69C53]/75 hover:text-[#C69C53] transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={paused ? 'Play preview' : 'Pause preview'}
            className="inline-flex items-center justify-center w-9 h-9 bg-[#101814]/90 text-[#F7F6F2]/85 border border-[#C69C53]/30 rounded-md hover:border-[#C69C53]/75 hover:text-[#C69C53] transition-colors cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          <MagneticButton
            type="button"
            onClick={triggerExit}
            className="group inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C69C53] text-[#0A100D] rounded-md hover:bg-[#DFC080] transition-colors cursor-pointer sheen-sweep relative overflow-hidden"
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
          style={{
            clipPath:
              entered && !exiting
                ? 'inset(0% 0% 0% 0% round 1rem)'
                : 'inset(10% 10% 10% 10% round 1rem)',
            opacity: entered && !exiting ? 1 : 0.25,
            transition: 'clip-path 1050ms cubic-bezier(0.16, 1, 0.3, 1), opacity 800ms ease',
          }}
          className="relative w-full max-w-4xl max-h-[72dvh] aspect-[9/14] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-[#C69C53]/45 bg-[#0A100D] shadow-[0_32px_100px_rgba(0,0,0,0.92),0_0_55px_rgba(198,156,83,0.14)]"
        >
          <video
            ref={videoRef}
            src={HOTEL_INFO.introVideo}
            playsInline
            preload="auto"
            className="w-full h-full object-cover animate-cinema-drift"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A08]/85 via-transparent to-[#060A08]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-xl border border-[#C69C53]/22"
          />

          {/* Bottom Caption & Progress Line */}
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 z-10">
            <p className="text-xs font-medium text-[#C69C53] tracking-wide">
              Welcome to {HOTEL_INFO.district}
            </p>
            <h2
              className="font-display font-semibold text-[#F7F6F2] mt-1 leading-[1.08]"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {HOTEL_INFO.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#F7F6F2]/80 mt-1.5">
              {HOTEL_INFO.streetAddress} · {HOTEL_INFO.state}
            </p>

            <div className="mt-4 w-full h-[2.5px] bg-white/20 rounded-full overflow-hidden">
              <div
                style={{ transform: `scaleX(${progress.toFixed(4)})` }}
                className="origin-left w-full h-full bg-gradient-to-r from-[#C69C53] via-[#F7E0A0] to-[#C69C53] will-change-transform"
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
          transition:
            'opacity 700ms cubic-bezier(0.16,1,0.3,1) 240ms, transform 700ms cubic-bezier(0.16,1,0.3,1) 240ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between text-[11px] sm:text-xs text-[#F7F6F2]/60 shrink-0"
      >
        <span>Slow-motion architectural preview · Enters automatically when finished.</span>
        <span className="hidden sm:inline text-[#C69C53]/85">{HOTEL_INFO.tagline}</span>
      </div>
    </section>
  );
}
