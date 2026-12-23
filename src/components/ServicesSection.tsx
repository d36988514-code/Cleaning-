import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/jalsaData';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onCalculateClick: () => void;
}

export function ServicesSection({ onCalculateClick }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D8E5F3]">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0066E0] mb-2">Our Services</p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#051329] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Thoughtful cleaning for every room in your home
              </h2>
            </div>
            <p className="text-base text-[#4A607D] max-w-md leading-relaxed">
              Choose a focused room treatment or full-home sanitization. Every enquiry connects directly with our team on WhatsApp.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const waUrl = buildWhatsAppUrl(service.enquiryMessage);
            return (
              <Reveal key={service.id} delay={(idx % 2) * 80} className="h-full">
                <article className="group h-full flex flex-col rounded-2xl bg-white border border-[#DCE7F4] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#0066E0]/40 hover:shadow-[0_18px_40px_rgba(5,19,41,0.09)]">
                  {/* Image Header */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#082042] to-[#0052B8]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${service.objectPosition} transition-transform duration-500 ease-out group-hover:scale-105`}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#051329]/55 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-4 font-display text-sm font-semibold text-white/95 tracking-wide">
                      {service.index}.
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="font-display text-xl font-bold text-[#051329] tracking-tight group-hover:text-[#0066E0] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A607D] leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-[#E8F1FA] space-y-2">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#1E3554]"
                        >
                          <Check className="w-4 h-4 text-[#0099CC] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer Actions */}
                    <div className="mt-auto pt-6 flex items-center justify-between gap-3">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#051329] hover:bg-[#0066E0] text-white text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4 text-[#29E3FF]" />
                        <span>Enquire Now</span>
                      </a>

                      <button
                        type="button"
                        onClick={onCalculateClick}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#0066E0] hover:text-[#051329] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>View Pricing</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
