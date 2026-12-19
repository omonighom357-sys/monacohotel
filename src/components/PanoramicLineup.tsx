import { useRef, MouseEvent as ReactMouseEvent } from 'react';
import {
  ArrowDownUp,
  ArrowRight,
  BedDouble,
  Wind,
  Tv,
  Car,
  ShieldCheck,
  Sparkles,
  Wifi,
  Clock,
} from 'lucide-react';
import { HOTEL_INFO, HOTEL_SPACES, HotelSuite, formatNaira } from '../data/hotelData';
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
  { icon: BedDouble, label: 'Emerald & Walnut Suites' },
  { icon: Wind, label: 'Split Inverter AC' },
  { icon: Wifi, label: 'High-Speed Connectivity' },
  { icon: Tv, label: 'Smart In-Room TV' },
];

const AMENITY_ROW_BOTTOM = [
  { icon: Car, label: 'Paved Courtyard Parking' },
  { icon: Sparkles, label: 'Daily Housekeeping' },
  { icon: Clock, label: '24-Hour Front Desk' },
  { icon: ShieldCheck, label: 'Gated Ekete Inland Grounds' },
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
      className="w-full bg-[#F7F6F2] text-[#0A100D] py-20 lg:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#0A100D]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0A100D]/10">
          <div>
            <RevealOnScroll variant="fade-left" durationMs={700}>
              <p className="text-xs text-[#8F6A2E] font-medium tracking-wide">
                Curated Spaces · {HOTEL_INFO.name}
              </p>
            </RevealOnScroll>
            <AnimatedText
              as="h2"
              text="Five signature spaces of Monaco Luxe Hotel in one glance."
              className="font-display font-semibold tracking-tight text-[#0A100D] mt-2 leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)', textWrap: 'balance' }}
              staggerMs={38}
            />
          </div>

          <RevealOnScroll variant="fade-right" delayMs={120}>
            <MagneticButton
              type="button"
              onClick={onReverseFlow}
              className="group inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-white text-[#0A100D] border border-[#0A100D]/15 rounded-lg hover:border-[#0A100D]/50 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <ArrowDownUp
                className="w-3.5 h-3.5 text-[#8F6A2E] transition-transform duration-300 group-hover:rotate-180"
                aria-hidden="true"
              />
              <span>
                {flowDirection === 'down'
                  ? 'Return Upward to Doors'
                  : 'Continue to Concierge'}
              </span>
            </MagneticButton>
          </RevealOnScroll>
        </div>

        {/* 5 Real Spaces Grid */}
        <div className="group/runway mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOTEL_SPACES.map((space, idx) => {
            const isSelected = space.id === selectedSuiteId;
            const parallaxClass =
              idx % 2 === 0 ? 'scroll-parallax-even' : 'scroll-parallax-odd';
            const revealVariant =
              idx % 3 === 0 ? 'clip-left' : idx % 3 === 1 ? 'clip-up' : 'clip-right';
            return (
              <div key={space.id} className={parallaxClass}>
                <RevealOnScroll
                  variant={revealVariant}
                  delayMs={idx * 75}
                  durationMs={880}
                  className="h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelectSuite(space)}
                    onMouseMove={handleCardMove}
                    className={`card-spotlight group w-full h-full text-left rounded-2xl overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col bg-white group-hover/runway:opacity-80 hover:!opacity-100 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(10,16,13,0.12)] ${
                      isSelected
                        ? 'border-[#0A100D] shadow-md'
                        : 'border-[#0A100D]/12 hover:border-[#C69C53]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#142019]">
                      <ResilientImage
                        src={space.image}
                        alt={space.name}
                        title={space.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 font-mono-tabular text-[11px] text-[#F7F6F2]/92">
                        {space.code} · {space.category}
                      </span>
                      {space.bookable && (
                        <span className="absolute bottom-3 right-4 font-mono-tabular text-xs font-semibold text-[#F5DC9B]">
                          {formatNaira(space.nightlyRate)}
                        </span>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4 relative z-10">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#0A100D] leading-snug group-hover:text-[#8F6A2E] transition-colors">
                          {space.name}
                        </h3>
                        <p className="text-sm text-[#0A100D]/70 mt-2 leading-relaxed line-clamp-3">
                          {space.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[11px] text-[#0A100D]/65">
                          {space.finishes.map((swatch) => (
                            <span key={swatch.label} className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden="true"
                                className="w-2.5 h-2.5 rounded-full border border-[#0A100D]/15 shrink-0"
                                style={{ backgroundColor: swatch.hex }}
                              />
                              <span>{swatch.label}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#0A100D]/10 flex items-center justify-between text-xs">
                        <span className="font-medium text-[#0A100D]">
                          {space.bookable ? 'Reserve Suite Now' : 'View Residence Details'}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-[#0A100D] text-[#F7F6F2] group-hover:bg-[#C69C53] group-hover:text-[#0A100D] group-hover:scale-110 flex items-center justify-center transition-all duration-300 shrink-0">
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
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

        {/* Dual Opposing-Direction Amenities Ribbon */}
        <RevealOnScroll variant="clip-center" delayMs={140} durationMs={860}>
          <div className="mt-14 marquee-wrapper relative overflow-hidden rounded-xl bg-white border border-[#0A100D]/12 shadow-sm divide-y divide-[#0A100D]/8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent z-10"
            />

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
                        className="w-64 py-3.5 px-5 border-r border-[#0A100D]/10 flex items-center justify-center gap-2.5 shrink-0 group hover:bg-[#F7F6F2] transition-colors"
                      >
                        <Icon
                          className="w-4 h-4 text-[#0A100D]/75 group-hover:text-[#8F6A2E] group-hover:scale-110 transition-all duration-300 shrink-0"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-[#0A100D]/80 whitespace-nowrap">
                          {item.label}
                        </span>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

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
                      className="w-64 py-3.5 px-5 border-r border-[#0A100D]/10 flex items-center justify-center gap-2.5 shrink-0 group hover:bg-[#F7F6F2] transition-colors"
                    >
                      <Icon
                        className="w-4 h-4 text-[#0A100D]/75 group-hover:text-[#8F6A2E] group-hover:scale-110 transition-all duration-300 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-[#0A100D]/80 whitespace-nowrap">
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
