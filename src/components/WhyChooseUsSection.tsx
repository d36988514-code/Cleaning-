import {
  CalendarCheck,
  Clock,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { BRAND_LOGO_URL, WHY_CHOOSE_ITEMS } from '../data/jalsaData';
import { Reveal } from './Reveal';

const ICONS = [ShieldCheck, Wallet, Clock, CalendarCheck, Sparkles] as const;

export function WhyChooseUsSection() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Anchor Column */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-[#00BCE8]/35 bg-[#030D1C] mb-6 shadow-[0_10px_28px_rgba(5,19,41,0.16)]">
              <img
                src={BRAND_LOGO_URL}
                alt="Jalsa Home Cleaning emblem"
                className="w-full h-full object-cover scale-[1.02]"
              />
            </div>

            <p className="text-sm font-semibold text-[#0066E0] mb-2">
              Why Choose Us
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#051329] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Careful workmanship, honest pricing, effortless booking
            </h2>
            <p className="mt-4 text-base text-[#4A607D] leading-relaxed max-w-md">
              We focus on doing the basics extraordinarily well — showing up on time, respecting your space, and leaving every room feeling crisp and refreshed.
            </p>
          </Reveal>

          {/* Right Hairline-Divided Value Rows */}
          <div className="lg:col-span-7 divide-y divide-[#DCE7F4] border-t border-b border-[#DCE7F4]">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = ICONS[idx] ?? Sparkles;
              return (
                <Reveal key={item.id} delay={idx * 60}>
                  <div className="py-7 sm:py-8 flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-2xl bg-[#F0F7FF] border border-[#D8E5F3] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#051329] group-hover:border-[#051329]">
                      <Icon className="w-5 h-5 text-[#0066E0] group-hover:text-[#29E3FF] transition-colors duration-200" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#051329] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#4A607D] leading-relaxed max-w-xl">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
