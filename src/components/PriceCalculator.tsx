import { useRef, useState } from 'react';
import {
  Building2,
  Check,
  ChevronDown,
  Copy,
  Home,
  MessageCircle,
  Plus,
  Sofa,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  ADDON_CATEGORIES,
  ALL_ADDONS,
  EXACT_PRICING,
  WHATSAPP_NUMBER_DISPLAY,
  buildBookingMessage,
  buildWhatsAppUrl,
  formatINR,
  type PropertySize,
  type PropertyType,
} from '../data/jalsaData';
import { Reveal } from './Reveal';

interface PriceCalculatorProps {
  propertySize: PropertySize | null;
  propertyType: PropertyType | null;
  selectedAddOnIds: string[];
  onChangeSize: (size: PropertySize) => void;
  onChangeType: (type: PropertyType) => void;
  onToggleAddOn: (id: string) => void;
}

const SIZES: { value: PropertySize; label: string }[] = [
  { value: '1 BHK', label: '1 BHK' },
  { value: '2 BHK', label: '2 BHK' },
  { value: '3 BHK', label: '3 BHK' },
  { value: '4 BHK', label: '4 BHK' },
  { value: '5 BHK', label: '5 BHK' },
];

const TYPES: {
  value: PropertyType;
  label: string;
  detail: string;
  icon: 'sofa' | 'building';
}[] = [
  {
    value: 'Furnished',
    label: 'Furnished',
    detail: 'With furniture, beds, wardrobes & household items',
    icon: 'sofa',
  },
  {
    value: 'Unfurnished',
    label: 'Unfurnished',
    detail: 'Empty apartment without furniture',
    icon: 'building',
  },
];

