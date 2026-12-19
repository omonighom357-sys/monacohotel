import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import {
  HOTEL_INFO,
  HOTEL_SPACES,
  HotelSuite,
  JOURNEY_EXTERIOR_STORY,
  JOURNEY_ROOM_STORY,
} from './data/hotelData';
import { DoubleDoorPortal } from './components/DoubleDoorPortal';
import { CinematicIntroVideo } from './components/CinematicIntroVideo';
import { HospitalityJourney } from './components/HospitalityJourney';
import { PanoramicLineup } from './components/PanoramicLineup';
import { LocationAtelier } from './components/LocationAtelier';
import { ReservationDrawer, SavedReservation } from './components/ReservationDrawer';
import { RevealOnScroll } from './components/RevealOnScroll';
import { MagneticButton } from './components/MagneticButton';
import { useDocumentProgressBar } from './hooks/useScrollMotion';

const STORAGE_KEY = 'monaco_luxe_reservation_v1';

const MILESTONES = [
  { id: 'doors-top', label: 'Entrance' },
  { id: 'journey-suite', label: 'Suite' },
  { id: 'panoramic-lineup', label: 'Spaces' },
  { id: 'journey-residence', label: 'Residence' },
  { id: 'concierge', label: 'Concierge' },
];

const NAV_ITEMS = [
  { id: 'journey-suite', label: 'Suite' },
  { id: 'panoramic-lineup', label: 'Spaces' },
  { id: 'journey-residence', label: 'Residence' },
  { id: 'concierge', label: 'Concierge' },
];

