"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  SlidersHorizontal,
  Target,
  Cpu,
  Shield,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const POINTS = [
  {
    num: "01",
    icon: Layers,
    front: "Wide Material Compatibility",
    title : "Versatility Across Materials & Thickness" ,
    back: "Capable of cutting Mild Steel, Stainless Steel, Aluminum, Brass, Copper and other industrial metals with consistent precision across varied thickness ranges.",
  },
  {
    num: "02",
    icon: SlidersHorizontal,
    front: "Multiple Bed Sizes & Power Options",
    title : "Flexible Machine Capacity Range" ,
    back: "Available in various bed sizes and power configurations suitable for small workshops to large-scale industrial production.",
  },
  {
    num: "03",
    icon: Target,
    front: "First-Time-Right Cutting",
    title : "High Precision & Minimal Rework" ,
    back: "Engineered for high repeatability and superior edge quality, reducing secondary processing and minimizing material wastage.",
  },
  {
    num: "04",
    icon: Cpu,
    front: "Smart & Automated Operations",
    title : "Automation-Driven Efficiency" ,
    back: "Features such as auto-focus cutting heads, exchange tables, nesting software integration, and automation-ready configurations to boost productivity.",
  },
  {
    num: "05",
    icon: Shield,
    front: "Built for Heavy-Duty Performance",
    title : "Robust Industrial Build Quality" ,
    back: "Rigid machine structure designed for vibration control, long-term durability, and stable high-speed cutting operations.",
  },
  {
    num: "06",
    icon: Zap,
    front: "Optimized Operating Costs",
    title : "Energy Efficient & Cost Effective" ,
    back: "Fiber laser technology ensures lower power consumption, reduced maintenance needs, and improved ROI over time.",
  },
] as const;

const DESKTOP_PER_PAGE = 3;
const DESKTOP_PAGES = Math.ceil(POINTS.length / DESKTOP_PER_PAGE);
const MOBILE_TOTAL = POINTS.length;

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return mobile;
}

const slideVariants = {
  enter: (d: number) => ({ x: d > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? -40 : 40, opacity: 0 }),
};

