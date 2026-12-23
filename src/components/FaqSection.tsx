import { useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';
import {
  EXACT_PRICING,
  FAQ_ITEMS,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
  formatINR,
  type PropertySize,
} from '../data/jalsaData';
import { Reveal } from './Reveal';

const SIZES: PropertySize[] = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK'];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const contactWaUrl = buildWhatsAppUrl(
    'Hello Jalsa Home Cleaning, I have a question about your home cleaning services.'
  );

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center pb-12">
            <p className="text-sm font-semibold text-[#0066E0] mb-2">
              Frequently Asked Questions
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#051329] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Everything you need to know before booking
            </h2>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="divide-y divide-[#DCE7F4] border-t border-b border-[#DCE7F4]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066E0] rounded-lg"
                  >
                    <span
                      className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                        isOpen
                          ? 'text-[#0066E0]'
                          : 'text-[#051329] group-hover:text-[#0066E0]'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#0066E0] border-[#0066E0] text-white rotate-45'
                          : 'bg-[#F4F8FC] border-[#DCE7F4] text-[#051329] group-hover:border-[#0066E0]/50'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="pb-6 pr-4 sm:pr-12 text-sm sm:text-base text-[#4A607D] leading-relaxed">
                        <p>{item.answer}</p>

                        {item.showPriceTable && (
                          <div className="mt-4 overflow-x-auto rounded-xl border border-[#DCE7F4]">
                            <table className="w-full text-left text-sm">
                              <thead className="bg-[#F4F8FC] text-[#051329]">
                                <tr>
                                  <th className="py-2.5 px-4 font-semibold">Size</th>
                                  <th className="py-2.5 px-4 font-semibold">Unfurnished</th>
                                  <th className="py-2.5 px-4 font-semibold">Furnished</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E8F1FA] text-[#1E3554]">
                                {SIZES.map((s) => (
                                  <tr key={s}>
                                    <td className="py-2.5 px-4 font-semibold text-[#051329]">
                                      {s}
                                    </td>
                                    <td className="py-2.5 px-4 tabular-nums">
                                      {formatINR(EXACT_PRICING[s].Unfurnished)}
                                    </td>
                                    <td className="py-2.5 px-4 tabular-nums">
                                      {formatINR(EXACT_PRICING[s].Furnished)}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {item.showContact && (
                          <div className="mt-4 flex flex-wrap items-center gap-4">
                            <a
                              href={contactWaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#051329] hover:bg-[#0066E0] text-white text-sm font-semibold transition-colors"
                            >
                              <MessageCircle className="w-4 h-4 text-[#29E3FF]" />
                              <span>Message on WhatsApp</span>
                            </a>
                            <a
                              href="tel:+919326454963"
                              className="text-sm font-semibold text-[#0066E0] hover:underline tabular-nums"
                            >
                              Call {WHATSAPP_NUMBER_DISPLAY}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
