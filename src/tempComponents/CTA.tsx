"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const BENEFITS = [
  "Expert Consultation",
  "Customized Machine Configuration",
  "Installation & Ongoing Support",
];

export default function FinalCTA() {
  return (
    <section className="relative bg-black text-white py-28 lg:py-36 overflow-hidden">

      {/* Subtle Red Accent Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#f31524]/10 blur-[140px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-6 mb-10">
          <span className="w-12 h-px bg-[#f31524]" />
          <span className="text-xs uppercase tracking-[0.35em] text-[#f31524] font-medium">
            Get Started
          </span>
          <span className="w-12 h-px bg-[#f31524]" />
        </div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1] font-medium tracking-tight"
        >
          Ready to Upgrade
          <span className="block text-neutral-500 mt-2">
            Your Production Capability?
          </span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="mt-8 text-lg text-neutral-400 leading-relaxed max-w-2xl mx-auto"
        >
          Partner with Laser Technologies to enhance productivity,
          precision, and ROI across your manufacturing operations.
        </motion.p>

        {/* Benefits Row */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          {BENEFITS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              viewport={{ once: true }}
              className="border border-white/10 bg-neutral-900 px-6 py-5 flex items-center justify-center gap-3 hover:border-[#f31524]/40 transition-colors duration-300"
            >
              <CheckCircle2 className="w-4 h-4 text-[#f31524]" />
              <span className="text-sm text-neutral-300 font-medium">
                {item}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <button
            className="
              relative
              bg-[#f31524]
              text-white
              px-14
              py-5
              uppercase
              tracking-[0.25em]
              text-md
              font-medium
              border
              border-[#f31524]
              hover:bg-black
              hover:text-[#f31524]
              transition-all
              duration-300
            "
          >
            Contact Us for a Demo
          </button>
        </motion.div>

      </div>
    </section>
  );
}
