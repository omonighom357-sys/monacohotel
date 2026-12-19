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
import { EliteHotelPreview } from './components/EliteHotelPreview';
import { HospitalityJourney } from './components/HospitalityJourney';
import { PanoramicLineup } from './components/PanoramicLineup';
import { LocationAtelier } from './components/LocationAtelier';
import { ReservationDrawer, SavedReservation } from './components/ReservationDrawer';
import { EliteCrest } from './components/EliteCrest';
import { RevealOnScroll } from './components/RevealOnScroll';
import { MagneticButton } from './components/MagneticButton';
import { useDocumentProgressBar } from './hooks/useScrollMotion';

const STORAGE_KEY = 'elite_hotel_reservation_v1';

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
  const [showPreview, setShowPreview] = useState(false);
  const [topDoorsOpen, setTopDoorsOpen] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState<HotelSuite>(HOTEL_SPACES[0]);
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(2);
  const [earlyCheckIn, setEarlyCheckIn] = useState(false);
  const [lateCheckout, setLateCheckout] = useState(false);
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

  // Lock page scrolling completely until the user clicks "Open Door"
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

  // Track active section and bidirectional scroll direction once inside Elite Hotel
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
      setShowPreview(false);
      setHasEnteredSite(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePreviewComplete = () => {
    setShowPreview(false);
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
    <div className="min-h-screen bg-[#090C0E] text-[#F5F6F7]">
      {/* Top Bar Unlocked Only After Opening the Double Doors */}
      {hasEnteredSite && (
        <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#0E1214]/92 backdrop-blur-md border-b border-white/10 animate-header-entrance">
          <div className="max-w-6xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-8">
            {/* Zone 1: Elite Hotel Crest & Wordmark */}
            <a
              href="#doors-top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('doors-top');
              }}
              className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
            >
              <EliteCrest className="w-9 h-9 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F6F7] transition-colors group-hover:text-[#C9A45C]">
                {HOTEL_INFO.name}
              </span>
            </a>

            {/* Zone 2: 4 Clean Single-Line Nav Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7 text-xs font-medium text-[#F5F6F7]/75"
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
                      isActive ? 'text-[#C9A45C]' : 'hover:text-[#F5F6F7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A45C] origin-left transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: 1 Primary Action */}
            <div className="shrink-0">
              <MagneticButton
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="relative overflow-hidden sheen-sweep px-4 py-2 text-xs font-semibold bg-[#C9A45C] text-[#0E1214] rounded-md hover:bg-[#DEC080] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F6F7]"
              >
                {savedReservation ? 'View Booking' : 'Book a Stay'}
              </MagneticButton>
            </div>
          </div>

          {/* 60fps Document Scroll Progress Hairline */}
          <div
            ref={progressBarRef}
            aria-hidden="true"
            style={{ transform: 'scaleX(0)' }}
            className="origin-left absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#C9A45C]/80 via-[#F5DC9B] to-[#C9A45C]/80 will-change-transform pointer-events-none"
          />
        </header>
      )}

      {/* Discreet Desktop Bidirectional Milestone Rail */}
      {hasEnteredSite && (
        <aside
          aria-label="Section Navigator"
          className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 bg-[#0E1214]/84 backdrop-blur-md border border-white/12 rounded-xl px-3.5 py-3.5 animate-luxury-fade"
        >
          <button
            type="button"
            onClick={() => scrollToSection('doors-top')}
            aria-label="Scroll to top entrance doors"
            className="text-[#F5F6F7]/60 hover:text-[#C9A45C] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer p-1"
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
              className="absolute right-0 top-2 w-[3px] h-4 rounded-full bg-[#C9A45C] shadow-[0_0_8px_rgba(201,164,92,0.75)] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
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
                      ? 'text-[#C9A45C] -translate-x-0.5'
                      : 'text-[#F5F6F7]/45 hover:text-[#F5F6F7]/85 hover:-translate-x-0.5'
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
            className="text-[#F5F6F7]/60 hover:text-[#C9A45C] hover:translate-y-0.5 transition-all duration-200 cursor-pointer p-1"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </aside>
      )}

      {/* Main Content */}
      <main className={hasEnteredSite ? 'pt-16' : ''}>
        {/* 1. Sealed Entrance Gate Until User Clicks "Open Door" */}
        <DoubleDoorPortal
          id="doors-top"
          isOpen={topDoorsOpen}
          isLockedGate={!hasEnteredSite}
          onUnlockComplete={() => setShowPreview(true)}
          onToggleOpen={handleToggleTopDoors}
          selectedSuiteId={selectedSuite.id}
          onSelectSuite={(s) => handleBookSuite(s)}
          onExploreDirection={() => scrollToSection('journey-suite')}
        />

        {/* 1b. Cinematic Elite Hotel Preview Played Immediately After Doors Open */}
        {showPreview && !hasEnteredSite && (
          <EliteHotelPreview onComplete={handlePreviewComplete} />
        )}

        {/* Website Content Strictly Gated Behind "Open Door" */}
        {hasEnteredSite && (
          <>
            {/* 2. Chapter I: Inside the Executive Checkered Suite */}
            <HospitalityJourney
              chapter={JOURNEY_ROOM_STORY}
              onInspectSuite={handleBookSuiteById}
            />

            {/* 3. Panoramic Spaces Showcase + Opposing Amenities Ribbon */}
            <PanoramicLineup
              selectedSuiteId={selectedSuite.id}
              onSelectSuite={(s) => handleBookSuite(s)}
              flowDirection={flowDirection}
              onReverseFlow={() =>
                scrollToSection(flowDirection === 'down' ? 'doors-top' : 'concierge')
              }
            />

            {/* 4. Chapter II: The Slate Residence & Courtyard Exterior */}
            <HospitalityJourney
              chapter={JOURNEY_EXTERIOR_STORY}
              reversedLayout
              onInspectSuite={handleBookSuiteById}
            />

            {/* 5. Concierge & Reservations Desk */}
            <LocationAtelier onOpenBooking={() => setDrawerOpen(true)} />
          </>
        )}
      </main>

      {/* Quiet Editorial Footer with Elite Hotel Crest */}
      {hasEnteredSite && (
        <footer className="w-full bg-[#0E1214] text-[#F5F6F7]/70 py-12 px-4 sm:px-8 border-t border-white/10 overflow-hidden">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <RevealOnScroll variant="fade-left" durationMs={760}>
              <div className="flex items-center gap-4 group">
                <EliteCrest className="w-12 h-12 shrink-0 transition-transform duration-500 group-hover:scale-105" />
                <div>
                  <span className="font-display text-2xl font-semibold text-[#F5F6F7]">
                    {HOTEL_INFO.name}
                  </span>
                  <p className="text-xs text-[#F5F6F7]/60 mt-0.5">
                    {HOTEL_INFO.tagline}
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-right" delayMs={80} durationMs={760}>
              <div className="flex flex-wrap items-center gap-6 text-xs">
                <button
                  type="button"
                  onClick={() => scrollToSection('doors-top')}
                  className="relative py-1 hover:text-[#C9A45C] transition-colors cursor-pointer group"
                >
                  <span>Entrance</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-px bg-[#C9A45C] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('panoramic-lineup')}
                  className="relative py-1 hover:text-[#C9A45C] transition-colors cursor-pointer group"
                >
                  <span>Spaces</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-px bg-[#C9A45C] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('concierge')}
                  className="relative py-1 hover:text-[#C9A45C] transition-colors cursor-pointer group"
                >
                  <span>Concierge</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-px bg-[#C9A45C] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                </button>
                <MagneticButton
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="text-[#C9A45C] hover:text-[#DEC080] font-medium transition-colors cursor-pointer"
                >
                  Book a Stay
                </MagneticButton>
              </div>
            </RevealOnScroll>
          </div>
        </footer>
      )}

      {/* Slide-Over Reservation Drawer */}
      <ReservationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedSuite={selectedSuite}
        nights={nights}
        guests={guests}
        earlyCheckIn={earlyCheckIn}
        lateCheckout={lateCheckout}
        onSelectSuite={(s) => setSelectedSuite(s)}
        onChangeNights={setNights}
        onChangeGuests={setGuests}
        onToggleEarlyCheckIn={() => setEarlyCheckIn((v) => !v)}
        onToggleLateCheckout={() => setLateCheckout((v) => !v)}
        savedReservation={savedReservation}
        onConfirmReservation={handleSaveReservation}
        onClearReservation={handleClearReservation}
      />
    </div>
  );
}
