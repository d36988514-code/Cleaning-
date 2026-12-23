import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MoveHorizontal,
  X,
} from 'lucide-react';
import {
  COMPARISON_SCENES,
  GALLERY_ITEMS,
  type ComparisonScene,
} from '../data/jalsaData';
import { Reveal } from './Reveal';

export function GallerySection() {
  const [activeSceneId, setActiveSceneId] =
    useState<ComparisonScene['id']>('bungalow');
  const [sliderPercent, setSliderPercent] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeScene =
    COMPARISON_SCENES.find((s) => s.id === activeSceneId) ??
    COMPARISON_SCENES[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPercent(Math.max(4, Math.min(96, raw)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      updateFromClientX(e.clientX);
    };
    const onUp = () => setDragging(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [dragging, updateFromClientX]);

  // Lightbox keyboard controls
  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activeLightboxItem =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#F4F8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Before & After Comparison Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0066E0] mb-2">
                Before &amp; After Gallery
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#051329] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Slide to reveal the spotless difference
              </h2>
            </div>

            {/* Interactive Room Switcher */}
            <div
              role="tablist"
              aria-label="Choose room comparison"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#DCE7F4] self-start lg:self-auto"
            >
              {COMPARISON_SCENES.map((scene) => {
                const isActive = scene.id === activeSceneId;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveSceneId(scene.id);
                      setSliderPercent(50);
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#051329] text-white shadow-sm'
                        : 'text-[#4A607D] hover:text-[#051329]'
                    }`}
                  >
                    {scene.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Interactive Draggable Comparison Frame */}
        <Reveal delay={80}>
          <div className="rounded-3xl bg-white p-3 sm:p-4 border border-[#DCE7F4] shadow-[0_18px_48px_rgba(5,19,41,0.07)]">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                setDragging(true);
                updateFromClientX(e.clientX);
              }}
              className="relative aspect-[16/10] sm:aspect-[16/9] max-h-[560px] w-full rounded-2xl overflow-hidden select-none touch-none cursor-ew-resize bg-[#051329]"
            >
              {/* AFTER Layer (Right / Base — Sparkling Spotless) */}
              <img
                src={activeScene.image}
                alt={`${activeScene.alt} - After cleaning`}
                draggable={false}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover ${activeScene.objectPosition}`}
              />

              {/* Subtle cool daylight polish on After side */}
              <div
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-[#7AEFFF]/[0.08] pointer-events-none"
                aria-hidden="true"
              />

              {/* BEFORE Layer (Left — Clipped smoothly) */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
              >
                <img
                  src={activeScene.image}
                  alt={`${activeScene.alt} - Before cleaning`}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${activeScene.objectPosition} ${activeScene.filterClass}`}
                />

                {/* Authentic dull haze, grime & smudge tint overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      activeScene.overlayStyle === 'bungalow'
                        ? 'radial-gradient(circle at 28% 58%, rgba(92,72,42,0.42) 0%, transparent 45%), radial-gradient(circle at 65% 42%, rgba(78,62,38,0.34) 0%, transparent 38%), linear-gradient(180deg, rgba(64,56,42,0.28) 0%, rgba(58,48,34,0.46) 100%)'
                        : activeScene.overlayStyle === 'flat'
                        ? 'radial-gradient(circle at 26% 45%, rgba(185,192,188,0.46) 0%, transparent 42%), radial-gradient(circle at 72% 62%, rgba(112,118,108,0.36) 0%, transparent 40%), linear-gradient(180deg, rgba(72,78,76,0.28) 0%, rgba(62,68,66,0.42) 100%)'
                        : 'radial-gradient(circle at 38% 54%, rgba(96,82,62,0.44) 0%, transparent 44%), radial-gradient(circle at 70% 72%, rgba(84,70,52,0.35) 0%, transparent 38%), linear-gradient(180deg, rgba(68,62,52,0.26) 0%, rgba(54,48,38,0.44) 100%)',
                  }}
                />
                {/* Fine dust speckles */}
                <div
                  className="absolute inset-0 opacity-35 mix-blend-multiply"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(52,42,28,0.55) 1px, transparent 1.2px), radial-gradient(rgba(74,62,44,0.4) 1.5px, transparent 1.8px)',
                    backgroundSize: '26px 26px, 41px 41px',
                    backgroundPosition: '0 0, 14px 19px',
                  }}
                />
              </div>

              {/* Corner Labels */}
              <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#051329]/80 backdrop-blur-md text-white text-xs font-semibold tracking-wide pointer-events-none">
                Before
              </div>
              <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#0066E0]/90 backdrop-blur-md text-white text-xs font-semibold tracking-wide pointer-events-none">
                After
              </div>

              {/* Divider Line & Draggable Handle */}
              <div
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-white shadow-[0_0_16px_rgba(41,227,255,0.65)] pointer-events-none"
                style={{ left: `${sliderPercent}%`, transform: 'translateX(-50%)' }}
              >
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Before and after comparison slider"
                  aria-valuemin={4}
                  aria-valuemax={96}
                  aria-valuenow={Math.round(sliderPercent)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setSliderPercent((p) => Math.max(4, p - 4));
                    } else if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      setSliderPercent((p) => Math.min(96, p + 4));
                    }
                  }}
                  className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-[#051329] shadow-[0_8px_28px_rgba(5,19,41,0.38)] ring-2 ring-[#29E3FF] flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0066E0]"
                >
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="px-3 pt-4 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-[#051329]">
                  {activeScene.title}
                </h3>
                <p className="text-sm text-[#4A607D]">{activeScene.description}</p>
              </div>
              <p className="text-xs font-medium text-[#0066E0] whitespace-nowrap shrink-0">
                Drag slider to compare · Illustrative preview
              </p>
            </div>
          </div>
        </Reveal>

        {/* Photo Gallery Grid with Lightbox */}
        <Reveal delay={120}>
          <div className="mt-16 mb-8 flex items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#051329] tracking-tight">
                Spotless spaces gallery
              </h3>
              <p className="mt-1 text-sm text-[#4A607D]">
                Click any photograph to view it full screen.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative overflow-hidden rounded-2xl bg-[#082042] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066E0] aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${item.objectPosition} transition-transform duration-500 ease-out group-hover:scale-105`}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#051329]/85 via-[#051329]/15 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-300"
                  aria-hidden="true"
                />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200">
                  <Expand className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                  <p className="text-xs font-medium text-[#7AEFFF]">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-white leading-tight">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[90] bg-[#030D1C]/95 backdrop-blur-lg flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex items-center justify-center"
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                    GALLERY_ITEMS.length
                )
              }
              aria-label="Previous image"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer mr-4 shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="w-full max-h-[72vh] rounded-2xl overflow-hidden bg-[#051329] shadow-2xl">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
              }
              aria-label="Next image"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer ml-4 shrink-0"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-5 text-center text-white"
          >
            <p className="text-xs font-medium text-[#7AEFFF]">
              {activeLightboxItem.category} · {lightboxIndex + 1} /{' '}
              {GALLERY_ITEMS.length}
            </p>
            <p className="mt-1 font-display text-lg font-bold">
              {activeLightboxItem.title}
            </p>

            {/* Mobile Prev / Next */}
            <div className="sm:hidden mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 text-sm text-white"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                }
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 text-sm text-white"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
