import { useState, useEffect, useRef, MouseEvent as ReactMouseEvent } from 'react';
import { ArrowDown, Lock, LockOpen } from 'lucide-react';
import { HOTEL_INFO, HOTEL_SPACES, HotelSuite, formatNaira } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion, useScrollCSSVars } from '../hooks/useScrollMotion';

interface DoubleDoorPortalProps {
  id: string;
  isOpen: boolean;
  isLockedGate?: boolean;
  onUnlockComplete?: () => void;
  onToggleOpen: (open: boolean) => void;
  selectedSuiteId: string;
  onSelectSuite: (suite: HotelSuite) => void;
  onExploreDirection: () => void;
}

export function DoubleDoorPortal({
  id,
  isOpen,
  isLockedGate = false,
  onUnlockComplete,
  onToggleOpen,
  selectedSuiteId,
  onSelectSuite,
  onExploreDirection,
}: DoubleDoorPortalProps) {
  const [unlockPhase, setUnlockPhase] = useState<'locked' | 'unlatching' | 'open'>(
    isOpen ? 'open' : 'locked'
  );
  const [seamFlareActive, setSeamFlareActive] = useState(false);
  const [alcoveRevealed, setAlcoveRevealed] = useState(isOpen);

  const sectionRef = useRef<HTMLElement>(null);
  const medallionWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useScrollCSSVars(sectionRef, isOpen);

  useEffect(() => {
    if (isOpen && unlockPhase === 'locked') {
      setUnlockPhase('open');
    } else if (!isOpen && unlockPhase !== 'locked') {
      setUnlockPhase('locked');
      setAlcoveRevealed(false);
    }
  }, [isOpen, unlockPhase]);

  useEffect(() => {
    if (unlockPhase === 'open') {
      const t = window.setTimeout(() => setAlcoveRevealed(true), 120);
      return () => window.clearTimeout(t);
    } else {
      setAlcoveRevealed(false);
    }
  }, [unlockPhase]);

  const handleOpenSequence = () => {
    if (unlockPhase !== 'locked') return;

    // Phase 1: Lift the brass padlock shackle & flare the golden seam light
    setUnlockPhase('unlatching');
    setSeamFlareActive(true);

    // Phase 2: Swing the 3D emerald double doors wide open
    window.setTimeout(() => {
      setUnlockPhase('open');
      onToggleOpen(true);
    }, 520);

    // Phase 3: Launch the slow-motion Monaco cinema video preview
    if (onUnlockComplete) {
      window.setTimeout(() => {
        onUnlockComplete();
      }, 1450);
    }

    window.setTimeout(() => {
      setSeamFlareActive(false);
    }, 1250);
  };

  const handleCloseDoors = () => {
    setAlcoveRevealed(false);
    setUnlockPhase('locked');
    onToggleOpen(false);
  };

  const handleDoorPointerMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || doorsVisuallyOpen) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const node = medallionWrapRef.current;
    if (!node) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    node.style.transform = `perspective(1200px) rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg)`;
  };

  const handleDoorPointerLeave = () => {
    if (medallionWrapRef.current) {
      medallionWrapRef.current.style.transform =
        'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const handleCardMove = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  const doorsVisuallyOpen = unlockPhase === 'open';

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative w-full bg-[#070C09] text-[#F7F6F2] overflow-hidden flex flex-col justify-between transition-all duration-700 ${
        isLockedGate && !doorsVisuallyOpen
          ? 'h-[100dvh] py-4 sm:py-6 px-3 sm:px-8 lg:px-12'
          : isLockedGate
            ? 'min-h-[100dvh] py-6 sm:py-10 px-4 sm:px-8 lg:px-12'
            : !doorsVisuallyOpen
              ? 'h-[92dvh] min-h-[560px] py-10 px-4 sm:px-8 lg:px-12 border-y border-white/10'
              : 'min-h-[90vh] py-14 sm:py-20 px-4 sm:px-8 lg:px-12 border-y border-white/10'
      }`}
    >
      {/* Subtle Ambient Gold-Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,156,83,0.12)_0%,rgba(10,18,14,0)_65%)] animate-ambient-breath"
      />

      {doorsVisuallyOpen && (
        <div className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-end shrink-0 animate-luxury-fade">
          <MagneticButton
            type="button"
            onClick={handleCloseDoors}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F7F6F2] bg-[#121C17] border border-[#C69C53]/30 rounded-md hover:border-[#C69C53]/70 hover:text-[#C69C53] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69C53]"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Close & Lock Doors</span>
          </MagneticButton>
        </div>
      )}

      {/* Center 3D Double-Door Stage */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-3 sm:my-6 flex-1 min-h-0 flex items-center justify-center">
        <div
          onMouseMove={handleDoorPointerMove}
          onMouseLeave={handleDoorPointerLeave}
          className={`door-stage relative w-full ${
            doorsVisuallyOpen
              ? 'min-h-[540px] lg:min-h-[600px]'
              : 'h-full max-h-[680px]'
          } rounded-2xl border border-[#C69C53]/30 bg-[#0E1712] shadow-[0_32px_90px_rgba(0,0,0,0.88)] overflow-hidden ${
            doorsVisuallyOpen ? 'doors-open' : ''
          }`}
        >
          {/* Interior Illuminated Five-Space Alcove (Revealed behind swinging emerald doors) */}
          <div
            className={`${
              doorsVisuallyOpen
                ? 'relative opacity-100 min-h-[540px] lg:min-h-[600px]'
                : 'absolute inset-0 overflow-hidden opacity-0 pointer-events-none'
            } z-0 w-full h-full p-6 sm:p-10 flex flex-col justify-between transition-opacity duration-500 bg-[radial-gradient(circle_at_top,rgba(198,156,83,0.16),transparent_58%),linear-gradient(180deg,#1F2E24_0%,#111B15_58%,#0A100D_100%)]`}
          >
            <div
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                opacity: alcoveRevealed ? 1 : 0,
                transform: alcoveRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-[#C69C53]/65 bg-[#F7F6F2] shrink-0 shadow-md">
                  <img
                    src={HOTEL_INFO.logoImage}
                    alt={HOTEL_INFO.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs text-[#C69C53] font-medium tracking-wide">
                    Complete Hotel Archive
                  </p>
                  <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#F7F6F2] mt-0.5">
                    Five Real Spaces of {HOTEL_INFO.name}
                  </h2>
                </div>
              </div>
              <p className="text-sm text-[#F7F6F2]/75 max-w-sm">
                Choose any suite to book immediately, or step downward through our architectural guest journey.
              </p>
            </div>

            {/* 5 Real Spaces Grid */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 my-6 will-change-transform"
              style={{
                transform: reducedMotion
                  ? undefined
                  : 'translate3d(0, calc(var(--scroll-center, 0) * -8px), 0)',
              }}
            >
              {HOTEL_SPACES.map((space, idx) => {
                const isSelected = space.id === selectedSuiteId;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => onSelectSuite(space)}
                    onMouseMove={handleCardMove}
                    style={{
                      transitionDelay: alcoveRevealed ? `${120 + idx * 65}ms` : '0ms',
                      opacity: alcoveRevealed ? 1 : 0,
                      transform: alcoveRevealed
                        ? 'translate3d(0, 0, 0) scale(1)'
                        : 'translate3d(0, 26px, 0) scale(0.96)',
                      clipPath: alcoveRevealed
                        ? 'inset(0% 0% 0% 0%)'
                        : 'inset(14% 0% 0% 0%)',
                    }}
                    className={`card-spotlight group text-left rounded-xl overflow-hidden border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col bg-[#0C1410]/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69C53] ${
                      isSelected
                        ? 'border-[#C69C53] -translate-y-1 shadow-[0_14px_34px_rgba(198,156,83,0.18)]'
                        : 'border-white/12 hover:border-[#C69C53]/70 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(0,0,0,0.58)]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#16221B]">
                      <ResilientImage
                        src={space.image}
                        alt={space.name}
                        title={space.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <span className="absolute bottom-2.5 left-3.5 text-[11px] font-mono-tabular text-[#F7F6F2]/92">
                        {space.code}
                      </span>
                      {space.bookable && (
                        <span className="absolute bottom-2.5 right-3.5 text-[11px] font-mono-tabular font-medium text-[#F5DC9B]">
                          {formatNaira(space.nightlyRate)}
                        </span>
                      )}
                    </div>
                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2 relative z-10">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F7F6F2] leading-snug group-hover:text-[#C69C53] transition-colors">
                          {space.name}
                        </h3>
                        <p className="text-xs text-[#F7F6F2]/65 mt-1 leading-relaxed line-clamp-2">
                          {space.tagline}
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-[#F7F6F2]/60">{space.bedType}</span>
                        <span className="text-[#C69C53] font-medium transition-transform duration-300 group-hover:translate-x-0.5">
                          {space.bookable ? 'Book This Room' : 'Explore Grounds'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Illuminated Baseline */}
            <div
              className="pt-4 border-t border-[#C69C53]/25 flex flex-wrap items-center justify-between gap-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transitionDelay: alcoveRevealed ? '440ms' : '0ms',
                opacity: alcoveRevealed ? 1 : 0,
                transform: alcoveRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
              }}
            >
              <div className="text-xs text-[#F7F6F2]/70">
                <span>Check-in {HOTEL_INFO.checkIn}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Check-out {HOTEL_INFO.checkOut}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{HOTEL_INFO.district}</span>
              </div>
              <MagneticButton
                type="button"
                onClick={onExploreDirection}
                className="group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C69C53] text-[#0A100D] rounded-md hover:bg-[#DFC080] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F6F2] relative overflow-hidden sheen-sweep"
              >
                <span>Explore Monaco Luxe</span>
                <ArrowDown
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>
            </div>
          </div>

          {/* 3D Emerald & Brushed Brass Double Door Leaves Overlay */}
          <div
            className={`absolute inset-0 z-20 flex ${
              doorsVisuallyOpen ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            {/* Left Emerald Door Leaf */}
            <div className="door-leaf-left relative w-1/2 h-full bg-gradient-to-br from-[#14231B] via-[#0D1712] to-[#060A08] border-r border-black/90 flex items-center justify-end pr-3 sm:pr-12 shadow-[inset_-18px_0_40px_rgba(0,0,0,0.65)]">
              <div className="absolute inset-3 sm:inset-7 border border-[#C69C53]/30 pointer-events-none rounded-sm" />
              <div className="absolute inset-6 sm:inset-12 border border-[#C69C53]/14 pointer-events-none rounded-sm" />
              <div className="absolute inset-x-6 sm:inset-x-12 top-1/3 h-px bg-[#C69C53]/12 pointer-events-none" />
              <div className="absolute inset-x-6 sm:inset-x-12 bottom-1/3 h-px bg-[#C69C53]/12 pointer-events-none" />

              {/* Vertical Brushed Brass Door Pull (Left) */}
              <div className="relative z-10 flex items-center mr-16 sm:mr-24">
                <div className="w-2 sm:w-3 h-28 sm:h-52 rounded-full bg-gradient-to-b from-[#F5E0A8] via-[#C69C53] to-[#7D5E26] shadow-[0_10px_28px_rgba(0,0,0,0.75)] border border-[#FFF2C9]/40" />
              </div>
            </div>

            {/* Right Emerald Door Leaf */}
            <div className="door-leaf-right relative w-1/2 h-full bg-gradient-to-bl from-[#14231B] via-[#0D1712] to-[#060A08] border-l border-[#C69C53]/15 flex items-center justify-start pl-3 sm:pl-12 shadow-[inset_18px_0_40px_rgba(0,0,0,0.65)]">
              <div className="absolute inset-3 sm:inset-7 border border-[#C69C53]/30 pointer-events-none rounded-sm" />
              <div className="absolute inset-6 sm:inset-12 border border-[#C69C53]/14 pointer-events-none rounded-sm" />
              <div className="absolute inset-x-6 sm:inset-x-12 top-1/3 h-px bg-[#C69C53]/12 pointer-events-none" />
              <div className="absolute inset-x-6 sm:inset-x-12 bottom-1/3 h-px bg-[#C69C53]/12 pointer-events-none" />

              {/* Vertical Brushed Brass Door Pull (Right) */}
              <div className="relative z-10 flex items-center ml-16 sm:ml-24">
                <div className="w-2 sm:w-3 h-28 sm:h-52 rounded-full bg-gradient-to-b from-[#F5E0A8] via-[#C69C53] to-[#7D5E26] shadow-[0_10px_28px_rgba(0,0,0,0.75)] border border-[#FFF2C9]/40" />
              </div>
            </div>

            {/* Golden Seam Flare During Unlock */}
            {seamFlareActive && (
              <div
                aria-hidden="true"
                className="animate-seam-flare absolute inset-y-0 left-1/2 -translate-x-1/2 w-2.5 bg-gradient-to-r from-transparent via-[#FFE8A3] to-transparent blur-[2px] z-30 pointer-events-none"
              />
            )}

            {/* Centered Monaco Luxe Hotel Crest Padlock & "Open Door" Button */}
            {!doorsVisuallyOpen && (
              <div
                ref={medallionWrapRef}
                className={`absolute inset-0 z-30 flex flex-col items-center justify-center px-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                  unlockPhase === 'unlatching' ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
                }`}
              >
                <button
                  type="button"
                  onClick={handleOpenSequence}
                  aria-label="Unlock Monaco Luxe Hotel Door"
                  className={`group relative flex flex-col items-center cursor-pointer focus-visible:outline-none ${
                    unlockPhase === 'unlatching' ? 'padlock-unlocked' : ''
                  }`}
                >
                  {/* Brass Padlock Shackle Arch */}
                  <svg
                    viewBox="0 0 120 72"
                    className="padlock-shackle w-20 sm:w-28 h-12 sm:h-16 -mb-4 sm:-mb-5 drop-shadow-[0_10px_18px_rgba(0,0,0,0.78)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`brass-shackle-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF0BD" />
                        <stop offset="45%" stopColor="#C69C53" />
                        <stop offset="100%" stopColor="#7C5E26" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 28 70 L 28 40 C 28 18, 92 18, 92 40 L 92 70"
                      fill="none"
                      stroke={`url(#brass-shackle-${id})`}
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Circular Gold-Beveled Padlock Body Housing Official Monaco Luxe Crest */}
                  <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full p-1.5 sm:p-2 bg-gradient-to-br from-[#F7E0A0] via-[#C69C53] to-[#7B5D25] shadow-[0_20px_60px_rgba(0,0,0,0.88),0_0_40px_rgba(198,156,83,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-[#C69C53]/30 animate-brass-orbit"
                    />
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[#F7F6F2] sheen-sweep flex items-center justify-center">
                      <img
                        src={HOTEL_INFO.logoImage}
                        alt={HOTEL_INFO.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </button>

                {/* "Open Door" Button Directly Below Centered Logo */}
                <MagneticButton
                  type="button"
                  onClick={handleOpenSequence}
                  strength={0.28}
                  className="mt-5 sm:mt-7 group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-3 text-sm font-semibold tracking-wider bg-gradient-to-b from-[#E1C17D] to-[#B68F48] text-[#0A100D] rounded-lg shadow-[0_14px_35px_rgba(0,0,0,0.7)] border border-[#FFF1C6]/50 hover:from-[#ECCF91] hover:to-[#C69C53] transition-all duration-300 cursor-pointer sheen-sweep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69C53]"
                >
                  <LockOpen
                    className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>Open Door</span>
                </MagneticButton>

                <p className="mt-3 text-[11px] sm:text-xs text-[#F7F6F2]/70 text-center max-w-xs">
                  Tap the crest padlock or Open Door to enter {HOTEL_INFO.name}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Cue */}
      <div className="relative z-20 max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 text-[11px] sm:text-xs text-[#F7F6F2]/60 shrink-0">
        <span className="truncate">
          {isLockedGate
            ? 'Private access · Unlock the grand entrance doors above to enter.'
            : 'Scroll down to explore the suites, architecture, and direct booking desk.'}
        </span>

        {!isLockedGate && (
          <button
            type="button"
            onClick={onExploreDirection}
            className="group inline-flex items-center gap-1.5 text-[#C69C53] hover:text-[#E7CA88] transition-colors font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Suites</span>
            <ArrowDown
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </section>
  );
}
