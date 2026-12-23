import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  buildBookingMessage,
  buildWhatsAppUrl,
  type AddOnItem,
  type PropertySize,
  type PropertyType,
} from '../data/jalsaData';
import { Reveal } from './Reveal';

interface FinalCtaSectionProps {
  propertySize: PropertySize | null;
  propertyType: PropertyType | null;
  selectedAddOns?: AddOnItem[];
  onBookClick: () => void;
}

export function FinalCtaSection({
  propertySize,
  propertyType,
  selectedAddOns,
  onBookClick,
}: FinalCtaSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    propertySize && propertyType
      ? buildBookingMessage({
          property: propertySize,
          propertyType,
          selectedAddOns,
        })
      : 'Hello Jalsa Home Cleaning, I would like to book a cleaning service.'
  );

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 bg-[#051329] text-white overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(0,188,232,0.18)_0%,transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,102,224,0.28)_0%,transparent_55%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <p className="text-sm font-semibold text-[#7AEFFF] mb-3">
            Jalsa Home Cleaning
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white"
            style={{ textWrap: 'balance' }}
          >
            Ready for a Spotless Home?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Pick your home size for an instant flat quote or message our team directly on WhatsApp to schedule your cleaning.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="btn-shimmer inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#0066E0] hover:bg-[#1B88FF] text-white font-semibold text-base shadow-[0_12px_30px_rgba(0,102,224,0.45)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Book Cleaning Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/18 text-white font-semibold text-base border border-white/25 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-5 h-5 text-[#7AEFFF]" />
              <span>Contact on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