export function PriceCalculator({
  propertySize,
  propertyType,
  selectedAddOnIds,
  onChangeSize,
  onChangeType,
  onToggleAddOn,
}: PriceCalculatorProps) {
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [copied, setCopied] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [showTypeFirstWarning, setShowTypeFirstWarning] = useState(false);
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    'kitchen-cabinets-appliances': true,
    'living-bedroom-cupboards': true,
  });

  const step1Ref = useRef<HTMLDivElement | null>(null);
  const step2Ref = useRef<HTMLDivElement | null>(null);
  const step3Ref = useRef<HTMLDivElement | null>(null);
  const addressRef = useRef<HTMLInputElement | null>(null);
  const dateRef = useRef<HTMLInputElement | null>(null);

  // Local calendar date (YYYY-MM-DD) so min date is accurate in user's timezone
  const now = new Date();
  const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(now.getDate()).padStart(2, '0')}`;

  const typeMissing = propertyType === null;
  const sizeMissing = propertySize === null;
  const addressMissing = location.trim() === '';
  const isPastDate = preferredDate.trim() !== '' && preferredDate < todayISO;
  const dateMissing = preferredDate.trim() === '' || isPastDate;
  const isComplete =
    !typeMissing && !sizeMissing && !addressMissing && !dateMissing;

  const selectedAddOns = ALL_ADDONS.filter((item) =>
    selectedAddOnIds.includes(item.id)
  );
  const basePrice =
    propertySize && propertyType ? EXACT_PRICING[propertySize][propertyType] : null;
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const finalTotal = basePrice !== null ? basePrice + addOnsTotal : null;

  const scrollToStep = (el: HTMLElement | null, focusTarget?: HTMLElement | null) => {
    if (!el) return;
    window.setTimeout(() => {
      const header = document.querySelector('header');
      const headerHeight = header ? header.getBoundingClientRect().height : 72;
      const offset = headerHeight + 16;
      const targetTop = el.getBoundingClientRect().top + window.scrollY - offset;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      if (focusTarget) {
        window.setTimeout(() => {
          focusTarget.focus({ preventScroll: true });
        }, prefersReduced ? 0 : 350);
      }
    }, 90);
  };

  const handleSelectType = (type: PropertyType) => {
    onChangeType(type);
    setShowTypeFirstWarning(false);
    scrollToStep(step2Ref.current);
  };

  const handleSelectSize = (size: PropertySize) => {
    if (!propertyType) {
      setShowTypeFirstWarning(true);
      scrollToStep(step1Ref.current);
      return;
    }
    onChangeSize(size);
    scrollToStep(step3Ref.current);
  };

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleIncompleteClick = () => {
    setShowValidation(true);
    if (typeMissing) {
      scrollToStep(step1Ref.current);
    } else if (sizeMissing) {
      scrollToStep(step2Ref.current);
    } else if (addressMissing) {
      scrollToStep(addressRef.current, addressRef.current);
    } else if (dateMissing) {
      scrollToStep(dateRef.current, dateRef.current);
    }
  };

  const message =
    propertySize && propertyType
      ? buildBookingMessage({
          property: propertySize,
          propertyType,
          selectedAddOns,
          location,
          preferredDate,
        })
      : '';
  const whatsappUrl = isComplete ? buildWhatsAppUrl(message) : '#pricing';

  const handleCopy = async () => {
    if (!isComplete) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const typeHasError = (showValidation || showTypeFirstWarning) && typeMissing;

  return (
    <section
      id="pricing"
      className="relative py-20 sm:py-28 bg-[#051329] text-white overflow-hidden"
    >
      {/* Subtle Brand Radial Ambient Light */}
      <div
        className="absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full bg-[#0066E0]/16 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[34rem] h-[34rem] rounded-full bg-[#00BCE8]/12 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl pb-12">
            <p className="text-sm font-semibold text-[#7AEFFF] mb-2">
              Interactive Price Calculator
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Get your exact cleaning price in seconds
            </h2>
            <p className="mt-4 text-base text-white/75 leading-relaxed">
              Select your apartment type, BHK size, and any add-ons below. Your total updates instantly — ready to book directly on WhatsApp.
            </p>
          </div>
        </Reveal>

        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Selection Controls */}
            <div className="lg:col-span-7 flex flex-col gap-9">
              {/* Step 1: Apartment Type (Must select first) */}
              <div ref={step1Ref} className="scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-xs font-bold transition-colors ${
                      typeHasError ? 'bg-red-500' : 'bg-[#0066E0]'
                    }`}
                  >
                    1
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Select apartment type <span className="text-[#7AEFFF]">*</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {TYPES.map((item) => {
                    const active = propertyType === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => handleSelectType(item.value)}
                        aria-pressed={active}
                        className={`relative text-left p-5 sm:p-6 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] ${
                          active
                            ? 'bg-[#0C2D5E] border-[#29E3FF] shadow-[0_0_0_1px_rgba(41,227,255,0.4),0_14px_30px_rgba(0,102,224,0.28)]'
                            : typeHasError
                              ? 'bg-[#2B1020]/55 border-red-400/90 ring-1 ring-red-400/50 hover:border-red-300'
                              : 'bg-[#082042]/75 border-white/12 hover:border-[#1B88FF]/60 hover:bg-[#0A264E]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          {item.icon === 'sofa' ? (
                            <Sofa
                              className={`w-5 h-5 ${
                                active
                                  ? 'text-[#29E3FF]'
                                  : typeHasError
                                    ? 'text-red-300'
                                    : 'text-white/55'
                              }`}
                            />
                          ) : (
                            <Building2
                              className={`w-5 h-5 ${
                                active
                                  ? 'text-[#29E3FF]'
                                  : typeHasError
                                    ? 'text-red-300'
                                    : 'text-white/55'
                              }`}
                            />
                          )}
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 rounded-full border transition-colors ${
                              active
                                ? 'bg-[#29E3FF] border-[#29E3FF] text-[#051329]'
                                : typeHasError
                                  ? 'border-red-400/80 bg-transparent'
                                  : 'border-white/25 bg-transparent'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </span>
                        </div>
                        <p className="font-display text-xl font-bold text-white">
                          {item.label}
                        </p>
                        <p className="mt-1.5 text-sm text-white/65 leading-snug">
                          {item.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
                {typeHasError && (
                  <p className="mt-2 text-xs font-medium text-red-400" role="alert">
                    Please select Furnished or Unfurnished before choosing apartment size.
                  </p>
                )}
              </div>

              {/* Step 2: Apartment Size */}
              <div ref={step2Ref} className="scroll-mt-24">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-xs font-bold transition-colors ${
                        showValidation && sizeMissing ? 'bg-red-500' : 'bg-[#0066E0]'
                      }`}
                    >
                      2
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Select apartment size <span className="text-[#7AEFFF]">*</span>
                    </h3>
                  </div>
                  {propertyType && (
                    <span className="text-xs font-semibold text-[#7AEFFF]">
                      {propertyType} rates
                    </span>
                  )}
                </div>

                {!propertyType && (
                  <p className="text-xs text-white/60 mb-3">
                    Select Furnished or Unfurnished in Step 1 first to choose your BHK size.
                  </p>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mt-2">
                  {SIZES.map((item) => {
                    const active = propertySize === item.value && propertyType !== null;
                    const invalid = showValidation && sizeMissing;
                    const locked = propertyType === null;
                    const activeRate = propertyType
                      ? formatINR(EXACT_PRICING[item.value][propertyType])
                      : null;

                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => handleSelectSize(item.value)}
                        aria-pressed={active}
                        aria-disabled={locked}
                        className={`relative text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] ${
                          active
                            ? 'bg-[#0C2D5E] border-[#29E3FF] shadow-[0_0_0_1px_rgba(41,227,255,0.4),0_14px_30px_rgba(0,102,224,0.28)] cursor-pointer'
                            : invalid && !locked
                              ? 'bg-[#2B1020]/55 border-red-400/90 ring-1 ring-red-400/50 hover:border-red-300 cursor-pointer'
                              : locked
                                ? 'bg-[#082042]/45 border-white/10 opacity-70 hover:border-white/25 cursor-pointer'
                                : 'bg-[#082042]/75 border-white/12 hover:border-[#1B88FF]/60 hover:bg-[#0A264E] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <Home
                            className={`w-4 h-4 sm:w-5 sm:h-5 ${
                              active
                                ? 'text-[#29E3FF]'
                                : invalid && !locked
                                  ? 'text-red-300'
                                  : 'text-white/55'
                            }`}
                          />
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 rounded-full border transition-colors ${
                              active
                                ? 'bg-[#29E3FF] border-[#29E3FF] text-[#051329]'
                                : invalid && !locked
                                  ? 'border-red-400/80 bg-transparent'
                                  : 'border-white/25 bg-transparent'
                            }`}
                          >
                            {active && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                        </div>
                        <p className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                          {item.label}
                        </p>
                        {activeRate ? (
                          <p className="mt-1 font-display text-base sm:text-lg font-bold text-[#7AEFFF] tabular-nums">
                            {activeRate}
                          </p>
                        ) : (
                          <div className="mt-1.5 space-y-0.5 text-[11px] sm:text-xs font-medium text-white/60 tabular-nums">
                            <p>
                              Furnished: {formatINR(EXACT_PRICING[item.value].Furnished)}
                            </p>
                            <p>
                              Unfurnished: {formatINR(EXACT_PRICING[item.value].Unfurnished)}
                            </p>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                {showValidation && sizeMissing && !typeMissing && (
                  <p className="mt-2 text-xs font-medium text-red-400" role="alert">
                    Please select your BHK size.
                  </p>
                )}
              </div>

              {/* Step 3: Urban Company-style Expandable Add-on Categories */}
              <div
                ref={step3Ref}
                className="pt-6 border-t border-white/10 scroll-mt-24"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#0066E0] text-white text-xs font-bold">
                      3
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Add-ons <span className="text-sm font-normal text-white/55">(Optional)</span>
                    </h3>
                  </div>
                  {selectedAddOns.length > 0 && (
                    <span className="text-xs font-semibold text-[#7AEFFF] tabular-nums">
                      {selectedAddOns.length} selected
                    </span>
                  )}
                </div>
                <p className="text-sm text-white/65 mb-4">
                  Select multiple add-ons if needed. Your total updates automatically.
                </p>

                <div className="space-y-4">
                  {ADDON_CATEGORIES.map((category) => {
                    const isOpen = !!openCategories[category.id];
                    const selectedInCategory = category.items.filter((item) =>
                      selectedAddOnIds.includes(item.id)
                    );
                    const categorySubtotal = selectedInCategory.reduce(
                      (sum, item) => sum + item.price,
                      0
                    );
                    const CategoryIcon =
                      category.id === 'kitchen-cabinets-appliances'
                        ? UtensilsCrossed
                        : Home;

                    return (
                      <div
                        key={category.id}
                        className="rounded-2xl border border-white/12 bg-[#082042]/70 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleCategory(category.id)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#0A264E]/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#29E3FF]"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0066E0]/25 text-[#7AEFFF] shrink-0">
                              <CategoryIcon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                                {category.title}
                              </p>
                              <p className="text-xs text-white/60 tabular-nums mt-0.5">
                                {category.items.length} options
                                {selectedInCategory.length > 0 && (
                                  <span className="text-[#7AEFFF] font-medium">
                                    {' '}
                                    · {selectedInCategory.length} selected
                                    {categorySubtotal > 0
                                      ? ` (+${formatINR(categorySubtotal)})`
                                      : ''}
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 text-white/70 shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[#29E3FF]' : ''
                            }`}
                          />
                        </button>

                        <div className="accordion-panel" data-open={isOpen}>
                          <div className="accordion-inner">
                            <div className="px-4 pb-4 pt-1 border-t border-white/10 space-y-2.5">
                              {category.items.map((item) => {
                                const selected = selectedAddOnIds.includes(item.id);
                                const priceLabel = `${item.pricePrefix ?? ''}${formatINR(
                                  item.price
                                )}`;
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => onToggleAddOn(item.id)}
                                    aria-pressed={selected}
                                    className={`w-full flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] ${
                                      selected
                                        ? 'bg-[#0C2D5E] border-[#29E3FF] shadow-[0_0_0_1px_rgba(41,227,255,0.35),0_8px_20px_rgba(0,102,224,0.22)]'
                                        : 'bg-[#061832]/85 border-white/10 hover:border-[#1B88FF]/60 hover:bg-[#092347]'
                                    }`}
                                  >
                                    <div className="min-w-0 pr-2">
                                      <p className="text-sm sm:text-[15px] font-semibold text-white leading-snug">
                                        {item.name}
                                      </p>
                                      <p
                                        className={`mt-1 text-sm font-bold tabular-nums ${
                                          selected ? 'text-[#29E3FF]' : 'text-[#7AEFFF]'
                                        }`}
                                      >
                                        {priceLabel}
                                      </p>
                                    </div>

                                    <span
                                      className={`inline-flex items-center justify-center gap-1.5 min-w-[82px] px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-colors ${
                                        selected
                                          ? 'bg-[#29E3FF] border-[#29E3FF] text-[#051329]'
                                          : 'bg-white/5 border-[#29E3FF]/50 text-[#7AEFFF]'
                                      }`}
                                    >
                                      {selected ? (
                                        <>
                                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                                          <span>Added</span>
                                        </>
                                      ) : (
                                        <>
                                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                                          <span>Add</span>
                                        </>
                                      )}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Mandatory Address, Date & Book Now Button */}
              <div className="pt-6 border-t border-white/10 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-xs font-bold transition-colors ${
                      showValidation && (addressMissing || dateMissing)
                        ? 'bg-red-500'
                        : 'bg-[#0066E0]'
                    }`}
                  >
                    4
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Booking details <span className="text-[#7AEFFF]">*</span>
                  </h3>
                </div>
                <p className="text-sm text-white/65 mb-4">
                  Enter your full address and preferred cleaning date to activate your WhatsApp booking.
                </p>

                <div className="flex flex-col gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium text-white/75 mb-1.5">
                      Full Address <span className="text-[#7AEFFF]">*</span>
                    </span>
                    <input
                      ref={addressRef}
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Flat no., building name, street, area, landmark"
                      aria-invalid={showValidation && addressMissing}
                      className={`w-full px-4 py-3 rounded-xl bg-[#082042] border text-sm text-white placeholder:text-white/35 focus:outline-none transition-colors scroll-mt-24 ${
                        showValidation && addressMissing
                          ? 'border-red-400 ring-1 ring-red-400/60 focus:border-red-400 focus:ring-red-400'
                          : 'border-white/15 focus:border-[#29E3FF] focus:ring-1 focus:ring-[#29E3FF]'
                      }`}
                    />
                    {showValidation && addressMissing && (
                      <span className="block mt-1.5 text-xs font-medium text-red-400" role="alert">
                        Please enter your full address.
                      </span>
                    )}
                  </label>

                  <div>
                    <label className="block">
                      <span className="block text-xs font-medium text-white/75 mb-1.5">
                        Preferred Cleaning Date <span className="text-[#7AEFFF]">*</span>
                      </span>
                      <input
                        ref={dateRef}
                        type="date"
                        required
                        min={todayISO}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        aria-invalid={(showValidation && dateMissing) || isPastDate}
                        className={`w-full px-4 py-3 rounded-xl bg-[#082042] border text-sm text-white [color-scheme:dark] focus:outline-none transition-colors scroll-mt-24 ${
                          (showValidation && dateMissing) || isPastDate
                            ? 'border-red-400 ring-1 ring-red-400/60 focus:border-red-400 focus:ring-red-400'
                            : 'border-white/15 focus:border-[#29E3FF] focus:ring-1 focus:ring-[#29E3FF]'
                        }`}
                      />
                    </label>
                    {isPastDate ? (
                      <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
                        Past dates are not allowed. Please select today or a future date.
                      </p>
                    ) : (
                      showValidation &&
                      dateMissing && (
                        <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
                          Please select your preferred cleaning date.
                        </p>
                      )
                    )}

                    {/* Book Now Button directly below Preferred Cleaning Date */}
                    <div className="mt-4">
                      {isComplete ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-shimmer animate-btn-glow w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#0070F3] hover:bg-[#005CE0] text-white font-semibold text-base ring-2 ring-[#29E3FF]/75 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#29E3FF]"
                        >
                          <MessageCircle className="w-5 h-5 text-[#7AEFFF]" />
                          <span>Book Now</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          aria-disabled="true"
                          onClick={handleIncompleteClick}
                          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#A8D1FC] text-white/95 font-semibold text-base cursor-not-allowed select-none transition-colors hover:bg-[#9CC9FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                        >
                          <MessageCircle className="w-5 h-5 text-white/80" />
                          <span>Book Now</span>
                        </button>
                      )}

                      {showValidation && !isComplete && (
                        <p
                          role="alert"
                          className="mt-2.5 text-sm font-medium text-red-400 text-center"
                        >
                          Please fill in all required details to book cleaning.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Estimate Summary Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col">
              <div className="flex flex-col rounded-3xl bg-white text-[#051329] p-6 sm:p-8 shadow-[0_24px_60px_rgba(3,13,28,0.45)]">
                <div className="flex items-center justify-between pb-5 border-b border-[#E2EBF5]">
                  <div>
                    <p className="text-xs font-semibold text-[#0066E0] tracking-wide">
                      Instant Estimate
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#051329] mt-0.5">
                      Your Price Breakdown
                    </h3>
                  </div>
                  <Sparkles className="w-6 h-6 text-[#00BCE8] shrink-0" />
                </div>

                {/* Selected Details & Base Price */}
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#4A607D]">Apartment Type</dt>
                    <dd
                      className={`font-display text-base ${
                        propertyType
                          ? 'font-bold text-[#051329]'
                          : 'font-medium text-[#7C8FA6]'
                      }`}
                    >
                      {propertyType ?? 'Not selected'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#4A607D]">BHK Size</dt>
                    <dd
                      className={`font-display text-base ${
                        propertySize
                          ? 'font-bold text-[#051329]'
                          : 'font-medium text-[#7C8FA6]'
                      }`}
                    >
                      {propertySize ?? 'Not selected'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#4A607D]">Base Cleaning Price</dt>
                    <dd
                      className={`tabular-nums ${
                        basePrice !== null
                          ? 'font-bold text-[#051329]'
                          : 'font-medium text-[#7C8FA6]'
                      }`}
                    >
                      {basePrice !== null ? formatINR(basePrice) : '—'}
                    </dd>
                  </div>
                </dl>

                {/* Selected Add-ons Breakdown */}
                <div className="mt-5 pt-4 border-t border-[#E2EBF5]">
                  <p className="text-xs font-semibold text-[#4A607D] mb-2.5">
                    Selected Add-ons ({selectedAddOns.length})
                  </p>
                  {selectedAddOns.length > 0 ? (
                    <ul className="space-y-2 text-sm">
                      {selectedAddOns.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-start justify-between gap-3 rounded-xl bg-[#F4F8FC] border border-[#E2EBF5] px-3 py-2"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-[#051329] leading-snug">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#5C7391] leading-tight mt-0.5">
                              {item.categoryTitle}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-semibold text-[#0052B8] tabular-nums">
                              {formatINR(item.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggleAddOn(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="w-5 h-5 rounded-full bg-white border border-[#DCE7F4] hover:border-red-300 hover:bg-red-50 text-[#5C7391] hover:text-red-500 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#7C8FA6]">
                      No add-ons selected.
                    </p>
                  )}
                </div>

                {/* Final Total Price */}
                <div className="mt-5 py-5 border-t border-b border-[#E2EBF5] flex flex-col items-start">
                  <span className="text-xs font-semibold text-[#4A607D]">
                    Final Total Price
                  </span>
                  {finalTotal !== null ? (
                    <span
                      key={`${propertySize}-${propertyType}-${selectedAddOnIds.join(',')}`}
                      className="mt-1 font-display text-4xl sm:text-5xl font-extrabold text-[#0052B8] tracking-tight tabular-nums animate-price-pop"
                    >
                      {formatINR(finalTotal)}
                    </span>
                  ) : (
                    <span className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#7C8FA6] tracking-tight">
                      Select type &amp; BHK size
                    </span>
                  )}
                  {basePrice !== null && selectedAddOns.length > 0 && (
                    <p className="mt-1.5 text-xs text-[#5C7391] tabular-nums">
                      Base {formatINR(basePrice)} + Add-ons {formatINR(addOnsTotal)}
                    </p>
                  )}
                </div>

                {/* Address & Date Summary */}
                <dl className="mt-5 space-y-2.5 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#4A607D] shrink-0">Full Address</dt>
                    <dd
                      className={`text-right break-words ${
                        location.trim()
                          ? 'font-medium text-[#051329]'
                          : 'font-medium text-[#7C8FA6]'
                      }`}
                    >
                      {location.trim() || 'Not entered'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#4A607D]">Preferred Date</dt>
                    <dd
                      className={`tabular-nums ${
                        preferredDate && !isPastDate
                          ? 'font-medium text-[#051329]'
                          : isPastDate
                            ? 'font-medium text-red-600'
                            : 'font-medium text-[#7C8FA6]'
                      }`}
                    >
                      {preferredDate
                        ? isPastDate
                          ? 'Invalid past date'
                          : preferredDate
                        : 'Not selected'}
                    </dd>
                  </div>
                </dl>

                {/* Live WhatsApp Message Preview */}
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#4A607D] mb-2">
                    WhatsApp message preview
                  </p>
                  {isComplete ? (
                    <pre className="p-3.5 rounded-xl bg-[#F4F8FC] border border-[#DCE7F4] text-xs font-sans text-[#1E3554] whitespace-pre-wrap leading-relaxed">
                      {message}
                    </pre>
                  ) : (
                    <p className="p-3.5 rounded-xl bg-[#F4F8FC] border border-[#DCE7F4] text-xs text-[#6B7E96] leading-relaxed">
                      Select apartment type, BHK size, full address, and preferred cleaning date to unlock your WhatsApp booking message.
                    </p>
                  )}
                </div>

                {/* Copy & WhatsApp Number */}
                <div className="pt-5 space-y-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={!isComplete}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-colors ${
                      isComplete
                        ? 'border-[#D8E5F3] bg-white hover:bg-[#F4F8FC] text-[#0A1D37] cursor-pointer'
                        : 'border-[#E5EEF7] bg-[#F8FBFF] text-[#8DA0B8] cursor-not-allowed'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#0066E0]" />
                        <span>Message copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy booking message</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-[#4A607D]">
                    WhatsApp: <span className="font-semibold text-[#051329] tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Transparent Rate Overview Table */}
          <div className="mt-12 rounded-2xl border border-white/12 bg-[#082042]/60 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-white/65">
                    <th className="py-3.5 px-5 font-medium">Apartment Size</th>
                    <th className="py-3.5 px-5 font-medium">Furnished</th>
                    <th className="py-3.5 px-5 font-medium">Unfurnished</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 text-white">
                  {SIZES.map((s) => (
                    <tr
                      key={s.value}
                      className={`transition-colors ${
                        propertySize === s.value ? 'bg-[#0C2D5E]/80' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="py-3.5 px-5 font-display font-semibold">
                        {s.label}
                      </td>
                      <td className="py-3.5 px-5 tabular-nums text-white/90">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeType('Furnished');
                            onChangeSize(s.value);
                            setShowTypeFirstWarning(false);
                          }}
                          className={`cursor-pointer hover:text-[#7AEFFF] transition-colors ${
                            propertySize === s.value && propertyType === 'Furnished'
                              ? 'text-[#29E3FF] font-bold underline underline-offset-4'
                              : ''
                          }`}
                        >
                          {formatINR(EXACT_PRICING[s.value].Furnished)}
                        </button>
                      </td>
                      <td className="py-3.5 px-5 tabular-nums text-white/90">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeType('Unfurnished');
                            onChangeSize(s.value);
                            setShowTypeFirstWarning(false);
                          }}
                          className={`cursor-pointer hover:text-[#7AEFFF] transition-colors ${
                            propertySize === s.value && propertyType === 'Unfurnished'
                              ? 'text-[#29E3FF] font-bold underline underline-offset-4'
                              : ''
                          }`}
                        >
                          {formatINR(EXACT_PRICING[s.value].Unfurnished)}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
