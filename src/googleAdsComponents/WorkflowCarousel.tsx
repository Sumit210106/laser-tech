import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface WorkflowStep {
  id: number;
  number: string;
  title: string;
  description: string;
  bgImage: string;
  gradientFrom: string;
  numberColor: string;
  numberHoverColor: string;
  lineGradient: string;
}

interface WorkflowCarouselProps {
  steps: WorkflowStep[];
}

export default function WorkflowCarousel({ steps }: WorkflowCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const rafRef = useRef<number | null>(null);

  /**
   * rAF-gated scroll handler — fires at most once per frame,
   * prevents re-render spam while finger is moving.
   */
  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = scrollRef.current;
      if (!el) return;
      const idx = Math.round(el.scrollLeft / el.offsetWidth);
      setActiveIndex(prev => {
        const next = Math.min(Math.max(idx, 0), steps.length - 1);
        return prev === next ? prev : next; // bail if unchanged → no re-render
      });
    });
  }, [steps.length]);

  const scrollTo = useCallback((idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: el.offsetWidth * idx, behavior: 'smooth' });
  }, []);

  return (
    <section className="relative w-full">

      {/* ── MOBILE ───────────────────────────────────────── */}
      <div className="sm:hidden">
        <div
          ref={scrollRef}
          role="region"
          aria-label="Workflow steps"
          onScroll={handleScroll}
          /* 
           * overflow-x-auto + snap gives native browser momentum scrolling.
           * No JS-driven scroll — buttery smooth on iOS & Android.
           * scrollbar hidden across all engines.
           */
          className="flex overflow-x-auto snap-x snap-mandatory
                     [-ms-overflow-style:none] [scrollbar-width:none]
                     [&::-webkit-scrollbar]:hidden"
        >
          {steps.map((step) => (
            <article
              key={step.id}
              aria-label={step.title}
              /* w-full = exactly the container width → perfect 1-per-snap, zero re-layout */
              className="relative snap-start shrink-0 w-full overflow-hidden"
              style={{ height: '300px' }}
            >
              {/* Pure CSS background — no JS, GPU composited */}
              <div
                className="absolute inset-0 bg-cover bg-center will-change-transform"
                style={{ backgroundImage: `url("${step.bgImage}")` }}
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" aria-hidden="true" />

              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                <h3 className="text-2xl font-light text-white tracking-wide">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-300 font-light leading-relaxed">{step.description}</p>
                <div className={`mt-4 h-px w-16 bg-gradient-to-r ${step.lineGradient}`} />
              </div>
            </article>
          ))}
        </div>

        {/* Tappable progress segments */}
        <div className="flex gap-1.5 px-5 mt-3" role="tablist" aria-label="Step navigation">
          {steps.map((step, idx) => (
            <button
              key={step.id}
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Go to ${step.title}`}
              onClick={() => scrollTo(idx)}
              className="relative flex-1 h-[3px] bg-gray-200 overflow-hidden"
            >
              <motion.span
                className="absolute inset-y-0 left-0 bg-[#f31524]"
                initial={false}
                animate={{ width: idx <= activeIndex ? '100%' : '0%' }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
            </button>
          ))}
        </div>

        {activeIndex === 0 && (
          <p
            className="text-[10px] text-gray-400 text-center tracking-widest uppercase mt-3 select-none"
            aria-hidden="true"
          >
            Swipe to explore
          </p>
        )}
      </div>

      {/* ── DESKTOP ──────────────────────────────────────── */}
      <div className="hidden sm:block">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.id}
              aria-label={step.title}
              className="group relative min-h-[500px] md:min-h-[600px] lg:min-h-[700px] overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url("${step.bgImage}")` }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.7 }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/0 to-black/80" />
              <motion.div
                className={`absolute inset-0 bg-gradient-to-tr ${step.gradientFrom} via-transparent to-transparent`}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.7 }}
              />

              <motion.div
                className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10 lg:p-12"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="space-y-4 md:space-y-6"
                  whileHover={{ y: -16 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-base md:text-lg lg:text-xl text-gray-300 font-light leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                  <div className="pt-2 overflow-hidden">
                    <motion.div
                      className={`h-px bg-gradient-to-r ${step.lineGradient}`}
                      initial={{ width: '4rem' }}
                      whileHover={{ width: '8rem' }}
                      transition={{ duration: 0.7 }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </article>
          ))}
        </div>

        {/* Animated dashed flow line */}
        <div
          className="hidden md:block absolute top-1/2 left-0 right-0 -translate-y-1/2 pointer-events-none px-12"
          aria-hidden="true"
        >
          <svg className="w-full h-2" viewBox="0 0 100 2" preserveAspectRatio="none">
            <defs>
              <linearGradient id="workflowFlowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#f31524" stopOpacity="0.6" />
                <stop offset="50%"  stopColor="#f31524" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f31524" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <motion.line
              x1="0" y1="1" x2="100" y2="1"
              stroke="url(#workflowFlowGradient)"
              strokeWidth="0.5"
              strokeDasharray="4,4"
              opacity="0.4"
              animate={{ strokeDashoffset: [0, 8] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        </div>

        {/* Column dividers */}
        {steps.map((_, index) =>
          index < steps.length - 1 ? (
            <div
              key={`divider-${index}`}
              aria-hidden="true"
              className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block"
              style={{ left: `calc(${((index + 1) / steps.length) * 100}% - 0.5px)` }}
            />
          ) : null
        )}
      </div>

    </section>
  );
}