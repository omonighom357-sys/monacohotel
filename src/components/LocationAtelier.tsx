import { useState, useRef, FormEvent } from 'react';
import { Clock, ShieldCheck, Car, CheckCircle2 } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';
import { AnimatedText } from './AnimatedText';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion, useScrollCSSVars } from '../hooks/useScrollMotion';

interface LocationAtelierProps {
  onOpenBooking: () => void;
}

export function LocationAtelier({ onOpenBooking }: LocationAtelierProps) {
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
    const code = `ELT-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  return (
    <section
      ref={sectionRef}
      id="concierge"
      className="w-full bg-[#F5F6F7] text-[#0E1214] py-20 lg:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#0E1214]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Real Exterior Photography with Clip-Path Reveal & Scroll Parallax */}
          <RevealOnScroll
            variant="clip-left"
            durationMs={960}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            <div className="group relative rounded-2xl overflow-hidden border border-[#0E1214]/10 bg-[#192025] aspect-[4/3] lg:h-full min-h-[380px] shadow-[0_22px_55px_rgba(14,18,20,0.12)]">
              <div
                className="w-full h-full will-change-transform"
                style={{
                  transform: reducedMotion
                    ? undefined
                    : 'translate3d(0, calc(var(--scroll-center, 0) * -16px), 0) scale(1.07)',
                }}
              >
                <div className="w-full h-full animate-ken-burns">
                  <ResilientImage
                    src={HOTEL_INFO.exteriorImage}
                    alt="Elite Hotel exterior with charcoal-grey facade, stone portico, manicured lawn, and paved courtyard"
                    title={HOTEL_INFO.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-[#F5F6F7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="block text-xs text-[#C9A45C] font-medium">
                    Private Compound · {HOTEL_INFO.receptionHours}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                    {HOTEL_INFO.name}
                  </h2>
                  <p className="text-xs text-[#F5F6F7]/80 mt-1">
                    {HOTEL_INFO.tagline}
                  </p>
                </div>

                <MagneticButton
                  type="button"
                  onClick={onOpenBooking}
                  className="px-4 py-2.5 text-xs font-semibold bg-[#F5F6F7] text-[#0E1214] rounded-md hover:bg-[#C9A45C] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book a Stay
                </MagneticButton>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right: Arrival Details & Direct Concierge Desk Form */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <RevealOnScroll variant="fade-right" durationMs={700}>
                <p className="text-xs text-[#8C6D32] font-medium tracking-wide">
                  Reservations & Front Desk
                </p>
              </RevealOnScroll>

              <AnimatedText
                as="h2"
                text="Seamless arrival and attentive reception around the clock."
                className="font-display font-semibold tracking-tight text-[#0E1214] mt-2 leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', textWrap: 'balance' }}
                staggerMs={38}
              />

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-[#0E1214]/10">
                <RevealOnScroll variant="fade-up" delayMs={60} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#0E1214]/60">
                      <Clock
                        className="w-3.5 h-3.5 text-[#8C6D32] transition-transform duration-300 group-hover:rotate-12"
                        aria-hidden="true"
                      />
                      <span>Check-in / Out</span>
                    </div>
                    <p className="font-mono-tabular text-sm font-medium text-[#0E1214] mt-1">
                      {HOTEL_INFO.checkIn} / {HOTEL_INFO.checkOut}
                    </p>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll variant="fade-up" delayMs={140} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#0E1214]/60">
                      <Car
                        className="w-3.5 h-3.5 text-[#8C6D32] transition-transform duration-300 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>Arrival</span>
                    </div>
                    <p className="text-sm font-medium text-[#0E1214] mt-1">
                      Paved Courtyard Parking
                    </p>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll variant="fade-up" delayMs={220} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#0E1214]/60">
                      <ShieldCheck
                        className="w-3.5 h-3.5 text-[#8C6D32] transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>Reception</span>
                    </div>
                    <p className="text-sm font-medium text-[#0E1214] mt-1">
                      24-Hour Front Desk
                    </p>
                  </div>
                </RevealOnScroll>
              </div>
            </div>

            {/* Direct Concierge Desk Form */}
            <RevealOnScroll variant="scale-reveal" delayMs={160} durationMs={860}>
              <div className="bg-white border border-[#0E1214]/10 rounded-xl p-6 sm:p-7 shadow-[0_14px_35px_rgba(14,18,20,0.05)] transition-shadow duration-500 hover:shadow-[0_20px_48px_rgba(14,18,20,0.08)]">
                {submittedRef ? (
                  <div className="py-6 space-y-3 animate-metric-swap">
                    <div className="flex items-center gap-2.5 text-[#0E1214]">
                      <CheckCircle2 className="w-5 h-5 text-[#1F6A4A]" aria-hidden="true" />
                      <h3 className="font-display text-2xl font-semibold">
                        Front Desk Request Received
                      </h3>
                    </div>
                    <p className="text-sm text-[#0E1214]/75">
                      Reference{' '}
                      <span className="font-mono-tabular font-semibold text-[#0E1214]">
                        {submittedRef}
                      </span>{' '}
                      has been recorded for {name}. The Elite Hotel reception desk will reach out via {contact}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setName('');
                        setContact('');
                        setMessage('');
                      }}
                      className="mt-2 px-4 py-2 text-xs font-medium bg-[#0E1214] text-[#F5F6F7] rounded-md hover:bg-[#1E262C] transition-all duration-200 active:scale-[0.98] cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-[#0E1214]">
                        Message Reception
                      </h3>
                      <span className="text-xs text-[#0E1214]/55">Rates & availability</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="concierge-name"
                          className="block text-xs font-medium text-[#0E1214]/75 mb-1"
                        >
                          Your Name
                        </label>
                        <input
                          id="concierge-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F7] border border-[#0E1214]/15 rounded-lg text-[#0E1214] placeholder:text-[#0E1214]/40 focus:outline-none focus:border-[#0E1214] focus:bg-white transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="concierge-contact"
                          className="block text-xs font-medium text-[#0E1214]/75 mb-1"
                        >
                          Phone or Email
                        </label>
                        <input
                          id="concierge-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="Phone number or email"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F7] border border-[#0E1214]/15 rounded-lg text-[#0E1214] placeholder:text-[#0E1214]/40 focus:outline-none focus:border-[#0E1214] focus:bg-white transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-note"
                        className="block text-xs font-medium text-[#0E1214]/75 mb-1"
                      >
                        Inquiry or Special Request
                      </label>
                      <textarea
                        id="concierge-note"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Preferred dates, room inquiries, early check-in..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F7] border border-[#0E1214]/15 rounded-lg text-[#0E1214] placeholder:text-[#0E1214]/40 focus:outline-none focus:border-[#0E1214] focus:bg-white transition-all duration-200 resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-[#9B1C1C] animate-metric-swap" role="alert">
                        {error}
                      </p>
                    )}

                    <MagneticButton
                      type="submit"
                      className="relative overflow-hidden sheen-sweep w-full sm:w-auto px-6 py-2.5 text-xs font-semibold bg-[#0E1214] text-[#F5F6F7] rounded-lg hover:bg-[#1E262C] transition-colors duration-200 active:scale-[0.98] cursor-pointer"
                    >
                      Send Front Desk Inquiry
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
