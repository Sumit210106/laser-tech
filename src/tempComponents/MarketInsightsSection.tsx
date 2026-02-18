"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Zap, Settings } from "lucide-react";

export default function MarketInsightsSection() {
  return (
    <section className="bg-black text-white py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ───────── HEADER ───────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-px bg-[#f31524]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#f31524]">
              Market Intelligence
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight font-medium">
            Industry & Buying Trends
          </h2>

          <p className="mt-6 text-neutral-400 leading-relaxed">
            Real-world demand patterns and buyer priorities across industries.
          </p>
        </motion.div>

      {/* ───────── BENTO GRID ───────── */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

  {/* Row 1 */}
  <BentoCard
    icon={TrendingUp}
    title="Most Demanded Materials"
    items={[
      "Mild Steel (Highest demand)",
      "Stainless Steel (Very frequent)",
      "Aluminum",
      "Brass & Copper (Application specific)",
    ]}
  />

  <BentoCard
    icon={Users}
    title="Industries Approaching Us"
    items={[
      "Sheet Metal Fabrication",
      "Automotive Industry",
      "Electrical Panels",
      "Heavy Engineering",
      "Furniture & Cabinets",
      "Agricultural Equipment",
    ]}
  />

  <BentoCard
    icon={Zap}
    title="Machine Power Preference"
    items={[
      "≤ 6 kW – Compact machines preferred",
      "> 6 kW – Large bed size machines preferred",
      "Most Popular: 3 kW & 6 kW",
    ]}
  />

  {/* Row 2 – Wider Decision Block */}
  <BentoCard
    className="lg:col-span-2"
    icon={Settings}
    title="Key Decision Factors"
    numbered
    items={[
      "Price",
      "Brand Trust",
      "Return on Investment (ROI)",
      "Service Support",
      "Accuracy",
      "Speed",
      "Energy Efficiency",
    ]}
  />

  {/* Supporting Info Block */}
  <KpiCard
    label="Market Snapshot"
    value="0.8 – 40 mm"
    sub="Mild Steel Thickness Range"
  />

</div>

{/* KPI STRIP */}
<div className="mt-8 md:mt-6 grid sm:grid-cols-2 gap-6">
  <KpiCard
    label="Common Thickness"
    value="0.8 – 40 mm"
    sub="Mild Steel"
  />
  <KpiCard
    label="Popular Sheet Sizes"
    value="3m × 1.5m"
    sub="& 6m × 2.5m"
  />
</div>


      </div>
    </section>
  );
}

/* ───────────────────────────────── */

interface BentoCardProps {
  title: string;
  items: string[];
  icon: any;
  numbered?: boolean;
  className?: string;
}

function BentoCard({
  title,
  items,
  icon: Icon,
  numbered = false,
  className = "",
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`bg-neutral-900 border border-white/10 p-8 sm:p-10 ${className}`}
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="w-10 h-10 flex items-center justify-center border border-white/10">
          <Icon className="w-5 h-5 text-[#f31524]" />
        </div>
        <h3 className="text-lg sm:text-xl font-medium">
          {title}
        </h3>
      </div>

      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-4">
            {numbered ? (
              <span className="text-[#f31524] text-md mt-[2px]">
                {index + 1}.
              </span>
            ) : (
              <span className="mt-[8px] w-1.5 h-1.5 bg-[#f31524]" />
            )}
            <span className="text-neutral-400 leading-relaxed">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ───────────────────────────────── */

function KpiCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-neutral-900 border border-white/10 p-8 flex flex-col justify-center"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">
        {label}
      </p>
      <p className="text-2xl sm:text-3xl font-medium text-white">
        {value}
      </p>
      <p className="text-neutral-500 text-md mt-2">
        {sub}
      </p>
    </motion.div>
  );
}
