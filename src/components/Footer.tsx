import { MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_LOGO_URL,
  NAV_LINKS,
  SERVICES,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from '../data/jalsaData';

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    'Hello Jalsa Home Cleaning, I would like to enquire about booking a cleaning service.'
  );

  return (
    <footer className="bg-[#030D1C] text-white/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <span className="w-11 h-11 rounded-full overflow-hidden ring-1 ring-[#29E3FF]/40 bg-[#051329] shrink-0">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Jalsa Home Cleaning"
                  className="w-full h-full object-cover scale-[1.02]"
                />
              </span>
              <span className="font-display text-lg font-bold text-white tracking-tight">
                Jalsa Home Cleaning
              </span>
            </a>
            <p className="mt-4 text-sm text-white/65 leading-relaxed max-w-xs">
              Professional bungalow, flat deep, restaurant, and commercial cleaning services with transparent pricing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/65 hover:text-[#7AEFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-white/65 hover:text-[#7AEFFF] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+919326454963"
                className="flex items-center gap-2.5 text-white/80 hover:text-[#7AEFFF] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#29E3FF] shrink-0" />
                <span>{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0066E0] hover:bg-[#1B88FF] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#7AEFFF]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Jalsa Home Cleaning. All rights reserved.</p>
          <p>Transparent pricing · Instant WhatsApp booking</p>
        </div>
      </div>
    </footer>
  );
}
