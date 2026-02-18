"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import {
  FaCarSide,
  FaIndustry,
  FaBolt,
  FaCogs,
  FaTractor,
  FaWrench,
} from "react-icons/fa";
import { motion } from "framer-motion";

/* ───────── DATA ───────── */

const INDUSTRIES = [
  {
    label: "Automotive & Auto Components",
    icon: FaCarSide,
    img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    label: "Sheet Metal Fabrication",
    icon: FaIndustry,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuzUI9blpz1QX7E-Fr-RPWx1_KHkWP6bm3FQ&s",
  },
  {
    label: "Electrical Panel Manufacturing",
    icon: FaBolt,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfNM1AQ2cIKaNEp4EanqgGp0aUtntTXY3Pxw&s",
  },
  {
    label: "Heavy Engineering",
    icon: FaCogs,
    img: "https://media.istockphoto.com/id/1224034141/photo/following-shot-of-heavy-industry-engineers-walking-through-manufacturing-factory-in-the.jpg?s=612x612&w=0&k=20&c=F-FC66CE-36-l4afAuJDt_IXEg_6b3mhH3hWxFTOcNI=",
  },
  {
    label: "Agricultural Equipment",
    icon: FaTractor,
    img: "https://images.pexels.com/photos/163752/harvest-grain-combine-arable-farming-163752.jpeg?cs=srgb&dl=pexels-pixabay-163752.jpg&fm=jpg",
  },
  {
    label: "Industrial Machinery Parts",
    icon: FaWrench,
    img: "https://thumbs.dreamstime.com/b/machinery-parts-6472035.jpg",
  },
];

const APPLICATIONS = [
  "Precision Sheet Cutting",
  "Tube & Pipe Profiling",
  "Component Manufacturing",
  "Structural Fabrication",
];

/* ───────── COMPONENT ───────── */

export default function IndustryApplications() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  /* Responsive */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setItemsPerView(3);
      else if (window.innerWidth >= 640) setItemsPerView(2);
      else setItemsPerView(1);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, INDUSTRIES.length - itemsPerView);
  const slideWidth = 100 / itemsPerView;

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  /* Autoplay */
  useEffect(() => {
    if (isHovered) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) =>
        prev >= maxIndex ? 0 : prev + 1
      );
    }, 4000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [maxIndex, isHovered]);

  return (
    <section className="bg-black text-white py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ───── HEADER ───── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-10 h-px bg-[#f31524]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#f31524] font-medium">
                Industries Served
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-medium leading-tight">
              Industry Applications
            </h2>

            <p className="mt-6 text-neutral-400 leading-relaxed">
              Engineered laser solutions tailored to the operational
              demands of diverse industrial sectors.
            </p>
          </div>

          {/* Controls */}
          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              className="w-11 h-11 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextSlide}
              className="w-11 h-11 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* ───── CAROUSEL ───── */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div
            className="flex gap-6"
            animate={{ x: `-${currentIndex * slideWidth}%` }}
            transition={{ type: "spring", stiffness: 250, damping: 30 }}
          >
            {INDUSTRIES.map((industry, idx) => {
              const Icon = industry.icon;

              return (
                <div
                  key={idx}
                  className="relative h-[380px] flex-shrink-0 border border-white/10 overflow-hidden group"
                  style={{ flex: `0 0 ${slideWidth}%` }}
                >
                  {/* Image */}
                  <img
                    src={industry.img}
                    alt={industry.label}
                    className="absolute inset-0 w-full h-full object-cover  group-hover:scale-105 transition-all duration-700"
                  />

                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/70 group-hover:bg-black/40 transition-all duration-500" />

                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
                    <Icon className="text-4xl text-white/60 mb-6 group-hover:text-white transition-colors duration-300" />
                    <h3 className="text-lg font-medium text-white max-w-xs">
                      {industry.label}
                    </h3>
                    <div className="w-8 h-px bg-[#f31524] mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* ───── KEY CAPABILITIES ───── */}
        <div className="mt-24 border-t border-white/10 pt-12">
          <div className="flex flex-col md:flex-row md:items-center gap-8">

            <span className="text-xs uppercase tracking-[0.25em] text-neutral-500 md:w-48">
              Key Capabilities
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 flex-1">
              {APPLICATIONS.map((app, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 border border-white/10 px-5 py-4 hover:border-[#f31524]/50 transition-colors duration-300"
                >
                  <div className="w-7 h-7 flex items-center justify-center bg-[#f31524]/10">
                    <Check className="w-4 h-4 text-[#f31524]" />
                  </div>

                  <span className="text-sm text-neutral-300 leading-snug">
                    {app}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
