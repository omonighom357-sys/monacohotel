import { useState, useRef, useEffect, FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import { X, Minus, Plus, CheckCircle2, Calendar, Trash2 } from 'lucide-react';
import {
  HOTEL_INFO,
  HOTEL_LOGO_SRC,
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
  includeTransfer: boolean;
  totalAmount: number;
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
  includeTransfer: boolean;
  onSelectSuite: (suite: HotelSuite) => void;
  onChangeNights: (nights: number) => void;
  onChangeGuests: (guests: number) => void;
  onToggleBreakfast: () => void;
  onToggleTransfer: () => void;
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
  includeTransfer,
  onSelectSuite,
  onChangeNights,
  onChangeGuests,
  onToggleBreakfast,
  onToggleTransfer,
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

  const staySubtotal = activeSuite.nightlyRate * nights;
  const breakfastTotal = includeBreakfast ? 12000 * nights * guests : 0;
  const transferTotal = includeTransfer ? 18000 : 0;
  const totalAmount = staySubtotal + breakfastTotal + transferTotal;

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
      includeTransfer,
      totalAmount,
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      guestEmail: guestEmail.trim(),
      paymentMethod,
      createdAt: new Date().toISOString(),
    };
    onConfirmReservation(reservation);
  };

  // Interactive 3D Keycard Tilt & Cursor Glare on Desktop
  const handleKeycardMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !keycardRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = keycardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rotY = nx * 8;
    const rotX = -ny * 8;
    keycardRef.current.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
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
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs animate-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve your stay at Monaco Luxe Hotel"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 w-full max-w-lg h-full bg-[#F7F5F0] text-[#0B1210] shadow-2xl border-l border-[#0B1210]/15 flex flex-col animate-drawer-slide">
        {/* Drawer Header with Official Crest Logo */}
        <div className="px-6 py-5 border-b border-[#0B1210]/10 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#C69C53]/70 bg-[#FAF7F0] shrink-0">
              <ResilientImage
                src={HOTEL_LOGO_SRC}
                alt="Monaco Luxe Hotel Crest"
                title="Monaco Luxe Hotel"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-xs text-[#8C6A2E] font-medium block">
                {HOTEL_INFO.name}
              </span>
              <h2 className="font-display text-2xl font-semibold text-[#0B1210]">
                {savedReservation ? 'Confirmed Stay Pass' : 'Suite Reservation'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation drawer"
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#0B1210]/15 text-[#0B1210] hover:bg-[#F7F5F0] hover:rotate-90 transition-all duration-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {savedReservation ? (
            <div className="space-y-6">
              {/* Digital Obsidian & Gold Keycard Pass with Interactive 3D Tilt & Spotlight */}
              <div
                ref={keycardRef}
                onMouseMove={handleKeycardMove}
                onMouseLeave={handleKeycardLeave}
                style={staggerStyle(60)}
                className="card-spotlight relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#121F1A] via-[#0B1210] to-[#080C0B] text-[#F7F5F0] p-6 border border-[#C69C53]/40 shadow-xl sheen-sweep transition-transform duration-300 ease-out will-change-transform"
              >
                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C69C53] bg-[#FAF7F0] shrink-0">
                      <ResilientImage
                        src={HOTEL_LOGO_SRC}
                        alt="Monaco Luxe Hotel"
                        title="Monaco Luxe Hotel"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-[#C69C53] font-medium block">
                        Guest Keycard Pass
                      </span>
                      <span className="font-display text-xl font-semibold">
                        {HOTEL_INFO.name}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-[#F7F5F0]/60 block">Reference</span>
                    <span className="font-mono-tabular text-xs font-semibold text-[#C69C53]">
                      {savedReservation.reference}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 pt-4 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#C69C53]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Reservation Confirmed</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#F7F5F0]">
                    {savedReservation.suiteName}
                  </h3>
                </div>
              </div>

              <div
                style={staggerStyle(140)}
                className="bg-white border border-[#0B1210]/12 rounded-xl p-6 space-y-4"
              >
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs text-[#0B1210]/55 block">Guest</span>
                    <span className="font-medium text-[#0B1210]">{savedReservation.guestName}</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0B1210]/55 block">Phone</span>
                    <span className="font-mono-tabular font-medium text-[#0B1210]">
                      {savedReservation.guestPhone}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0B1210]/55 block">Check-in</span>
                    <span className="font-mono-tabular font-medium text-[#0B1210]">
                      {savedReservation.checkInDate} · {HOTEL_INFO.checkIn}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#0B1210]/55 block">Duration</span>
                    <span className="font-mono-tabular font-medium text-[#0B1210]">
                      {savedReservation.nights} {savedReservation.nights === 1 ? 'Night' : 'Nights'} ·{' '}
                      {savedReservation.guests} {savedReservation.guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0B1210]/10 flex items-center justify-between">
                  <span className="text-xs text-[#0B1210]/65">
                    {savedReservation.paymentMethod === 'arrival'
                      ? 'Pay on Arrival at Reception'
                      : 'Bank Transfer Upon Arrival Check-in'}
                  </span>
                  <span className="font-mono-tabular text-xl font-semibold text-[#0B1210]">
                    {formatNaira(savedReservation.totalAmount)}
                  </span>
                </div>
              </div>

              <div
                style={staggerStyle(210)}
                className="bg-[#ECE8DF] rounded-xl p-5 text-xs text-[#0B1210]/80 space-y-1.5"
              >
                <p className="font-semibold text-[#0B1210]">Arrival Address</p>
                <p>
                  {HOTEL_INFO.streetAddress}, {HOTEL_INFO.locality}
                </p>
                <p>Present reference {savedReservation.reference} at the Ekete Inland front desk.</p>
              </div>

              <div style={staggerStyle(270)} className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClearReservation}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#9B1C1C] bg-white border border-[#9B1C1C]/25 rounded-lg hover:bg-[#FEF2F2] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Modify or Cancel Booking</span>
                </button>
                <MagneticButton
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#0B1210] text-[#F7F5F0] rounded-lg hover:bg-[#192823] active:scale-[0.98] transition-colors cursor-pointer"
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
                className="bg-white border border-[#0B1210]/10 rounded-xl p-4 flex items-center gap-4 shadow-xs"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-[#14201C]">
                  <ResilientImage
                    key={activeSuite.id}
                    src={activeSuite.image}
                    alt={activeSuite.name}
                    title={activeSuite.name}
                    className="w-full h-full object-cover animate-luxury-fade"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <label htmlFor="drawer-suite-select" className="text-xs text-[#0B1210]/55 block">
                    Selected Suite
                  </label>
                  <select
                    id="drawer-suite-select"
                    value={activeSuite.id}
                    onChange={(e) => {
                      const next = bookableSuites.find((s) => s.id === e.target.value);
                      if (next) onSelectSuite(next);
                    }}
                    className="mt-1 w-full text-sm font-semibold text-[#0B1210] bg-transparent border-b border-[#0B1210]/20 pb-1 focus:outline-none focus:border-[#0B1210] cursor-pointer"
                  >
                    {bookableSuites.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({formatNaira(s.nightlyRate)}/night)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dates & Steppers */}
              <div style={staggerStyle(120)} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="checkin-date" className="block text-xs font-medium text-[#0B1210]/75 mb-1">
                    Check-in Date
                  </label>
                  <div>
                    <input
                      id="checkin-date"
                      type="date"
                      min={todayIso}
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono-tabular bg-white border border-[#0B1210]/15 rounded-lg text-[#0B1210] focus:outline-none focus:border-[#0B1210] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#0B1210]/75 mb-1">Nights</span>
                  <div className="flex items-center justify-between px-2.5 py-1.5 bg-white border border-[#0B1210]/15 rounded-lg">
                    <button
                      type="button"
                      onClick={() => onChangeNights(Math.max(1, nights - 1))}
                      disabled={nights <= 1}
                      aria-label="Decrease nights"
                      className="p-1 text-[#0B1210] disabled:opacity-35 active:scale-90 transition-transform cursor-pointer"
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
                      className="p-1 text-[#0B1210] disabled:opacity-35 active:scale-90 transition-transform cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#0B1210]/75 mb-1">Guests</span>
                  <div className="flex items-center justify-between px-2.5 py-1.5 bg-white border border-[#0B1210]/15 rounded-lg">
                    <button
                      type="button"
                      onClick={() => onChangeGuests(Math.max(1, guests - 1))}
                      disabled={guests <= 1}
                      aria-label="Decrease guests"
                      className="p-1 text-[#0B1210] disabled:opacity-35 active:scale-90 transition-transform cursor-pointer"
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
                      className="p-1 text-[#0B1210] disabled:opacity-35 active:scale-90 transition-transform cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Add-on Toggles */}
              <div style={staggerStyle(175)} className="space-y-2">
                <span className="block text-xs font-medium text-[#0B1210]/75">Stay Extras</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onToggleBreakfast}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                      includeBreakfast
                        ? 'bg-[#0B1210] text-[#F7F5F0] border-[#0B1210]'
                        : 'bg-white text-[#0B1210]/80 border-[#0B1210]/15 hover:border-[#0B1210]/45'
                    }`}
                  >
                    {includeBreakfast ? 'Breakfast Included' : '+ Breakfast (₦12,000/guest/night)'}
                  </button>
                  <button
                    type="button"
                    onClick={onToggleTransfer}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                      includeTransfer
                        ? 'bg-[#0B1210] text-[#F7F5F0] border-[#0B1210]'
                        : 'bg-white text-[#0B1210]/80 border-[#0B1210]/15 hover:border-[#0B1210]/45'
                    }`}
                  >
                    {includeTransfer ? 'Warri Pickup Added' : '+ Warri Pickup (₦18,000)'}
                  </button>
                </div>
              </div>

              {/* Guest Details */}
              <div style={staggerStyle(225)} className="space-y-3 pt-2 border-t border-[#0B1210]/10">
                <span className="block text-xs font-medium text-[#0B1210]/75">Guest Information</span>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0B1210]/15 rounded-lg text-[#0B1210] placeholder:text-[#0B1210]/40 focus:outline-none focus:border-[#0B1210] transition-colors"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="Phone Number *"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0B1210]/15 rounded-lg text-[#0B1210] placeholder:text-[#0B1210]/40 focus:outline-none focus:border-[#0B1210] transition-colors"
                  />
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0B1210]/15 rounded-lg text-[#0B1210] placeholder:text-[#0B1210]/40 focus:outline-none focus:border-[#0B1210] transition-colors"
                  />
                </div>

                {/* Payment Preference */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('arrival')}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                      paymentMethod === 'arrival'
                        ? 'bg-[#0B1210] text-[#F7F5F0] border-[#0B1210]'
                        : 'bg-white text-[#0B1210]/75 border-[#0B1210]/15 hover:border-[#0B1210]/45'
                    }`}
                  >
                    Pay at Front Desk
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                      paymentMethod === 'transfer'
                        ? 'bg-[#0B1210] text-[#F7F5F0] border-[#0B1210]'
                        : 'bg-white text-[#0B1210]/75 border-[#0B1210]/15 hover:border-[#0B1210]/45'
                    }`}
                  >
                    Instant Bank Transfer
                  </button>
                </div>
              </div>

              {/* Itemized Summary */}
              <div
                style={staggerStyle(275)}
                className="bg-white border border-[#0B1210]/10 rounded-xl p-4 space-y-2 text-xs"
              >
                <div className="flex justify-between text-[#0B1210]/75">
                  <span>
                    {activeSuite.name} × {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                  <span className="font-mono-tabular font-medium text-[#0B1210]">
                    {formatNaira(staySubtotal)}
                  </span>
                </div>
                {includeBreakfast && (
                  <div className="flex justify-between text-[#0B1210]/75 animate-metric-swap">
                    <span>Morning Breakfast ({guests} guests)</span>
                    <span className="font-mono-tabular font-medium text-[#0B1210]">
                      {formatNaira(breakfastTotal)}
                    </span>
                  </div>
                )}
                {includeTransfer && (
                  <div className="flex justify-between text-[#0B1210]/75 animate-metric-swap">
                    <span>Warri / Airport Pickup</span>
                    <span className="font-mono-tabular font-medium text-[#0B1210]">
                      {formatNaira(transferTotal)}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#0B1210]/10 flex justify-between items-baseline">
                  <span className="text-sm font-semibold text-[#0B1210]">Total Estimate</span>
                  <span
                    key={totalAmount}
                    className="font-mono-tabular text-xl font-semibold text-[#0B1210] animate-metric-swap"
                  >
                    {formatNaira(totalAmount)}
                  </span>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#9B1C1C] animate-metric-swap" role="alert">
                  {formError}
                </p>
              )}

              <div style={staggerStyle(320)}>
                <MagneticButton
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold bg-[#0B1210] text-[#F7F5F0] rounded-lg hover:bg-[#192823] transition-colors cursor-pointer flex items-center justify-center gap-2 sheen-sweep relative overflow-hidden active:scale-[0.99]"
                >
                  <Calendar className="w-4 h-4 text-[#C69C53]" aria-hidden="true" />
                  <span>Confirm Reservation · {formatNaira(totalAmount)}</span>
                </MagneticButton>
              </div>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
