import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { PLACEHOLDER_REVIEWS } from '../data/jalsaData';
import { Reveal } from './Reveal';

export function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(PLACEHOLDER_REVIEWS.length - 1, index));
    setActiveIndex(clamped);
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    if (!first) return;
    const step = first.offsetWidth + 24;
    const nextIdx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(PLACEHOLDER_REVIEWS.length - 1, nextIdx)));
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#F4F8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0066E0] mb-2">
                Customer Reviews
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#051329] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                What homeowners appreciate about Jalsa
              </h2>
              <p className="mt-3 text-sm text-[#4A607D]">
                Placeholder reviews are displayed below until verified customer testimonials are provided.
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollToCard(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous review"
                className="w-11 h-11 rounded-full bg-white border border-[#DCE7F4] text-[#051329] flex items-center justify-center hover:bg-[#051329] hover:text-white hover:border-[#051329] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex === PLACEHOLDER_REVIEWS.length - 1}
                aria-label="Next review"
                className="w-11 h-11 rounded-full bg-white border border-[#DCE7F4] text-[#051329] flex items-center justify-center hover:bg-[#051329] hover:text-white hover:border-[#051329] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Smooth Carousel */}
        <Reveal delay={80}>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4"
          >
            {PLACEHOLDER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[32%] flex flex-col justify-between p-7 rounded-2xl bg-white border border-[#DCE7F4] shadow-[0_10px_30px_rgba(5,19,41,0.04)] transition-shadow duration-200 hover:shadow-[0_16px_38px_rgba(5,19,41,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#0066E0] text-[#0066E0]"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#6B7E96]">
                      Sample Review
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#1E3554] leading-relaxed">
                    “{review.comment}”
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#E8F1FA]">
                  <p className="font-display font-bold text-[#051329] text-base">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#4A607D] mt-0.5">
                    {review.property}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {PLACEHOLDER_REVIEWS.map((r, i) => (
              <button
                key={r.id}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                onClick={() => scrollToCard(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === i
                    ? 'w-7 bg-[#0066E0]'
                    : 'w-2 bg-[#C8D8EC] hover:bg-[#93B3DA]'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
