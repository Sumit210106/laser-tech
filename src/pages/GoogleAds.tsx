import { useEffect, useRef, useState } from "react";
import { Settings, Users, Globe2, Wrench } from "lucide-react";
import { motion, useInView, animate, AnimatePresence } from "framer-motion";
import "../index.css";

import Testimonials from "../googleAdsComponents/TestimonialGoogleAds";
import ClientGoogle from "../googleAdsComponents/ClientLogoGoogleAds";
import ProductsGoogle from "../googleAdsComponents/ProductsGoogle";
import CoreSellingPoints from "../googleAdsComponents/CoreSellingPointsGoogleAds";
import FAQSection from "../googleAdsComponents/FAQSectionGoogleAds";
import Service from "../googleAdsComponents/ServiceGoogleAds";
import YTVideoGoogleAds from "../googleAdsComponents/YTVideoGoogleAds";
import BannerGoogleAds from "../googleAdsComponents/BannerGoogleAds";
import WhyChooseUs from "../googleAdsComponents/WhyChooseUsGoogleAds";
import NavBar from "../googleAdsComponents/HeaderGoogleAds";
import Footer from "../googleAdsComponents/FooterGoogleAds";
import GeneralQuoteForm from "../googleAdsComponents/GeneralFormGoogleAds";

const BannerImage =
  "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/BannerGoogle.png";

const METRICS = [
  { id: 1, label: "Machine Installations", value: "6500+", icon: Settings },
  { id: 2, label: "Clients Served",        value: "7500+", icon: Users    },
  { id: 3, label: "Global Partners",        value: "10+",   icon: Globe2  },
  { id: 4, label: "Stationed Engineers",    value: "50+",   icon: Wrench  },
];

const Counter = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    const element = ref.current;
    if (!element || !inView) return;
    const match = value.match(/(\d+)(.*)/);
    if (!match) return;
    const end = parseInt(match[1], 10);
    const suffix = match[2];
    const controls = animate(0, end, {
      duration: 2,
      ease: "easeOut",
      onUpdate(v) {
        element.textContent = Math.floor(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [value, inView]);

  return (
    <span
      ref={ref}
      className="tabular-nums"
      style={{ opacity: inView ? 1 : 0, transition: "opacity 0.3s" }}
    >
      {value}
    </span>
  );
};

const Section = ({
  className = "",
  children,
  id = "",
  bg = "bg-white",
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  bg?: string;
}) => (
  <section id={id} className={`py-20 md:py-28 ${bg} ${className}`}>
    {children}
  </section>
);

export default function GoogleAds() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-secondary">
      <NavBar />

      {/* 1. HERO */}
      <BannerGoogleAds
        bannerImage={BannerImage}
        onOpenForm={() => setIsFormOpen(true)}
      />

      {/* 2. METRICS */}
      <div className="relative z-20 -mt-20 container mx-auto px-6">
        <div className="bg-white shadow-2xl rounded-sm grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-100 border border-gray-100">
          {METRICS.map((m) => (
            <div
              key={m.id}
              className="p-8 md:p-10 text-center bg-white group hover:bg-gray-50 transition-colors"
            >
              <h3 className="text-3xl md:text-6xl font-medium text-red-600 mb-2 font-primary tracking-tight">
                <Counter value={m.value} />
              </h3>
              <p className="text-md md:text-base text-gray-500 uppercase tracking-wider font-medium">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. CORE SELLING POINTS */}
      <CoreSellingPoints />

      {/* 4. PRODUCTS — FormQuote modal handled inside ProductsGoogle */}
      <div id="products">
        <ProductsGoogle />
      </div>

      {/* 5. CLIENT LOGOS */}
      <ClientGoogle />

      {/* 6. WHY CHOOSE US */}
      <WhyChooseUs onOpenForm={() => setIsFormOpen(true)} />

      {/* 7. FAQ */}
      <FAQSection />

      {/* 8. SERVICE */}
      <Service />

      {/* 9. TESTIMONIALS */}
      <Testimonials />

      {/* 10. FINAL CTA */}
      <Section className="relative text-white text-center pb-24">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url("https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/dark_BACKGROUND.jpg")',
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 z-0 bg-black/60" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.h2
            className="text-4xl md:text-5xl font-primary font-medium mb-8 text-white leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to{" "}
            <span className="text-[#f31524]">Upgrade</span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-gray-400 max-w-3xl mx-auto mb-16 font-light leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Partner with Laser Technologies to enhance productivity, precision,
            and ROI for your manufacturing business.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={() => setIsFormOpen(true)}
              className="bg-[#f31524] text-white hover:bg-white hover:text-[#f31524] px-10 py-4 lg:px-12 lg:py-5 text-lg lg:text-xl font-medium border border-[#f31524] shadow-lg hover:shadow-xl transition-all duration-300"
              whileTap={{ scale: 0.98 }}
            >
              Contact Us for a Demo or Quote
            </motion.button>

            <motion.a
              href="tel:9004005151"
              className="bg-transparent text-white hover:bg-white hover:text-gray-900 px-10 py-4 lg:px-12 lg:py-5 text-lg lg:text-xl font-medium border border-white/40 hover:border-white shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-3"
              whileTap={{ scale: 0.98 }}
            >
              Call: 9004005151
            </motion.a>
          </motion.div>
        </div>
      </Section>

      <Footer />
      <YTVideoGoogleAds />

      {/* General Quote Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <GeneralQuoteForm onClose={() => setIsFormOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}