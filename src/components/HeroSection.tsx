import { useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { HERO_VIDEO_URL } from '../data/jalsaData';

interface HeroSectionProps {
  onBookClick: () => void;
  onQuoteClick: () => void;
}

const TRUST_ITEMS = [
  'Transparent Pricing',
  'Easy WhatsApp Booking',
  'Professional Cleaning',
] as const;

export function HeroSection({ onBookClick, onQuoteClick }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Mobile low-power mode may defer playback until first user gesture
      });
    }
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[580px] h-[88vh] sm:h-[90vh] max-h-[860px] flex flex-col justify-end overflow-hidden bg-[#051329]"
    >
      {/* Background Video — kept bright and clearly visible */}
      <video
        ref={videoRef}
        src={HERO_VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-[52%_18%] sm:object-[55%_20%] lg:object-[center_22%]"
      />

      {/* Subtle readability gradient strictly behind top nav and bottom-left text */}
      <div
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#051329]/55 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[58%] sm:h-[52%] bg-gradient-to-t from-[#051329]/82 via-[#051329]/36 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-[#051329]/48 via-[#051329]/16 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pb-8 sm:pb-12 lg:pb-14">
        <div className="max-w-xl lg:max-w-2xl">
          <h1 className="font-display text-white tracking-[-0.02em]">
            <span className="block text-sm sm:text-base font-medium tracking-[0.04em] text-[#7AEFFF] mb-2">
              Professional Home Cleaning
            </span>
            <span
              className="block font-bold leading-[1.1] text-[1.95rem] sm:text-[2.75rem] lg:text-[3.5rem]"
              style={{ textWrap: 'balance' }}
            >
              A Cleaner Home Starts Here.
            </span>
          </h1>

          {/* Clean, non-flashy action buttons */}
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-[#0066E0] hover:bg-[#0052B8] text-white font-semibold text-sm sm:text-[0.95rem] shadow-sm transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#051329]"
            >
              <span>Book Cleaning</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onQuoteClick}
              className="inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-white/95 hover:bg-white text-[#051329] font-semibold text-sm sm:text-[0.95rem] shadow-sm transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#051329]"
            >
              Calculate Price
            </button>
          </div>

          {/* Minimal Trust Strip */}
          <div className="mt-6 sm:mt-8 pt-4 border-t border-white/25 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-white/90">
            {TRUST_ITEMS.map((item) => (
              <div key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Check className="w-3.5 h-3.5 text-[#7AEFFF] shrink-0 stroke-[2.5]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
