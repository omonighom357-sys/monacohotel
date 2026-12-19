import { useState, useRef, useEffect, FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import { X, Minus, Plus, CheckCircle2, Calendar, Trash2 } from 'lucide-react';
import {
  ADDON_PRICES,
  HOTEL_INFO,
  HOTEL_SPACES,
  HotelSuite,
  formatNaira,
} from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useScrollMotion';

export interface SavedReservation {
  reference: string;
  suiteId: string;
  suiteName: string;
  checkInDate: string;
  nights: number;
  guests: number;
  includeBreakfast: boolean;
  includePickup: boolean;
  estimatedTotal: number;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  paymentMethod: 'arrival' | 'transfer';
  createdAt: string;
}

interface ReservationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSuite: HotelSuite;
  nights: number;
  guests: number;
  includeBreakfast: boolean;
  includePickup: boolean;
  onSelectSuite: (suite: HotelSuite) => void;
  onChangeNights: (nights: number) => void;
  onChangeGuests: (guests: number) => void;
  onToggleBreakfast: () => void;
  onTogglePickup: () => void;
  savedReservation: SavedReservation | null;
  onConfirmReservation: (reservation: SavedReservation) => void;
  onClearReservation: () => void;
}

export function ReservationDrawer({
  isOpen,
  onClose,
  selectedSuite,
  nights,
  guests,
  includeBreakfast,
  includePickup,
  onSelectSuite,
  onChangeNights,
  onChangeGuests,
  onToggleBreakfast,
  onTogglePickup,
  savedReservation,
  onConfirmReservation,
  onClearReservation,
}: ReservationDrawerProps) {
  const todayIso = new Date().toISOString().split('T')[0];
  const [checkInDate, setCheckInDate] = useState(todayIso);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'arrival' | 'transfer'>('arrival');
  const [formError, setFormError] = useState('');
  const [contentVisible, setContentVisible] = useState(false);

  const keycardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (isOpen) {
      const id = window.requestAnimationFrame(() => setContentVisible(true));
      return () => window.cancelAnimationFrame(id);
    } else {
      setContentVisible(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const bookableSuites = HOTEL_SPACES.filter((s) => s.bookable);
  const activeSuite = selectedSuite.bookable ? selectedSuite : bookableSuites[0];

  const roomSubtotal = activeSuite.nightlyRate * nights;
  const breakfastTotal = includeBreakfast
    ? ADDON_PRICES.breakfastPerGuestPerNight * guests * nights
    : 0;
  const pickupTotal = includePickup ? ADDON_PRICES.warriPickup : 0;
  const estimatedTotal = roomSubtotal + breakfastTotal + pickupTotal;

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Please enter the primary guest full name.');
      return;
    }
    if (guestPhone.trim().length < 7) {
      setFormError('Please provide a reachable phone number.');
      return;
    }
    if (!guestEmail.includes('@') || !guestEmail.includes('.')) {
      setFormError('Please enter a valid email address for your booking slip.');
      return;
    }
    if (checkInDate < todayIso) {
      setFormError('Check-in date cannot be in the past.');
      return;
    }

    setFormError('');
    const reservation: SavedReservation = {
      reference: `MLH-${Math.floor(100000 + Math.random() * 900000)}`,
      suiteId: activeSuite.id,
      suiteName: activeSuite.name,
      checkInDate,
      nights,
      guests,
      includeBreakfast,
      includePickup,
      estimatedTotal,
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      guestEmail: guestEmail.trim(),
      paymentMethod,
      createdAt: new Date().toISOString(),
    };
    onConfirmReservation(reservation);
  };

  const handleKeycardMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !keycardRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = keycardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    keycardRef.current.style.transform = `perspective(1000px) rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 8).toFixed(2)}deg)`;
    const mx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const my = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    keycardRef.current.style.setProperty('--mx', `${mx.toFixed(1)}%`);
    keycardRef.current.style.setProperty('--my', `${my.toFixed(1)}%`);
  };

  const handleKeycardLeave = () => {
    if (keycardRef.current) {
      keycardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const staggerStyle = (delayMs: number): React.CSSProperties =>
    reducedMotion
      ? {}
      : {
          opacity: contentVisible ? 1 : 0,
          transform: contentVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
          transitionProperty: 'opacity, transform',
          transitionDuration: '580ms',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          transitionDelay: `${delayMs}ms`,
        };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/72 backdrop-blur-xs animate-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve your stay at Monaco Luxe Hotel"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-lg h-full bg-[#F7F6F2] text-[#0A100D] shadow-2xl border-l border-[#0A100D]/15 flex flex-col animate-drawer-slide">
        {/* Drawer Header with Official Monaco Luxe Crest */}
        <div className="px-6 py-5 border-b border-[#0A100D]/10 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#C69C53]/60 bg-[#F7F6F2] shrink-0">
              <img
                src={HOTEL_INFO.logoImage}
                alt={HOTEL_INFO.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-xs text-[#8F6A2E] font-medium block">
                {HOTEL_INFO.name}
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0A100D]">
                {savedReservation ? 'Confirmed Stay Pass' : 'Reserve This Suite'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation drawer"
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#0A100D]/15 text-[#0A100D] hover:bg-[#F7F6F2] hover:rotate-90 transition-all duration-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {savedReservation ? (
            <div className="space-y-6">
              {/* Digital Emerald & Gold Keycard Pass */}
              <div
                ref={keycardRef}
                onMouseMove={handleKeycardMove}
                onMouseLeave={handleKeycardLeave}
                style={staggerStyle(60)}
                className="card-spotlight relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A2B22] via-[#0F1914] to-[#070B09] text-[#F7F6F2] p-6 border border-[#C69C53]/40 shadow-xl sheen-sweep transition-transform duration-300 ease-out will-change-transform"
              >
                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C69C53]/65 bg-[#F7F6F2] shrink-0">
                      <img
                        src={HOTEL_INFO.logoImage}
                        alt={HOTEL_INFO.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-[#C69C53] font-medium block">
                        Guest Stay Pass
                      </span>
                      <span className="font-display text-xl font-semibold">
                        {HOTEL_INFO.name}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-[#F7F6F2]/60 block">Reference</span>
                    <span className="font-mono-tabular text-xs font-semibold text-[#C69C53]">
                      {savedReservation.reference}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 pt-4 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#C69C53]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Reservation Request Logged</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#F7F6F2]">
                    {savedReservation.suiteName}
                  </h3>
                </div>
              </div>

              <div
                style={staggerStyle(140)}
                className="bg-white border border-[#0A100D]/12 rounded-xl p-6 space-y-4"
              >
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs text-[#0A100D]/55 block">Guest</span>
                    <span className="font-medium text-[#0A100D]">{savedReservation.guestName}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0A100D]/55 block">Phone</span>
                    <span className="font-mono-tabular font-medium text-[#0A100D]">
                      {savedReservation.guestPhone}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0A100D]/55 block">Check-in</span>
                    <span className="font-mono-tabular font-medium text-[#0A100D]">
                      {savedReservation.checkInDate} · {HOTEL_INFO.checkIn}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0A100D]/55 block">Duration</span>
                    <span className="font-mono-tabular font-medium text-[#0A100D]">
                      {savedReservation.nights} {savedReservation.nights === 1 ? 'Night' : 'Nights'} ·{' '}
                      {savedReservation.guests} {savedReservation.guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0A100D]/10 flex items-center justify-between text-xs text-[#0A100D]/70">
                  <span>
                    {savedReservation.paymentMethod === 'arrival'
                      ? 'Pay on Arrival at Reception'
                      : 'Bank Transfer Confirmed by Desk'}
                  </span>
                  <span className="font-mono-tabular text-sm font-semibold text-[#0A100D]">
                    {formatNaira(savedReservation.estimatedTotal)}
                  </span>
                </div>
              </div>

              <div
                style={staggerStyle(210)}
                className="bg-[#ECEBE4] rounded-xl p-5 text-xs text-[#0A100D]/80 space-y-1.5"
              >
                <p className="font-semibold text-[#0A100D]">Next Step</p>
                <p>
                  Present reference{' '}
                  <span className="font-mono-tabular font-semibold">
                    {savedReservation.reference}
                  </span>{' '}
                  at {HOTEL_INFO.name}, {HOTEL_INFO.streetAddress}, {HOTEL_INFO.district}.
                </p>
                {(savedReservation.includeBreakfast || savedReservation.includePickup) && (
                  <p className="text-[#0A100D]/65">
                    Add-ons included:{' '}
                    {[
                      savedReservation.includeBreakfast && 'Morning Breakfast',
                      savedReservation.includePickup && 'Warri Pickup',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
              </div>

              <div style={staggerStyle(270)} className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClearReservation}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#9B1C1C] bg-white border border-[#9B1C1C]/25 rounded-lg hover:bg-[#FEF2F2] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Modify or Cancel</span>
                </button>
                <MagneticButton
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#0A100D] text-[#F7F6F2] rounded-lg hover:bg-[#192820] active:scale-[0.98] transition-colors cursor-pointer"
                >
                  Done
                </MagneticButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirm} className="space-y-6" noValidate>
              {/* Suite Preview & Switcher */}
              <div
                style={staggerStyle(60)}
                className="bg-white border border-[#0A100D]/10 rounded-xl p-4 flex items-center gap-4 shadow-xs"
              >
                <div className="w-24 h-16 rounded-lg overflow-hidden shrink-0 bg-[#142019]">
                  <ResilientImage
                    key={activeSuite.id}
                    src={activeSuite.image}
                    alt={activeSuite.name}
                    title={activeSuite.name}
                    className="w-full h-full object-cover animate-luxury-fade"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-[#0A100D]/55 block">Selected Suite</span>
                  <select
                    id="drawer-suite-select"
                    value={activeSuite.id}
                    onChange={(e) => {
                      const next = bookableSuites.find((s) => s.id === e.target.value);
                      if (next) onSelectSuite(next);
                    }}
                    className="mt-1 w-full text-sm font-semibold text-[#0A100D] bg-transparent border-b border-[#0A100D]/20 pb-1 focus:outline-none focus:border-[#0A100D] cursor-pointer"
                  >
                    {bookableSuites.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({formatNaira(s.nightlyRate)}/night)
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-[#8F6A2E]">{activeSuite.bedType}</span>
                </div>
              </div>

              {/* Estimated Stay Total */}
              <div
                style={staggerStyle(100)}
                className="bg-white border border-[#0A100D]/10 rounded-xl p-4 flex items-end justify-between"
              >
                <div>
                  <span className="text-xs text-[#0A100D]/55 block">
                    Estimated Stay Total ({nights} {nights === 1 ? 'night' : 'nights'})
                  </span>
                  <span
                    key={estimatedTotal}
                    className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#0A100D] animate-metric-swap block mt-0.5"
                  >
                    {formatNaira(estimatedTotal)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#0A100D]/55 block">Nightly Rate</span>
                  <span className="font-mono-tabular text-xs font-medium text-[#8F6A2E]">
                    {formatNaira(activeSuite.nightlyRate)} / night
                  </span>
                </div>
              </div>

              {/* Dates & Steppers */}
              <div style={staggerStyle(140)} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="checkin-date" className="block text-xs font-medium text-[#0A100D]/75 mb-1">
                    Check-in Date
                  </label>
                  <input
                    id="checkin-date"
                    type="date"
                    min={todayIso}
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono-tabular bg-white border border-[#0A100D]/15 rounded-lg text-[#0A100D] focus:outline-none focus:border-[#0A100D] transition-colors"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#0A100D]/75 mb-1">Nights</span>
                  <div className="flex items-center justify-between px-2.5 py-1.5 bg-white border border-[#0A100D]/15 rounded-lg">
                    <button
                      type="button"
                      onClick={() => onChangeNights(Math.max(1, nights - 1))}
                      disabled={nights <= 1}
                      aria-label="Decrease nights"
                      className="p-1 text-[#0A100D] disabled:opacity-35 active:scale-90 transition-transform cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span key={nights} className="font-mono-tabular text-xs font-semibold animate-metric-swap">
                      {nights}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeNights(Math.min(14, nights + 1))}
                      disabled={nights >= 14}
                      aria-label="Increase nights"
                      className="p-1 text-[#0A100D] disabled:opacity-35 active:scale-90 transition-transform cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#0A100D]/75 mb-1">Guests</span>
                  <div className="flex items-center justify-between px-2.5 py-1.5 bg-white border border-[#0A100D]/15 rounded-lg">
                    <button
                      type="button"
                      onClick={() => onChangeGuests(Math.max(1, guests - 1))}
                      disabled={guests <= 1}
                      aria-label="Decrease guests"
                      className="p-1 text-[#0A100D] disabled:opacity-35 active:scale-90 transition-transform cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span key={guests} className="font-mono-tabular text-xs font-semibold animate-metric-swap">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeGuests(Math.min(activeSuite.maxGuests, guests + 1))}
                      disabled={guests >= activeSuite.maxGuests}
                      aria-label="Increase guests"
                      className="p-1 text-[#0A100D] disabled:opacity-35 active:scale-90 transition-transform cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Optional Stay Add-ons */}
              <div style={staggerStyle(185)} className="space-y-2">
                <span className="block text-xs font-medium text-[#0A100D]/75">Optional Add-ons</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onToggleBreakfast}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                      includeBreakfast
                        ? 'bg-[#0A100D] text-[#F7F6F2] border-[#0A100D]'
                        : 'bg-white text-[#0A100D]/80 border-[#0A100D]/15 hover:border-[#0A100D]/45'
                    }`}
                  >
                    {includeBreakfast
                      ? `Morning Breakfast Added (${formatNaira(breakfastTotal)})`
                      : `+ Morning Breakfast (${formatNaira(ADDON_PRICES.breakfastPerGuestPerNight)}/guest)`}
                  </button>
                  <button
                    type="button"
                    onClick={onTogglePickup}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                      includePickup
                        ? 'bg-[#0A100D] text-[#F7F6F2] border-[#0A100D]'
                        : 'bg-white text-[#0A100D]/80 border-[#0A100D]/15 hover:border-[#0A100D]/45'
                    }`}
                  >
                    {includePickup
                      ? `Warri Pickup Added (${formatNaira(ADDON_PRICES.warriPickup)})`
                      : `+ Warri Pickup (${formatNaira(ADDON_PRICES.warriPickup)})`}
                  </button>
                </div>
              </div>

              {/* Guest Details */}
              <div style={staggerStyle(230)} className="space-y-3 pt-2 border-t border-[#0A100D]/10">
                <span className="block text-xs font-medium text-[#0A100D]/75">Guest Information</span>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0A100D]/15 rounded-lg text-[#0A100D] placeholder:text-[#0A100D]/40 focus:outline-none focus:border-[#0A100D] transition-colors"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="Phone Number *"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0A100D]/15 rounded-lg text-[#0A100D] placeholder:text-[#0A100D]/40 focus:outline-none focus:border-[#0A100D] transition-colors"
                  />
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0A100D]/15 rounded-lg text-[#0A100D] placeholder:text-[#0A100D]/40 focus:outline-none focus:border-[#0A100D] transition-colors"
                  />
                </div>

                {/* Payment Preference */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('arrival')}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                      paymentMethod === 'arrival'
                        ? 'bg-[#0A100D] text-[#F7F6F2] border-[#0A100D]'
                        : 'bg-white text-[#0A100D]/75 border-[#0A100D]/15 hover:border-[#0A100D]/45'
                    }`}
                  >
                    Pay at Front Desk
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                      paymentMethod === 'transfer'
                        ? 'bg-[#0A100D] text-[#F7F6F2] border-[#0A100D]'
                        : 'bg-white text-[#0A100D]/75 border-[#0A100D]/15 hover:border-[#0A100D]/45'
                    }`}
                  >
                    Bank Transfer
                  </button>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#9B1C1C] animate-metric-swap" role="alert">
                  {formError}
                </p>
              )}

              <div style={staggerStyle(290)}>
                <MagneticButton
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold bg-[#0A100D] text-[#F7F6F2] rounded-lg hover:bg-[#192820] transition-colors cursor-pointer flex items-center justify-center gap-2 sheen-sweep relative overflow-hidden active:scale-[0.99]"
                >
                  <Calendar className="w-4 h-4 text-[#C69C53]" aria-hidden="true" />
                  <span>Confirm Stay Request</span>
                </MagneticButton>
              </div>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
