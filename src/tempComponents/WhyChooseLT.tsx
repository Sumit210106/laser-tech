"use client";

import { motion, type Transition } from "framer-motion";
import { Check } from "lucide-react";

const REASONS = [
  "Comprehensive range of sheet & tube laser cutting machines",
  "Strong technical knowledge & application understanding",
  "Reliable service ecosystem",
  "Proven installations across industries",
  "Long-term performance & durability",
  "Customer-centric solution approach",
] as const;

const STATS = [
  { value: "6500+", label: "Installations Worldwide" },
  { value: "7500+", label: "Industrial Clients" },
  { value: "50+", label: "Service Engineers" },
] as const;

/* Proper cubic-bezier typing */
const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: {
    duration: 0.7,
    delay,
    ease: easing,
  } satisfies Transition,
});

export default function WhyChooseLT() {
  return (
    <section className="relative bg-black text-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <motion.div {...fade(0)} className="max-w-4xl">
          <div className="flex items-center gap-5 mb-8">
            <span className="block w-12 h-px bg-red-600" />
            <span className="text-xs tracking-[0.35em] uppercase text-red-600 font-medium">
              Why Choose Us
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1] font-medium text-white">
            Engineered for Industrial
            <span className="block text-neutral-400">
              Performance & Reliability
            </span>
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-neutral-400 max-w-2xl font-medium">
            Laser Technologies delivers precision-driven laser cutting solutions
            backed by thousands of installations, deep application knowledge,
            and a nationwide service network built for long-term performance.
          </p>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          {...fade(0.2)}
          className="mt-20 border-t border-neutral-800"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-neutral-800">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="py-10 sm:py-14 text-center bg-black"
              >
                <p className="text-4xl sm:text-5xl font-medium text-white">
                  {stat.value}
                </p>
                <p className="mt-4 text-xs tracking-[0.25em] uppercase text-neutral-500 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Reasons Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
          {REASONS.map((reason, idx) => (
            <motion.div
              key={idx}
              {...fade(0.3 + idx * 0.08)}
              className="flex items-start justify-between border-t border-neutral-800 pt-6"
            >
              <div className="flex items-start gap-5 max-w-md">
                <Check
                  size={18}
                  strokeWidth={1.5}
                  className="text-red-600 mt-1"
                />
                <p className="text-base leading-relaxed text-neutral-300 font-medium">
                  {reason}
                </p>
              </div>

              <span className="text-xs tracking-[0.3em] text-neutral-700 font-medium">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
