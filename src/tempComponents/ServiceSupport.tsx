"use client";

import { motion, type Transition } from "framer-motion";
import { MessageSquare, Wrench, Headphones, Settings } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Pre-Sales Support",
    label: "Before You Buy",
    Icon: MessageSquare,
    items: [
      "Application consultation tailored to your production requirements",
      "Material compatibility guidance across metals and thickness ranges",
      "Machine configuration recommendations based on output volume",
    ],
  },
  {
    num: "02",
    title: "Installation & Training",
    label: "Getting You Started",
    Icon: Wrench,
    items: [
      "On-site installation by certified service engineers",
      "Operator training for safe and efficient machine use",
      "Software and nesting training for optimized material yield",
    ],
  },
  {
    num: "03",
    title: "After-Sales Support",
    label: "Ongoing Assurance",
    Icon: Headphones,
    items: [
      "Dedicated service team for rapid assistance",
      "Remote and on-site technical support",
      "Spare parts availability with defined lead times",
      "Preventive maintenance guidance to reduce downtime",
    ],
  },
  {
    num: "04",
    title: "Out-of-Warranty Support",
    label: "Long-Term Partnership",
    Icon: Settings,
    items: [
      "Service support beyond warranty coverage",
      "Upgrade and component replacement programs",
      "AMC (Annual Maintenance Contract) options",
    ],
  },
] as const;

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: {
    duration: 0.7,
    delay,
    ease: easing,
  } satisfies Transition,
});

export default function ServiceSupport() {
  return (
    <section className="relative bg-white py-28 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f31524] opacity-[0.04] blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gray-900 opacity-[0.04] blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-[#f31524] opacity-[0.03] blur-3xl" />
      </div>

        {/* ───────── OG HEADER STYLE ───────── */}
        <motion.div {...fadeUp(0)} className="mb-24">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-8">
            <span className="w-10 h-px bg-[#f31524]" />
            <span className="text-xs tracking-[0.35em] uppercase text-[#f31524] font-medium">
              Lifecycle Support
            </span>
          </div>

          {/* Heading + Right Paragraph Layout */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-light text-[#0f172a]">
              Structured Service
              <br />
              <span className="text-neutral-400">
                Across Every Stage
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-neutral-600 lg:max-w-md font-light">
              A clearly defined lifecycle framework engineered to ensure
              operational continuity, reliability, and long-term machine
              performance.
            </p>
          </div>
        </motion.div>

        {/* ───────── STEPS ───────── */}
        <div className="flex flex-col">
          {STEPS.map((step, idx) => (
            <StepRow key={idx} step={step} idx={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ───────── ROW COMPONENT ───────── */

interface RowProps {
  step: (typeof STEPS)[number];
  idx: number;
}

function StepRow({ step, idx }: RowProps) {
  const { Icon, title, label, items, num } = step;
  const isEven = idx % 2 === 0;

  return (
    <motion.div
      {...fadeUp(idx * 0.12)}
      className="group relative grid lg:grid-cols-2 border-t border-neutral-200 first:border-t-0"
    >
      {/* ─── IDENTITY PANEL ─── */}
      <div className={`${isEven ? "lg:order-1" : "lg:order-2"} relative`}>
        {/* Ghost Number */}
        <div className="absolute border border-t-2 inset-0 flex items-end pointer-events-none select-none overflow-hidden">
          <span
            style={{
              fontSize: "clamp(90px, 14vw, 180px)",
              fontWeight: 1000,
              color: "transparent",
              WebkitTextStroke: "1px rgba(243,21,36,0.06)",
              letterSpacing: "-0.05em",
              paddingLeft: "2rem",
            }}
          >
            {num}
          </span>
        </div>

        <div className="relative px-10 py-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[#f31524] uppercase tracking-[0.35em] text-sm font-medium">
              {label}
            </span>
            <div className="flex-1 h-px bg-neutral-200" />
          </div>

          <div className="mb-6 w-10 h-10 border border-[#f31524]/30 flex items-center justify-center text-[#f31524] group-hover:bg-[#f31524] group-hover:text-white transition-all duration-300">
            <Icon size={18} strokeWidth={1.5} />
          </div>

          <h3 className="text-[#0f172a] text-2xl sm:text-3xl font-light leading-snug">
            {title}
          </h3>
        </div>
      </div>

      {/* ─── CONTENT PANEL ─── */}
      <div className={`${isEven ? "lg:order-2" : "lg:order-1"} relative`}>
        <div className="px-10  py-16 h-full flex items-center">
          <ul className="flex flex-col w-full">
            {items.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-5 py-6 border-b border-neutral-200 last:border-b-0"
              >
                <span className="text-[#f31524] text-xs tracking-[0.3em] mt-1 font-medium">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="text-neutral-600 leading-relaxed  font-medium text-lg">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