export default function App() {
  const [hasEnteredSite, setHasEnteredSite] = useState(false);
  const [showIntroVideo, setShowIntroVideo] = useState(false);
  const [topDoorsOpen, setTopDoorsOpen] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState<HotelSuite>(HOTEL_SPACES[0]);
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(2);
  const [includeBreakfast, setIncludeBreakfast] = useState(false);
  const [includePickup, setIncludePickup] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState('doors-top');
  const [flowDirection, setFlowDirection] = useState<'down' | 'up'>('down');

  const progressBarRef = useRef<HTMLDivElement>(null);
  useDocumentProgressBar(progressBarRef, hasEnteredSite);

  const [savedReservation, setSavedReservation] = useState<SavedReservation | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedReservation) : null;
    } catch {
      return null;
    }
  });

  // Lock page scrolling until the user opens the doors & finishes the intro preview
  useEffect(() => {
    if (!hasEnteredSite) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasEnteredSite]);

  useEffect(() => {
    if (!hasEnteredSite) return;
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastY) > 12) {
        setFlowDirection(currentY >= lastY ? 'down' : 'up');
        lastY = currentY;
      }

      const viewportMid = currentY + window.innerHeight * 0.42;
      for (let i = MILESTONES.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(MILESTONES[i].id);
        if (el && el.offsetTop <= viewportMid) {
          setActiveMilestone(MILESTONES[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasEnteredSite]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleTopDoors = (open: boolean) => {
    setTopDoorsOpen(open);
    if (!open) {
      setShowIntroVideo(false);
      setHasEnteredSite(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleIntroComplete = () => {
    setShowIntroVideo(false);
    setHasEnteredSite(true);
  };

  const handleBookSuite = (suite: HotelSuite) => {
    if (suite.bookable) {
      setSelectedSuite(suite);
      if (guests > suite.maxGuests) {
        setGuests(suite.maxGuests);
      }
      setSavedReservation(null);
      setDrawerOpen(true);
    } else {
      scrollToSection('journey-residence');
    }
  };

  const handleBookSuiteById = (suiteId: string) => {
    const found = HOTEL_SPACES.find((s) => s.id === suiteId);
    if (found) {
      handleBookSuite(found);
    }
  };

  const handleSaveReservation = (reservation: SavedReservation) => {
    setSavedReservation(reservation);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservation));
    } catch {
      // Ignore storage quota issues gracefully
    }
  };

  const handleClearReservation = () => {
    setSavedReservation(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage issues gracefully
    }
  };

  const activeMilestoneIndex = Math.max(
    0,
    MILESTONES.findIndex((m) => m.id === activeMilestone)
  );

  return (
    <div className="min-h-screen bg-[#070C09] text-[#F7F6F2]">
      {/* Top Bar Unlocked Only After Opening the Double Doors */}
      {hasEnteredSite && (
        <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#0A100D]/92 backdrop-blur-md border-b border-white/10 animate-header-entrance">
          <div className="max-w-6xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-8">
            <a
              href="#doors-top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('doors-top');
              }}
              className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden border border-[#C69C53]/65 bg-[#F7F6F2] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                <img
                  src={HOTEL_INFO.logoImage}
                  alt={HOTEL_INFO.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F7F6F2] transition-colors group-hover:text-[#C69C53]">
                {HOTEL_INFO.name}
              </span>
            </a>

            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7 text-xs font-medium text-[#F7F6F2]/75"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeMilestone === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-300 group ${
                      isActive ? 'text-[#C69C53]' : 'hover:text-[#F7F6F2]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#C69C53] origin-left transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="shrink-0">
              <MagneticButton
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="relative overflow-hidden sheen-sweep px-4 py-2 text-xs font-semibold bg-[#C69C53] text-[#0A100D] rounded-md hover:bg-[#DFC080] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F6F2]"
              >
                {savedReservation ? 'View Booking' : 'Book a Stay'}
              </MagneticButton>
            </div>
          </div>

          <div
            ref={progressBarRef}
            aria-hidden="true"
            style={{ transform: 'scaleX(0)' }}
            className="origin-left absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#C69C53]/80 via-[#F5DC9B] to-[#C69C53]/80 will-change-transform pointer-events-none"
          />
        </header>
      )}

      {/* Discreet Desktop Bidirectional Milestone Rail */}
      {hasEnteredSite && (
        <aside
          aria-label="Section Navigator"
          className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 bg-[#0A100D]/84 backdrop-blur-md border border-white/12 rounded-xl px-3.5 py-3.5 animate-luxury-fade"
        >
          <button
            type="button"
            onClick={() => scrollToSection('doors-top')}
            aria-label="Scroll to top entrance doors"
            className="text-[#F7F6F2]/60 hover:text-[#C69C53] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer p-1"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

          <div className="relative flex flex-col items-end gap-2 py-1 pr-3">
            <span
              aria-hidden="true"
              className="absolute right-0.5 top-2 bottom-2 w-px bg-white/10"
            />
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(0, ${activeMilestoneIndex * 24}px, 0)`,
              }}
              className="absolute right-0 top-2 w-[3px] h-4 rounded-full bg-[#C69C53] shadow-[0_0_8px_rgba(198,156,83,0.75)] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            />

            {MILESTONES.map((item) => {
              const active = activeMilestone === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`h-4 flex items-center text-[11px] font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#C69C53] -translate-x-0.5'
                      : 'text-[#F7F6F2]/45 hover:text-[#F7F6F2]/85 hover:-translate-x-0.5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('concierge')}
            aria-label="Scroll to concierge"
            className="text-[#F7F6F2]/60 hover:text-[#C69C53] hover:translate-y-0.5 transition-all duration-200 cursor-pointer p-1"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </aside>
      )}

      {/* Main Content */}
      <main className={hasEnteredSite ? 'pt-16' : ''}>
        {/* 1. Sealed Emerald Double-Door Entrance */}
        <DoubleDoorPortal
          id="doors-top"
          isOpen={topDoorsOpen}
          isLockedGate={!hasEnteredSite}
          onUnlockComplete={() => setShowIntroVideo(true)}
          onToggleOpen={handleToggleTopDoors}
          selectedSuiteId={selectedSuite.id}
          onSelectSuite={(s) => handleBookSuite(s)}
          onExploreDirection={() => scrollToSection('journey-suite')}
        />

        {/* 1b. Slow-Motion Cinematic Monaco Luxe Hotel Video After Doors Open */}
        {showIntroVideo && !hasEnteredSite && (
          <CinematicIntroVideo onComplete={handleIntroComplete} />
        )}

        {/* Website Content Gated Behind "Open Door" */}
        {hasEnteredSite && (
          <>
            <HospitalityJourney
              chapter={JOURNEY_ROOM_STORY}
              onInspectSuite={handleBookSuiteById}
            />

            <PanoramicLineup
              selectedSuiteId={selectedSuite.id}
              onSelectSuite={(s) => handleBookSuite(s)}
              flowDirection={flowDirection}
              onReverseFlow={() =>
                scrollToSection(flowDirection === 'down' ? 'doors-top' : 'concierge')
              }
            />

            <HospitalityJourney
              chapter={JOURNEY_EXTERIOR_STORY}
              reversedLayout
              onInspectSuite={handleBookSuiteById}
            />

            <LocationAtelier onOpenBooking={() => setDrawerOpen(true)} />
          </>
        )}
      </main>

      {/* Quiet Editorial Footer with Official Monaco Luxe Crest */}
      {hasEnteredSite && (
        <footer className="w-full bg-[#0A100D] text-[#F7F6F2]/70 py-12 px-4 sm:px-8 border-t border-white/10 overflow-hidden">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <RevealOnScroll variant="fade-left" durationMs={760}>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C69C53]/65 bg-[#F7F6F2] shrink-0 transition-transform duration-500 group-hover:scale-105">
                  <img
                    src={HOTEL_INFO.logoImage}
                    alt={HOTEL_INFO.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="font-display text-2xl font-semibold text-[#F7F6F2]">
                    {HOTEL_INFO.name}
                  </span>
                  <p className="text-xs text-[#F7F6F2]/60 mt-0.5">
                    {HOTEL_INFO.streetAddress} · {HOTEL_INFO.district}
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-right" delayMs={80} durationMs={760}>
              <div className="flex flex-wrap items-center gap-6 text-xs">
                <button
                  type="button"
                  onClick={() => scrollToSection('doors-top')}
                  className="relative py-1 hover:text-[#C69C53] transition-colors cursor-pointer group"
                >
                  <span>Entrance</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-px bg-[#C69C53] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('panoramic-lineup')}
                  className="relative py-1 hover:text-[#C69C53] transition-colors cursor-pointer group"
                >
                  <span>Spaces</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-px bg-[#C69C53] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('concierge')}
                  className="relative py-1 hover:text-[#C69C53] transition-colors cursor-pointer group"
                >
                  <span>Concierge</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-px bg-[#C69C53] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                </button>
                <MagneticButton
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="text-[#C69C53] hover:text-[#DFC080] font-medium transition-colors cursor-pointer"
                >
                  Book a Stay
                </MagneticButton>
              </div>
            </RevealOnScroll>
          </div>
        </footer>
      )}

      {/* Instant Reservation Drawer */}
      <ReservationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedSuite={selectedSuite}
        nights={nights}
        guests={guests}
        includeBreakfast={includeBreakfast}
        includePickup={includePickup}
        onSelectSuite={(s) => setSelectedSuite(s)}
        onChangeNights={setNights}
        onChangeGuests={setGuests}
        onToggleBreakfast={() => setIncludeBreakfast((v) => !v)}
        onTogglePickup={() => setIncludePickup((v) => !v)}
        savedReservation={savedReservation}
        onConfirmReservation={handleSaveReservation}
        onClearReservation={handleClearReservation}
      />
    </div>
  );
}
