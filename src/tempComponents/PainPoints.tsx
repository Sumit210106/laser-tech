"use client";

import { motion, type Transition } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PAIN_POINTS = [
  {
    pain: "Inconsistent cutting quality",
    solution:
      "High-precision cutting with minimal deviation across every run",
  },
  {
    pain: "Excessive rework & wastage",
    solution:
      "Clean edge finish and accurate output — first time, every time",
  },
  {
    pain: "Slow production cycles",
    solution:
      "High-speed cutting with seamless automation integration",
  },
  {
    pain: "Frequent breakdowns",
    solution:
      "Robust machine build with reliable, industrial-grade components",
  },
  {
    pain: "Lack of service support",
    solution:
      "Dedicated technical and field service team across India",
  },
  {
    pain: "High operational cost",
    solution:
      "Energy-efficient fiber laser technology with lower running costs",
  },
] as const;

/* Properly typed cubic-bezier easing */
const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: {
    duration: 0.6,
    delay,
    ease: easing,
  } satisfies Transition,
});

export default function PainPoints() {
  return (
    <section className="bg-white text-black py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="max-w-4xl">
          <div className="flex items-center gap-5 mb-8">
            <span className="w-12 h-px bg-red-600" />
            <span className="text-xs tracking-[0.35em] uppercase text-red-600 font-medium">
              Problems We Solve
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1] font-medium">
            Eliminating Operational
            <span className="block text-neutral-500">
              Inefficiencies at Scale
            </span>
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-neutral-600 max-w-2xl">
            Industrial operations demand precision, reliability, and speed.
            Our engineering solutions are built to directly address the
            most critical production challenges.
          </p>
        </motion.div>

        {/* Table */}
        <div className="mt-20 border-t border-neutral-200">
          {PAIN_POINTS.map((item, idx) => (
            <motion.div
              key={idx}
              {...fadeUp(0.15 + idx * 0.08)}
              className="relative grid md:grid-cols-2 border-b border-neutral-200"
            >
              {/* Left - Pain */}
              <div className="px-6 py-8 md:px-10 md:py-10 bg-neutral-50">
                <p className="text-xs tracking-[0.3em] uppercase text-neutral-400 font-medium mb-4">
                  The Challenge
                </p>
                <p className="text-base md:text-lg text-neutral-700 leading-relaxed font-medium">
                  {item.pain}
                </p>
              </div>

              {/* Divider Arrow (Desktop only) */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 w-9 h-9 items-center justify-center">
                <ArrowRight
                  size={18}
                  strokeWidth={1.6}
                  className="text-white"
                />
              </div>

              {/* Right - Solution */}
              <div className="px-6 py-8 md:px-10 md:py-10 bg-white">
                <p className="text-xs tracking-[0.3em] uppercase text-red-600 font-medium mb-4">
                  Our Solution
                </p>
                <p className="text-base md:text-lg leading-relaxed font-medium text-black">
                  {item.solution}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
