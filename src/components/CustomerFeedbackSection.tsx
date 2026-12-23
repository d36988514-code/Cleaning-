import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { Reveal } from './Reveal';

interface FeedbackVideo {
  id: string;
  label: string;
  duration: string;
  src: string;
  poster: string;
}

const FEEDBACK_VIDEOS: FeedbackVideo[] = [
  {
    id: 'feedback-1',
    label: 'Customer Feedback 1',
    duration: '0:37',
    src: '/assets/aistudio/93433c2f-cab8-471a-a741-64476f3610af_4c224301.mov',
    poster: '/assets/feedback/feedback_1.jpg',
  },
  {
    id: 'feedback-2',
    label: 'Customer Feedback 2',
    duration: '0:13',
    src: '/assets/aistudio/2088297a-0c05-4065-a1f9-b6c66332f879_2edceb6e.mov',
    poster: '/assets/feedback/feedback_2.jpg',
  },
  {
    id: 'feedback-3',
    label: 'Customer Feedback 3',
    duration: '0:25',
    src: '/assets/aistudio/d44d0893-5583-405a-87f1-db0517a19fde_62bc109a.mov',
    poster: '/assets/feedback/feedback_3.jpg',
  },
];

export function CustomerFeedbackSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const handlePlay = (id: string) => {
    // Pause any other playing feedback video so audio never overlaps
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    });

    setActiveId(id);

    const video = videoRefs.current[id];
    if (video) {
      video.muted = false;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Controls remain visible if browser blocks programmatic start
        });
      }
    }
  };

  return (
    <section
      id="customer-feedback"
      className="py-20 sm:py-28 bg-white border-t border-[#E2EBF5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl pb-12">
            <p className="text-sm font-semibold text-[#0066E0] mb-2">
              Real Customer Videos
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#051329] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Customer Feedback
            </h2>
            <p className="mt-3 text-base text-[#4A607D] leading-relaxed">
              Watch unedited feedback shared by homeowners after a Jalsa Home Cleaning visit. Click any video to play with sound.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FEEDBACK_VIDEOS.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <Reveal key={item.id} delay={idx * 80}>
                <div className="rounded-2xl overflow-hidden bg-white border border-[#DCE7F4] shadow-[0_10px_30px_rgba(5,19,41,0.05)] max-w-[360px] mx-auto w-full sm:max-w-none">
                  <div className="relative aspect-[9/16] bg-[#051329] overflow-hidden">
                    <video
                      ref={(el) => {
                        videoRefs.current[item.id] = el;
                      }}
                      src={item.src}
                      poster={item.poster}
                      controls={isActive}
                      playsInline
                      preload="metadata"
                      onPlay={() => setActiveId(item.id)}
                      onEnded={() =>
                        setActiveId((prev) => (prev === item.id ? null : prev))
                      }
                      className="w-full h-full object-contain bg-[#051329]"
                    />

                    {/* Thumbnail + Play Button Overlay until clicked */}
                    {!isActive && (
                      <button
                        type="button"
                        onClick={() => handlePlay(item.id)}
                        aria-label={`Play ${item.label} with sound`}
                        className="group absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0066E0] focus-visible:ring-inset"
                      >
                        <img
                          src={item.poster}
                          alt={`${item.label} video thumbnail`}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#051329]/70 via-[#051329]/15 to-transparent transition-opacity duration-200 group-hover:opacity-90"
                          aria-hidden="true"
                        />
                        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#0066E0] group-hover:bg-[#0052B8] text-white flex items-center justify-center shadow-[0_8px_28px_rgba(5,19,41,0.45)] ring-4 ring-white/85 transition-transform duration-200 group-hover:scale-105">
                          <Play className="w-7 h-7 fill-white translate-x-0.5" />
                        </span>
                        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-white text-sm font-semibold">
                          <span>{item.label}</span>
                          <span className="tabular-nums text-white/90 text-xs font-medium">
                            {item.duration}
                          </span>
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
