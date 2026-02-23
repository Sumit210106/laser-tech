"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const POINTS = [
  {
    num: "01",
    subtitle: "Versatility Across Materials & Thickness",
    front: "Wide Material Compatibility",
    back: "Capable of cutting Mild Steel, Stainless Steel, Aluminum, Brass, Copper and other industrial metals with consistent precision across varied thickness ranges.",
    image:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/core-selling/Versatility%20.png",
  },
  {
    num: "02",
    subtitle: "Flexible Machine Capacity Range",
    front: "Multiple Bed Sizes & Power Options",
    back: "Available in various bed sizes and power configurations suitable for small workshops to large-scale industrial production.",
    image:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/core-selling/Flexible.png",
  },
  {
    num: "03",
    subtitle: "High Precision & Minimal Rework",
    front: "First-Time-Right Cutting",
    back: "Engineered for high repeatability and superior edge quality, reducing secondary processing and minimizing material wastage.",
    image:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/core-selling/High%20Precision.jpg",
  },
  {
    num: "04",
    subtitle: "Automation-Driven Efficiency",
    front: "Smart & Automated Operations",
    back: "Features such as auto-focus cutting heads, exchange tables, nesting software integration, and automation-ready configurations to boost productivity.",
    image:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/core-selling/Automation.jpg",
  },
  {
    num: "05",
    subtitle: "Robust Industrial Build Quality",
    front: "Built for Heavy-Duty Performance",
    back: "Rigid machine structure designed for vibration control, long-term durability, and stable high-speed cutting operations.",
    image:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/core-selling/Robust.jpg",
  },
  {
    num: "06",
    subtitle: "Energy Efficient & Cost Effective",
    front: "Optimized Operating Costs",
    back: "Fiber laser technology ensures lower power consumption, reduced maintenance needs, and improved ROI over time.",
    image:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/core-selling/Energy%20efficient.png",
  },
] as const;

/* ─── Animation Factory ───────────────────────────────── */
const entrance = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: {
    duration: 0.52,
    delay,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  },
});

export default function CoreSellingPoints() {
  return (
    <section
      className="relative bg-white py-12 mb-2  overflow-hidden"
      aria-labelledby="csp-heading"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f31524] opacity-[0.04] blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gray-900 opacity-[0.04] blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-[#f31524] opacity-[0.03] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20 bg-transparent"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-primary font-medium mb-8 text-gray-900 leading-tight">
            What sets us 
            <span className="text-[#f31524]"> Apart</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed bg-transparent">
            High-performance laser machines that combine innovation, durability,
            and cutting-edge engineering.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <FlipCard {...entrance(0)} spanClass="lg:col-span-2" p={POINTS[0]} />
          <FlipCard {...entrance(0.06)} spanClass="" p={POINTS[1]} />
          <FlipCard {...entrance(0.12)} spanClass="" p={POINTS[2]} />
          <FlipCard {...entrance(0.08)} spanClass="" p={POINTS[3]} />
          <FlipCard {...entrance(0.14)} spanClass="" p={POINTS[4]} />
          <FlipCard
            {...entrance(0.2)}
            spanClass="lg:col-span-2"
            p={POINTS[5]}
          />
        </div>
      </div>
    </section>
  );
}

interface FlipCardProps extends ReturnType<typeof entrance> {
  spanClass: string;
  p: (typeof POINTS)[number];
}

function FlipCard({
  initial,
  whileInView,
  viewport,
  transition,
  spanClass,
  p,
}: FlipCardProps) {
  const { num, subtitle, front, back, image } = p;
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((v) => !v);
        }
      }}
      className={`${spanClass} [perspective:1200px] cursor-pointer min-h-[240px] sm:min-h-[260px] lg:min-h-[280px]`}
    >
      <div
        className={`relative w-full h-full [transform-style:preserve-3d] transition-transform duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* FRONT */}
        <div
          className="absolute border border-black/10 inset-0 [backface-visibility:hidden] flex flex-col justify-between p-6 sm:p-7 bg-cover bg-center shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.10)] transition-shadow duration-300 before:absolute before:inset-0 before:bg-black/40"
          style={{ backgroundImage: `url('${image}')` }}
        >
          <div className="relative z-10 flex items-start justify-between">
            <span className="text-md tracking-widest text-white/60">{num}</span>
          </div>

          <div className="relative z-10 flex flex-col gap-2 mt-6">
            <span className="text-sm tracking-[0.18em] uppercase text-white/70">
              {subtitle}
            </span>
            <h3 className="text-2xl md:text-2xl leading-snug text-white">
              {front}
            </h3>
          </div>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col p-6 sm:p-7 bg-[#0c0c0c] border-t-2 border-t-[#f31524] shadow-[0_2px_16px_rgba(0,0,0,0.12)]">
          <div className="flex flex-col gap-3 flex-1 mt-5 overflow-y-auto pr-1">
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#f31524]">
              {subtitle}
            </span>
            <div className="w-8 h-px bg-white/10" />
            <p className="text-sm leading-[1.85] text-[#a1a1aa]">{back}</p>
          </div>

          <span className="self-end mt-4 text-xs tracking-widest text-white/[0.08]">
            {num}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
