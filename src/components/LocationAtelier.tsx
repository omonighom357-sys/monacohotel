import { useState, useRef, FormEvent } from 'react';
import { MapPin, Clock, ShieldCheck, ExternalLink, CheckCircle2 } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';
import { AnimatedText } from './AnimatedText';
import { MagneticAnchor, MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion, useScrollCSSVars } from '../hooks/useScrollMotion';

export function LocationAtelier() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useScrollCSSVars(sectionRef, true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Please enter your name and phone number or email.');
      return;
    }
    if (contact.trim().length < 6) {
      setError('Please enter a valid phone number or email address.');
      return;
    }
    setError('');
    const code = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  return (
    <section
      ref={sectionRef}
      id="location"
      className="w-full bg-[#F7F5F0] text-[#0B1210] py-20 lg:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#0B1210]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Real Exterior Photography with Clip-Path Reveal, Scroll Parallax & Corner Placard */}
          <RevealOnScroll
            variant="clip-left"
            durationMs={960}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            <div className="group relative rounded-2xl overflow-hidden border border-[#0B1210]/10 bg-[#14201C] aspect-square sm:aspect-[4/3] lg:h-full min-h-[400px] shadow-[0_22px_55px_rgba(11,18,16,0.12)]">
              <div
                className="w-full h-full will-change-transform"
                style={{
                  transform: reducedMotion
                    ? undefined
                    : 'translate3d(0, calc(var(--scroll-center, 0) * -18px), 0) scale(1.07)',
                }}
              >
                <div className="w-full h-full animate-ken-burns">
                  <ResilientImage
                    src="/assets/aistudio/images__38__1126c478.jpeg"
                    alt="Monaco Luxe Hotel exterior at 5 Eseoghene Street, Ekete Inland, Ovwian"
                    title="Monaco Luxe Hotel Courtyard"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/25 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-[#F7F5F0] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="block text-xs text-[#C69C53] font-medium">
                    Ekete Inland · Ovwian · Delta State
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                    {HOTEL_INFO.streetAddress}
                  </h2>
                  <p className="text-xs text-[#F7F5F0]/80 mt-1">
                    {HOTEL_INFO.locality}
                  </p>
                </div>

                <MagneticAnchor
                  href={HOTEL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#F7F5F0] text-[#0B1210] rounded-md hover:bg-[#C69C53] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Directions</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </MagneticAnchor>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right: Arrival Information & Concierge Desk */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <RevealOnScroll variant="fade-right" durationMs={700}>
                <p className="text-xs text-[#8C6A2E] font-medium tracking-wide">
                  Location & Concierge
                </p>
              </RevealOnScroll>

              <AnimatedText
                as="h2"
                text="Quietly positioned in Ekete Inland, minutes from Warri & Udu."
                className="font-display font-semibold tracking-tight text-[#0B1210] mt-2 leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', textWrap: 'balance' }}
                staggerMs={38}
              />

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-[#0B1210]/10">
                <RevealOnScroll variant="fade-up" delayMs={60} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#0B1210]/60">
                      <MapPin
                        className="w-3.5 h-3.5 text-[#8C6A2E] transition-transform duration-300 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>Address</span>
                    </div>
                    <p className="text-sm font-medium text-[#0B1210] mt-1">
                      5 Eseoghene St, behind License Office
                    </p>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll variant="fade-up" delayMs={140} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#0B1210]/60">
                      <Clock
                        className="w-3.5 h-3.5 text-[#8C6A2E] transition-transform duration-300 group-hover:rotate-12"
                        aria-hidden="true"
                      />
                      <span>Check-in / Out</span>
                    </div>
                    <p className="font-mono-tabular text-sm font-medium text-[#0B1210] mt-1">
                      {HOTEL_INFO.checkIn} / {HOTEL_INFO.checkOut}
                    </p>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll variant="fade-up" delayMs={220} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#0B1210]/60">
                      <ShieldCheck
                        className="w-3.5 h-3.5 text-[#8C6A2E] transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>Compound</span>
                    </div>
                    <p className="text-sm font-medium text-[#0B1210] mt-1">
                      24/7 Gated Parking & Power
                    </p>
                  </div>
                </RevealOnScroll>
              </div>
            </div>

            {/* Direct Concierge Desk Form */}
            <RevealOnScroll variant="scale-reveal" delayMs={160} durationMs={860}>
              <div className="bg-white border border-[#0B1210]/10 rounded-xl p-6 sm:p-7 shadow-[0_14px_35px_rgba(11,18,16,0.05)] transition-shadow duration-500 hover:shadow-[0_20px_48px_rgba(11,18,16,0.08)]">
                {submittedRef ? (
                  <div className="py-6 space-y-3 animate-metric-swap">
                    <div className="flex items-center gap-2.5 text-[#0B1210]">
                      <CheckCircle2 className="w-5 h-5 text-[#1E6B4B]" aria-hidden="true" />
                      <h3 className="font-display text-2xl font-semibold">
                        Concierge Request Received
                      </h3>
                    </div>
                    <p className="text-sm text-[#0B1210]/75">
                      Reference{' '}
                      <span className="font-mono-tabular font-semibold text-[#0B1210]">
                        {submittedRef}
                      </span>{' '}
                      has been logged for {name}. Our Ekete Inland front desk will respond shortly via {contact}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setName('');
                        setContact('');
                        setMessage('');
                      }}
                      className="mt-2 px-4 py-2 text-xs font-medium bg-[#0B1210] text-[#F7F5F0] rounded-md hover:bg-[#192823] transition-all duration-200 active:scale-[0.98] cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-[#0B1210]">
                        Message the Front Desk
                      </h3>
                      <span className="text-xs text-[#0B1210]/55">Same-day reply</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="concierge-name"
                          className="block text-xs font-medium text-[#0B1210]/75 mb-1"
                        >
                          Your Name
                        </label>
                        <input
                          id="concierge-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Chinedu Okafor"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#0B1210]/15 rounded-lg text-[#0B1210] placeholder:text-[#0B1210]/40 focus:outline-none focus:border-[#0B1210] focus:bg-white transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="concierge-contact"
                          className="block text-xs font-medium text-[#0B1210]/75 mb-1"
                        >
                          Phone or Email
                        </label>
                        <input
                          id="concierge-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="+234 800 ... or email"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#0B1210]/15 rounded-lg text-[#0B1210] placeholder:text-[#0B1210]/40 focus:outline-none focus:border-[#0B1210] focus:bg-white transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-note"
                        className="block text-xs font-medium text-[#0B1210]/75 mb-1"
                      >
                        Inquiry or Special Request
                      </label>
                      <textarea
                        id="concierge-note"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Early check-in, corporate stay rates, airport pickup from Warri..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#0B1210]/15 rounded-lg text-[#0B1210] placeholder:text-[#0B1210]/40 focus:outline-none focus:border-[#0B1210] focus:bg-white transition-all duration-200 resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-[#9B1C1C] animate-metric-swap" role="alert">
                        {error}
                      </p>
                    )}

                    <MagneticButton
                      type="submit"
                      className="relative overflow-hidden sheen-sweep w-full sm:w-auto px-6 py-2.5 text-xs font-semibold bg-[#0B1210] text-[#F7F5F0] rounded-lg hover:bg-[#192823] transition-colors duration-200 active:scale-[0.98] cursor-pointer"
                    >
                      Send Concierge Inquiry
                    </MagneticButton>
                  </form>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