export default function CoreValueCarousel() {
  const isMobile = useIsMobile();
  const totalPages = isMobile ? MOBILE_TOTAL : DESKTOP_PAGES;

  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const paused = useRef(false);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const paginate = useCallback(
    (dir: number) => {
      setDirection(dir);
      setPage((p) => (p + dir + totalPages) % totalPages);
    },
    [totalPages],
  );

  const goTo = useCallback(
    (idx: number) => {
      setDirection(idx > page ? 1 : -1);
      setPage(idx);
    },
    [page],
  );

  useEffect(() => {
    autoRef.current = setInterval(() => {
      if (!paused.current) paginate(1);
    }, 5000);
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [paginate]);

  useEffect(() => {
    setPage((p) => Math.min(p, totalPages - 1));
  }, [isMobile, totalPages]);

  const visiblePoints = isMobile
    ? [POINTS[page]]
    : POINTS.slice(
        page * DESKTOP_PER_PAGE,
        page * DESKTOP_PER_PAGE + DESKTOP_PER_PAGE,
      );

  return (
    <section className="relative pt-28 overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-white">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f31524] filter blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gray-900 filter blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#f31524]/60 filter blur-3xl"></div>
      </div>
      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-20 sm:mb-28"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-primary font-medium mb-8 text-gray-900 leading-tight">
            What Sets Us 
            <span className="text-[#f31524]"> Apart</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed bg-transparent">
            High-performance laser machines that combine innovation, durability, and cutting-edge engineering.
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          onMouseEnter={() => {
            paused.current = true;
          }}
          onMouseLeave={() => {
            paused.current = false;
          }}
        >
          <div className="overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={`${isMobile ? "m" : "d"}-${page}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {isMobile ? (
                  /* ── Mobile: simple single card ── */
                  <div className="flex flex-col gap-6">
                    {visiblePoints.map((p) => {
                      const Icon = p.icon;
                      return (
                        <div key={p.num} className="flex flex-col gap-5">
                          <Icon
                            className="text-[#f31524] w-10 h-10"
                            strokeWidth={1.4}
                          />
                          <h3 className="text-gray-900 font-normal text-2xl leading-snug">
                            {p.title}
                          </h3>
                          <h4 className="text-red-500 font-normal text-xl leading-snug">
                            {p.front}
                          </h4>
                          <p className="text-gray-500 leading-relaxed text-[15px]">
                            {p.back}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /*
                   * ── Desktop: THE ALIGNMENT GRID ──
                   *
                   * We use a single CSS grid with:
                   *   - 3 columns (one per card)
                   *   - 3 explicit rows: [icon] [title] [body]
                   *
                   * Every card's icon goes into row 1, title into row 2, body into row 3.
                   * Because they all share the SAME grid rows, CSS grid makes each row
                   * exactly as tall as the tallest item in that row — so all icons,
                   * all titles, and all body texts are perfectly level with each other.
                   */
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gridTemplateRows: "auto auto auto",
                      columnGap: "5rem",
                    }}
                  >
                    {visiblePoints.map((p, colIdx) => {
                      const Icon = p.icon;
                      const col = colIdx + 1;
                      return (
                        <div
                          key={p.num}
                          style={{
                            // Place this card in its column, spanning all 3 rows
                            gridColumn: col,
                            gridRow: "1 / 4",
                            // Use display:contents so children participate directly in the grid
                            display: "contents",
                          }}
                        >
                          {/* Icon — row 1 */}
                          <div
                            style={{
                              gridColumn: col,
                              gridRow: 1,
                              paddingBottom: "2.5rem",
                              display: "flex",
                              alignItems: "flex-start",
                            }}
                          >
                            <Icon
                              className="text-[#f31524]"
                              style={{ width: 42, height: 42 }}
                              strokeWidth={1.4}
                            />
                          </div>

                          {/* Title — row 2 */}
                          <div
                            style={{
                              gridColumn: col,
                              gridRow: 2,
                              paddingBottom: "1.25rem",
                              display: "flex",
                              alignItems: "flex-start",
                            }}
                          >
                            <h3
                              className="text-gray-900 font-normal leading-snug"
                              style={{
                                fontSize: "clamp(1.2rem, 1.6vw, 1.5rem)",
                              }}
                            >
                              {p.title}
                            </h3>
                          </div>

                          {/* Body — row 3 */}
                          <div
                            style={{
                              gridColumn: col,
                              gridRow: 3,
                              display: "flex",
                              alignItems: "flex-start",
                            }}
                          >
                            <p
                              className="text-red-500 font-medium text-lg leading-relaxed pb-4 " 
                            >
                              {p.front}
                            </p>
                          </div>
                          {/* Body — row 4 */}
                          <div
                            style={{
                              gridColumn: col,
                              gridRow: 4,
                              display: "flex",
                              alignItems: "flex-start",
                            }}
                          >
                            <p
                              className="text-gray-500 leading-relaxed"
                              style={{ fontSize: "clamp(0.875rem, 1vw, 1rem)" }}
                            >
                              {p.back}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-16 pt-7 ">
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === page ? 24 : 7,
                    height: 7,
                    backgroundColor: i === page ? "#f31524" : "#d1d5db",
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  paginate(-1);
                  paused.current = true;
                }}
                aria-label="Previous"
                className="group w-10 h-10 border border-gray-300 hover:border-[#f31524] bg-white hover:bg-[#f31524] flex items-center justify-center transition-all duration-200"
              >
                <ChevronLeft className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors duration-200" />
              </button>
              <button
                onClick={() => {
                  paginate(1);
                  paused.current = true;
                }}
                aria-label="Next"
                className="group w-10 h-10 border border-gray-300 hover:border-[#f31524] bg-white hover:bg-[#f31524] flex items-center justify-center transition-all duration-200"
              >
                <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors duration-200" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
