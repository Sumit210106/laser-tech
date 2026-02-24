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
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="bg-white pt-12 md:pt-16 overflow-x-hidden hover:bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 hover:bg-white">

        {/* Header — sticky, zero extra space when collapsed */}
        <div className="sticky top-0 z-20 bg-white  hover:bg-white pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <button
              onClick={() => {
                setIsExpanded(prev => {
                  if (prev) setOpenIndex(null); // reset open item when collapsing
                  return !prev;
                });
              }}
              className="w-full flex flex-wrap items-center justify-center gap-2 sm:gap-4 py-5 sm:py-6 bg-transparent hover:bg-white"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl hover:bg-white bg-white font-primary font-medium text-gray-900 leading-tight">
                Frequently
                <span className="text-[#f31524]"> Asked Questions</span>
              </h2>
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0"
              >
                <ChevronDown className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-[#f31524]" />
              </motion.div>
            </button>
          </motion.div>
        </div>

        {/* Accordion — only renders + takes space when expanded */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="faq-accordion"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="border border-neutral-200 bg-gray-100 mb-20 mt-6">
                {FAQ_DATA.map((item, index) => {
                  const isOpen = openIndex === index;

                  return (
                    <div
                      key={index}
                      className="border-b border-neutral-200 last:border-b-0"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="w-full flex items-center justify-between px-6 sm:px-10 py-6 sm:py-8 text-left bg-gray-50 hover:bg-neutral-50 transition-colors duration-300"
                      >
                        <span className="text-base sm:text-lg md:text-xl font-medium text-[#0f172a] leading-snug pr-4">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#f31524]" : "text-neutral-400"
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={`answer-${index}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={ease}
                            className="overflow-hidden bg-white"
                          >
                            <div className="px-6 sm:px-10 pb-6 sm:pb-10">
                              <div className="pl-4 sm:pl-6 mt-4 border-l-2 border-[#f31524]/20">
                                <p className="text-neutral-600 leading-[1.9] text-sm sm:text-base font-medium">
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
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}