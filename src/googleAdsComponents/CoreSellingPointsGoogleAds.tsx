"use client";

import { motion } from "framer-motion";
import {
  Layers,
  SlidersHorizontal,
  Target,
  Cpu,
  Shield,
  Zap,
} from "lucide-react";

const POINTS = [
  {
    num: "01",
    icon: Layers,
    front: "Wide Material Compatibility",
    subtitle: "Versatility Across Materials & Thickness",
    back: "Capable of cutting Mild Steel, Stainless Steel, Aluminum, Brass, Copper and other industrial metals with consistent precision across varied thickness ranges.",
  },
  {
    num: "02",
    icon: SlidersHorizontal,
    front: "Multiple Bed Sizes & Power Options",
    subtitle: "Flexible Machine Capacity Range",
    back: "Available in various bed sizes and power configurations suitable for small workshops to large-scale industrial production.",
  },
  {
    num: "03",
    icon: Target,
    front: "First-Time-Right Cutting",
    subtitle: "High Precision & Minimal Rework",
    back: "Engineered for high repeatability and superior edge quality, reducing secondary processing and minimizing material wastage.",
  },
  {
    num: "04",
    icon: Cpu,
    front: "Smart & Automated Operations",
    subtitle: "Automation-Driven Efficiency",
    back: "Features such as auto-focus cutting heads, exchange tables, nesting software integration, and automation-ready configurations to boost productivity.",
  },
  {
    num: "05",
    icon: Shield,
    front: "Built for Heavy-Duty Performance",
    subtitle: "Robust Industrial Build Quality",
    back: "Rigid machine structure designed for vibration control, long-term durability, and stable high-speed cutting operations.",
  },
  {
    num: "06",
    icon: Zap,
    front: "Optimized Operating Costs",
    subtitle: "Energy Efficient & Cost Effective",
    back: "Fiber laser technology ensures lower power consumption, reduced maintenance needs, and improved ROI over time.",
  },
] as const;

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
      className="relative bg-white pt-24 overflow-hidden"
      aria-labelledby="csp-heading"
    >
      {/* Subtle background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f31524] opacity-[0.04] blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-900 opacity-[0.04] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-medium mb-6 text-gray-900 leading-tight">
            What Sets Us
            <span className="text-[#f31524]"> Apart</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
            High-performance laser machines that combine innovation, durability,
            and cutting-edge engineering.
          </p>
        </motion.div>

        {/* 3-column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-black/10 border border-black/10">
          {POINTS.map((p, i) => {
            const Icon = p.icon;
            const anim = entrance(i * 0.07);
            return (
              <motion.div
                key={p.num}
                initial={anim.initial}
                whileInView={anim.whileInView}
                viewport={anim.viewport}
                transition={anim.transition}
                className="group relative bg-white overflow-hidden cursor-default"
              >
                {/* Red top border on hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#f31524] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="p-8 sm:p-10 flex flex-col gap-5 min-h-[220px]">
                  {/* Number */}
                  <span className="text-xs tracking-[0.22em] text-black/20">
                    {p.num}
                  </span>

                  {/* Icon */}
                  <div className="w-10 h-10 flex items-center justify-center border border-black/10 group-hover:border-[#f31524] group-hover:bg-[#f31524] transition-all duration-300">
                    <Icon className="w-5 h-5 text-black/50 group-hover:text-white transition-colors duration-300" />
                  </div>

                  {/* Front Title */}
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#f31524] mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {p.subtitle}
                    </p>
                    <h3 className="text-lg text-gray-900 leading-snug">
                      {p.front}
                    </h3>
                  </div>

                  {/* Back text — slides in on hover */}
                  <p className="text-sm text-gray-500 leading-relaxed font-medium max-h-0 overflow-hidden opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                    {p.back}
                  </p>
                </div>

                {/* Bottom red line */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#f31524] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}