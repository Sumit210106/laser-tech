"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Transition } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    q: "Can this machine cut my material?",
    a: "Yes. Our fiber laser cutting machines cut Mild Steel, Stainless Steel, Aluminum, Brass and Copper with industrial precision.",
  },
  {
    q: "What thickness can it cut?",
    a: "Up to 40 mm Mild Steel — the most demanded industrial thickness. Beyond this, plasma cutting is typically considered.",
  },
  {
    q: "What is the maximum sheet size?",
    a: "Customized sheet sizes up to 24m x 3m depending on application requirements.",
  },
  {
    q: "What is the power range?",
    a: "Available up to 30 kW — suitable for both thin and thick sheet cutting applications.",
  },
  {
    q: "What is the delivery time?",
    a: "Minimum delivery timeline starts from 30 days depending on configuration and customization.",
  },
  {
    q: "What is the price range?",
    a: "₹28 Lakhs to ₹2.5 Crores depending on power, size and automation level.",
  },
  {
    q: "Why are you more expensive than others?",
    a: "Higher-grade components, strong service infrastructure, faster delivery timelines, laser source & cutting head backup, and a strong installation base.",
  },
  {
    q: "What about resale value?",
    a: "Resale value is generally low across all laser machines and is not a major investment decision factor.",
  },
  {
    q: "What about AMC and maintenance cost?",
    a: "AMC depends on usage and service scope, supported by our dedicated nationwide service team.",
  },
];

const ease: Transition = { duration: 0.35, ease: "easeOut" };

export default function FAQDecisionSupport() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-px bg-[#f31524]" />
            <span className="text-xs tracking-[0.35em] uppercase text-[#f31524] font-medium">
              Decision Support
            </span>
          </div>

          <h2 className="text-5xl lg:text-6xl leading-[1.05] font-light text-[#0f172a]">
            Critical Questions
            <br />
            <span className="text-neutral-400">
              Before You Invest
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-600 font-light">
            Clear, direct answers to the most important buying questions asked by industrial manufacturers.
          </p>
        </div>

        {/* Accordion */}
        <div className="border border-neutral-200 bg-gray-100">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="border-b border-neutral-200 last:border-b-0 ">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between px-10 py-8 text-left bg-gray-50
                   hover:bg-neutral-50 transition-colors duration-300"
                >
                  <span className="text-lg font-medium text-[#0f172a] leading-snug ">
                    {item.q}
                  </span>

                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#f31524]" : "text-neutral-400 "
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={ease}
                      className="overflow-hidden bg-white"
                    >
                      <div className="px-10 pb-10">
                        <div className="pl-6 mt-4 border-l-2 border-[#f31524]/20">
                          <p className="text-neutral-600 leading-[1.9] text-md font-medium">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
