import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Settings,
  Users,
  Globe2,
  Wrench,
} from "lucide-react";
import { useInView, animate, AnimatePresence } from "framer-motion";

import Testimonials from "../googleAdsComponents/TestimonialGoogleAds";
// import ClientGoogle from "../components/ClientLogoGoogleAds";
// import ProductsGoogle from "../components/ProductsGoogle";
import Banner from "../../public/BannerGoogle.png"
import FormGoogleAds from "../googleAdsComponents/FormGoogleAds";
import CoreSellingPoints from "../googleAdsComponents/CoreSellingPointsGoogleAds";
import IndustryApplications from "./IndustryApplications";
import PainPoints from "./PainPoints";
import ServiceSupport from "./ServiceSupport";
import WhyChooseLT from "./WhyChooseLT";
import FAQSection from "../googleAdsComponents/FAQSectionGoogleAds";
import MarketInsightsSection from "./MarketInsightsSection";
import CTA from './CTA' ;

const METRICS = [
  { id: 1, label: "Machine Installations", value: "6500+", icon: Settings },
  { id: 2, label: "Clients Served", value: "7500+", icon: Users },
  { id: 3, label: "Global Partners", value: "10+", icon: Globe2 },
  { id: 4, label: "Stationed Engineers", value: "50+", icon: Wrench },
];


function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    const match = value.match(/(\d+)(.*)/);
    if (!match) return;
    const end = parseInt(match[1], 10);
    const suffix = match[2];
    const controls = animate(0, end, {
      duration: 2,
      ease: "easeOut",
      onUpdate(v) { el.textContent = Math.floor(v) + suffix; },
    });
    return () => controls.stop();
  }, [value, inView]);

  return (
    <span ref={ref} className="tabular-nums" style={{ opacity: inView ? 1 : 0 }}>
      {value}
    </span>
  );
}

export default function GoogleAds() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-white min-h-screen font-secondary">

      {/* ═══════════ 1. HERO ═══════════ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-zinc-950">
        {/* BG image */}
        <div className="absolute inset-0 z-0">
          <img
            src={Banner}
            alt="Laser Machine"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/40 via-zinc-950/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 py-32 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-[2px] bg-[#f31524]" />
              <span className="text-xs font-primary uppercase tracking-[0.2em] text-[#f31524]">
                Laser Technologies Pvt. Ltd.
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-primary font-light leading-[1.1] text-white mb-8 tracking-tight">
              Industrial Laser Cutting Solutions{" "}
              <span className="text-[#f31524] font-medium">
                Built for Precision, Performance & Reliability
              </span>
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 font-secondary font-light leading-relaxed max-w-2xl mb-12">
              Advanced sheet and tube laser cutting machines designed to deliver
              high accuracy, multi-material capability, and long-term industrial
              performance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={openForm}
                className="inline-flex items-center justify-center gap-3 bg-[#f31524] text-white px-10 py-5 text-lg font-primary font-medium hover:bg-[#d91220] transition-colors duration-300 shadow-lg shadow-[#f31524]/20 group"
              >
                Explore Laser Cutting Machines
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={openForm}
                className="inline-flex items-center justify-center gap-3 text-white px-10 py-5 text-lg font-primary font-medium border border-white/20 bg-white/5 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Talk to an Expert
              </button>
            </div>
          </div>
        </div>
      </section>


      {/* ═══════════ 2. METRICS BAR ═══════════ */}
      <div className="relative z-20 -mt-16 max-w-7xl mx-auto px-6">
        <div className="bg-white shadow-2xl border border-zinc-100 grid grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m, i) => {
            const Icon = m.icon;
            return (
              <div
                key={m.id}
                className={`group p-8 text-center hover:bg-zinc-50 transition-colors duration-300 ${
                  i < METRICS.length - 1 ? "border-r border-zinc-100" : ""
                }`}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#f31524]/10 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-[#f31524]" />
                </div>
                <h3 className="text-3xl font-primary font-medium text-zinc-900 mb-1 tracking-tight">
                  <Counter value={m.value} />
                </h3>
                <p className="text-xs font-primary uppercase tracking-widest text-zinc-400 font-medium">
                  {m.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>


      {/* ═══════════ 3. TRUST INDICATORS ═══════════ */}

        

      {/* ═══════════ 5. CORE SELLING POINTS ═══════════ */}
      <CoreSellingPoints />
      {/* ═══════════ 7. INDUSTRY APPLICATIONS ═══════════ */}
      <IndustryApplications />

      {/* ═══════════ 8. PAIN POINTS ═══════════ */}
      <PainPoints />
      {/* ═══════════ 4. CLIENT LOGOS ═══════════ */}
      {/* <ProductsGoogle onRequestQuote={openForm} /> */}



      {/* ═══════════ 9. SERVICE & SUPPORT ═══════════ */}
      <ServiceSupport />
      {/* <ClientGoogle /> */}
      {/* ═══════════ 6. PRODUCT PORTFOLIO ═══════════ */}

      {/* ═══════════ 10. WHY CHOOSE LT ═══════════ */}
      <WhyChooseLT />


      {/* ═══════════ 12. FAQ ═══════════ */}
      <FAQSection />
      
      {/* market insights */}
      <MarketInsightsSection/>
      {/* ═══════════ 11. TESTIMONIALS ═══════════*/}
     <Testimonials />

      {/* ═══════════ 13. FINAL CTA ═══════════ */}
      <CTA/>


      {/* ═══════════ FORM MODAL ═══════════ */}
      <AnimatePresence>
        {isFormOpen && (
          <FormGoogleAds
            onClose={closeForm}
            title="Get a Quote"
            subtitle="Tell us about your requirements and we'll get back to you with a custom quote."
          />
        )}
      </AnimatePresence>
    </div>
  );
}
