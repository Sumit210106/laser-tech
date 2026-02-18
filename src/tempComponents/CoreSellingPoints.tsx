"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Settings,
  Target,
  Cpu,
  Shield,
  Zap,
  Headphones,
} from "lucide-react";

const LOGO_URL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5i0V_mhVdfocR5N-XT34sgyNKQDkS8HwFQg&s";

/* ─── Data ─────────────────────────────────────────────── */
const POINTS = [
  {
    num: "01",
    subtitle: "Versatility Across Materials & Thickness",
    front: "Wide Material Compatibility",
    back:
      "Capable of cutting Mild Steel, Stainless Steel, Aluminum, Brass, Copper and other industrial metals with consistent precision across varied thickness ranges.",
    Icon: Layers,
  },
  {
    num: "02",
    subtitle: "Flexible Machine Capacity Range",
    front: "Multiple Bed Sizes & Power Options",
    back:
      "Available in various bed sizes and power configurations suitable for small workshops to large-scale industrial production.",
    Icon: Settings,
  },
  {
    num: "03",
    subtitle: "High Precision & Minimal Rework",
    front: "First-Time-Right Cutting",
    back:
      "Engineered for high repeatability and superior edge quality, reducing secondary processing and minimizing material wastage.",
    Icon: Target,
  },
  {
    num: "04",
    subtitle: "Automation-Driven Efficiency",
    front: "Smart & Automated Operations",
    back:
      "Features such as auto-focus cutting heads, exchange tables, nesting software integration, and automation-ready configurations to boost productivity.",
    Icon: Cpu,
  },
  {
    num: "05",
    subtitle: "Robust Industrial Build Quality",
    front: "Built for Heavy-Duty Performance",
    back:
      "Rigid machine structure designed for vibration control, long-term durability, and stable high-speed cutting operations.",
    Icon: Shield,
  },
  {
    num: "06",
    subtitle: "Energy Efficient & Cost Effective",
    front: "Optimized Operating Costs",
    back:
      "Fiber laser technology ensures lower power consumption, reduced maintenance needs, and improved ROI over time.",
    Icon: Zap,
  },
  {
    num: "07",
    subtitle: "Reliable After-Sales Support",
    front: "Strong Service Backbone",
    back:
      "Dedicated service engineers, technical assistance, spare parts support, and structured training programs ensure minimal downtime.",
    Icon: Headphones,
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

/* ─────────────────────────────────────────────────────────
   ROOT COMPONENT
───────────────────────────────────────────────────────── */
export default function CoreSellingPoints() {
  return (
    <section
      className="relative bg-white py-16 sm:py-20 lg:py-28 overflow-hidden"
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
          className="mb-10 sm:mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-8 h-px bg-[#f31524]" />
            <span className="text-xs tracking-[0.22em] uppercase text-[#f31524]">
              Why Our Machines
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-16">
            <h2
              id="csp-heading"
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.1] text-[#0f0f0f] font-medium"
            >
              Core Selling Points
            </h2>
          
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <FlipCard {...entrance(0)} spanClass="lg:col-span-2" p={POINTS[0]} />
          <FlipCard {...entrance(0.06)} spanClass="" p={POINTS[1]} />
          <FlipCard {...entrance(0.12)} spanClass="" p={POINTS[2]} />
          <FlipCard {...entrance(0.08)} spanClass="" p={POINTS[3]} />
          <FlipCard {...entrance(0.14)} spanClass="" p={POINTS[4]} />
          <FlipCard {...entrance(0.2)} spanClass="lg:col-span-2" p={POINTS[5]} />
          <FlipCard
            {...entrance(0.16)}
            spanClass="sm:col-span-2 lg:col-span-3"
            p={POINTS[6]}
          />
          <LogoCard {...entrance(0.22)} />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   FLIP CARD
───────────────────────────────────────────────────────── */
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
  const { Icon, num, subtitle, front, back } = p;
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
        <div className="absolute border border-black/10 inset-0 [backface-visibility:hidden] flex flex-col justify-between p-6 sm:p-7 bg-white shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.10)] transition-shadow duration-300">
          <div className="flex items-start justify-between">
            <span className="text-md tracking-widest text-gray-200">
              {num}
            </span>
            <div className="w-11 h-11 flex items-center justify-center bg-[#f5f5f5]">
              <Icon className="w-5 h-5 text-[#f31524]" strokeWidth={1.5} />
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-6">
            <span className="text-sm tracking-[0.18em] uppercase text-gray-400">
              {subtitle}
            </span>
            <h3 className="text-2xl md:text-2xl leading-snug text-black">
              {front}
            </h3>
          </div>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col p-6 sm:p-7 bg-[#0c0c0c] border-t-2 border-t-[#f31524] shadow-[0_2px_16px_rgba(0,0,0,0.12)]">
          <div className="w-10 h-10 flex items-center justify-center bg-[#f31524]/10">
            <Icon className="w-5 h-5 text-[#f31524]" strokeWidth={1.5} />
          </div>

          {/* SCROLLABLE CONTENT */}
          <div className="flex flex-col gap-3 flex-1 mt-5 overflow-y-auto pr-1">
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#f31524]">
              {subtitle}
            </span>
            <div className="w-8 h-px bg-white/10" />
            <p className="text-sm leading-[1.85] text-[#a1a1aa]">
              {back}
            </p>
          </div>

          <span className="self-end mt-4 text-xs tracking-widest text-white/[0.08]">
            {num}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────
   LOGO CARD
───────────────────────────────────────────────────────── */
interface LogoCardProps extends ReturnType<typeof entrance> {}

function LogoCard({
  initial,
  whileInView,
  viewport,
  transition,
}: LogoCardProps) {
  if (!LOGO_URL) return null;

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      className="sm:col-span-2 lg:col-span-1 relative overflow-hidden min-h-[240px] sm:min-h-[260px] lg:min-h-[280px] bg-white shadow-[0_2px_16px_rgba(0,0,0,0.06)] flex items-center justify-center"
    >
      <img
        src={LOGO_URL}
        alt="Company logo"
        className="max-w-[160px] max-h-[80px] w-auto h-auto object-contain"
        loading="lazy"
        decoding="async"
      />
    </motion.div>
  );
}
