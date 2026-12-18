import { useRef, MouseEvent as ReactMouseEvent } from 'react';
import {
  ArrowDownUp,
  ArrowRight,
  Zap,
  Wifi,
  Utensils,
  Tv,
  Car,
  Shirt,
  ShieldCheck,
  Plane,
} from 'lucide-react';
import { HOTEL_SPACES, HotelSuite, formatNaira } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';
import { AnimatedText } from './AnimatedText';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion, useScrollCSSVars } from '../hooks/useScrollMotion';

interface PanoramicLineupProps {
  selectedSuiteId: string;
  onSelectSuite: (suite: HotelSuite) => void;
  onReverseFlow: () => void;
  flowDirection: 'down' | 'up';
}

const AMENITY_ROW_TOP = [
  { icon: Zap, label: '24/7 Uninterrupted Power' },
  { icon: Wifi, label: 'High-Speed Fiber Wi-Fi' },
  { icon: Utensils, label: 'In-Suite Dining Service' },
  { icon: Tv, label: 'Smart TV & Climate Control' },
];

const AMENITY_ROW_BOTTOM = [
  { icon: Car, label: 'Gated Courtyard Parking' },
  { icon: Shirt, label: 'Housekeeping & Laundry' },
  { icon: ShieldCheck, label: '24-Hour Front Desk Security' },
  { icon: Plane, label: 'Warri Airport Transfer' },
];

export function PanoramicLineup({
  selectedSuiteId,
  onSelectSuite,
  onReverseFlow,
  flowDirection,
}: PanoramicLineupProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useScrollCSSVars(sectionRef, true);

  const handleCardMove = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  return (
    <section
      ref={sectionRef}
      id="panoramic-lineup"
      className="w-full bg-[#F7F5F0] text-[#0B1210] py-20 lg:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#0B1210]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0B1210]/10">
          <div>
            <RevealOnScroll variant="fade-left" durationMs={700}>
              <p className="text-xs text-[#8C6A2E] font-medium tracking-wide">
                Bidirectional Collection · Monaco Luxe Hotel
              </p>
            </RevealOnScroll>
            <AnimatedText
              as="h2"
              text="Every suite, courtyard, and vantage point in one sweep."
              className="font-display font-semibold tracking-tight text-[#0B1210] mt-2 leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)', textWrap: 'balance' }}
              staggerMs={38}
            />
          </div>

          <RevealOnScroll variant="fade-right" delayMs={120}>
            <MagneticButton
              type="button"
              onClick={onReverseFlow}
              className="group inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-white text-[#0B1210] border border-[#0B1210]/15 rounded-lg hover:border-[#0B1210]/50 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <ArrowDownUp
                className="w-3.5 h-3.5 text-[#8C6A2E] transition-transform duration-300 group-hover:rotate-180"
                aria-hidden="true"
              />
              <span>
                {flowDirection === 'down'
                  ? 'Reverse Upward to Entrance'
                  : 'Continue Downward to Location'}
              </span>
            </MagneticButton>
          </RevealOnScroll>
        </div>

        {/* 5-Column Museum Runway Lineup with Alternating Vertical Scroll Parallax & Clip-Path Reveals */}
        <div className="group/runway mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {HOTEL_SPACES.map((space, idx) => {
            const isSelected = space.id === selectedSuiteId;
            const parallaxClass =
              idx % 2 === 0 ? 'scroll-parallax-even' : 'scroll-parallax-odd';
            return (
              <div key={space.id} className={parallaxClass}>
                <RevealOnScroll
                  variant="clip-up"
                  delayMs={idx * 75}
                  durationMs={880}
                  className="h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelectSuite(space)}
                    onMouseMove={handleCardMove}
                    className={`card-spotlight group w-full h-full text-left rounded-xl overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col bg-white group-hover/runway:opacity-75 hover:!opacity-100 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(11,18,16,0.13)] ${
                      isSelected
                        ? 'border-[#0B1210] shadow-md'
                        : 'border-[#0B1210]/10 hover:border-[#C69C53]'
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#14201C]">
                      <ResilientImage
                        src={space.image}
                        alt={space.name}
                        title={space.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 font-mono-tabular text-[11px] text-[#F7F5F0]/90 transition-transform duration-300 group-hover:translate-x-0.5">
                        {space.code}
                      </span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3 relative z-10">
                      <div>
                        <span className="text-[11px] text-[#0B1210]/55 block">
                          {space.category}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#0B1210] mt-0.5 leading-snug group-hover:text-[#8C6A2E] transition-colors">
                          {space.name}
                        </h3>
                      </div>

                      <div className="pt-3 border-t border-[#0B1210]/10 flex items-center justify-between text-xs">
                        <span className="font-mono-tabular font-medium text-[#0B1210]">
                          {space.bookable ? formatNaira(space.nightlyRate) : 'Architecture'}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#0B1210] text-[#F7F5F0] group-hover:bg-[#C69C53] group-hover:text-[#0B1210] group-hover:scale-110 flex items-center justify-center transition-all duration-300 shrink-0">
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </RevealOnScroll>
              </div>
            );
          })}
        </div>

        {/* Dual Opposing-Direction & Scroll-Reactive Amenities Ribbon */}
        <RevealOnScroll variant="clip-center" delayMs={140} durationMs={860}>
          <div className="mt-14 marquee-wrapper relative overflow-hidden rounded-xl bg-white border border-[#0B1210]/12 shadow-sm divide-y divide-[#0B1210]/8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent z-10"
            />

            {/* Top Track: Leftward Motion + Scroll-Linked Opposing Offset */}
            <div
              className="will-change-transform"
              style={{
                transform: reducedMotion
                  ? undefined
                  : 'translate3d(calc(var(--scroll-center, 0) * -28px), 0, 0)',
              }}
            >
              <div className="animate-marquee">
                {[...AMENITY_ROW_TOP, ...AMENITY_ROW_TOP, ...AMENITY_ROW_TOP, ...AMENITY_ROW_TOP].map(
                  (item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={`top-${item.label}-${idx}`}
                        className="w-60 py-3.5 px-5 border-r border-[#0B1210]/10 flex items-center justify-center gap-2.5 shrink-0 group hover:bg-[#FAF8F4] transition-colors"
                      >
                        <Icon
                          className="w-4 h-4 text-[#0B1210]/75 group-hover:text-[#8C6A2E] group-hover:scale-110 transition-all duration-300 shrink-0"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-[#0B1210]/80 whitespace-nowrap">
                          {item.label}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* Bottom Track: Rightward Motion + Opposing Scroll-Linked Offset */}
            <div
              className="will-change-transform"
              style={{
                transform: reducedMotion
                  ? undefined
                  : 'translate3d(calc(var(--scroll-center, 0) * 28px), 0, 0)',
              }}
            >
              <div className="animate-marquee-reverse">
                {[
                  ...AMENITY_ROW_BOTTOM,
                  ...AMENITY_ROW_BOTTOM,
                  ...AMENITY_ROW_BOTTOM,
                  ...AMENITY_ROW_BOTTOM,
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={`bottom-${item.label}-${idx}`}
                      className="w-60 py-3.5 px-5 border-r border-[#0B1210]/10 flex items-center justify-center gap-2.5 shrink-0 group hover:bg-[#FAF8F4] transition-colors"
                    >
                      <Icon
                        className="w-4 h-4 text-[#0B1210]/75 group-hover:text-[#8C6A2E] group-hover:scale-110 transition-all duration-300 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-[#0B1210]/80 whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
