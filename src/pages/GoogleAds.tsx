import { useEffect, useRef, useState } from "react";

import {
  Settings,
  Users,
  Globe2,
  Wrench,
} from "lucide-react";

import { motion, useInView, animate, AnimatePresence } from "framer-motion";
import "../index.css";

import Testimonials from "../googleAdsComponents/TestimonialGoogleAds";
import ClientGoogle from "../googleAdsComponents/ClientLogoGoogleAds";
import FormGoogleAds from "../googleAdsComponents/FormGoogleAds";
import ProductsGoogle from "../googleAdsComponents/ProductsGoogle";
import CoreSellingPoints from "../googleAdsComponents/CoreSellingPointsGoogleAds";
import FAQSection from "../googleAdsComponents/FAQSectionGoogleAds";
import Service from "../googleAdsComponents/ServiceGoogleAds";
import YTVideoGoogleAds from "../googleAdsComponents/YTVideoGoogleAds";
import BannerGoogleAds from "../googleAdsComponents/BannerGoogleAds";
import WhyChooseUs from "../googleAdsComponents/WhyChooseUsGoogleAds";
// import NavBar from "../googleAdsComponents/NavbarGoogleAds";
import NavBar from '../googleAdsComponents/HeaderGoogleAds'
import Footer from "../googleAdsComponents/FooterGoogleAds";

// import WorkflowCarousel from "../googleAdsComponents/WorkflowCarouselGoogleAds";

const BannerImage =
  "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/BannerGoogle.png";
const METRICS = [
  { id: 1, label: "Machine Installations", value: "6500+", icon: Settings },
  { id: 2, label: "Clients Served", value: "7500+", icon: Users },
  { id: 3, label: "Global Partners", value: "10+", icon: Globe2 },
  { id: 4, label: "Stationed Engineers", value: "50+", icon: Wrench },
];

// const workflowSteps = [
//   {
//     id: 1,
//     number: "1",
//     title: "Bending Solutions",
//     description: "Smart automated bending for accurate forming.",
//     bgImage:
//       "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/3-products/Laser%20Tech%202.jpg",
//     gradientFrom: "from-[#f31524]/30",
//     numberColor: "text-[#f31524]/70",
//     numberHoverColor: "#f31524",
//     lineGradient: "from-[#f31524]/70 via-[#f31524] to-transparent",
//   },
//   {
//     id: 2,
//     number: "2",
//     title: "Laser Cutting",
//     description: "High-precision sheet & tube cutting for primary fabrication.",
//     bgImage:
//       "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/3-products/Laser%20Tech%201.jpg",
//     gradientFrom: "from-[#f31524]/30",
//     numberColor: "text-[#f31524]/70",
//     numberHoverColor: "#f31524",
//     lineGradient: "from-[#f31524]/70 via-[#f31524] to-transparent",
//   },
//   {
//     id: 3,
//     number: "3",
//     title: "Welding Solutions",
//     description: "Seamless joining with handheld & robotic laser welding.",
//     bgImage:
//       "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/GoogleAds/3-products/Laser%20Tech%203.jpg",
//     gradientFrom: "from-[#f31524]/30",
//     numberColor: "text-[#f31524]/70",
//     numberHoverColor: "#f31524",
//     lineGradient: "from-[#f31524]/70 via-[#f31524] to-transparent",
//   },
// ];


// Counter Component
const Counter = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    const element = ref.current;
    if (!element || !inView) return;

    // Parse number and suffix
    const match = value.match(/(\d+)(.*)/);
    if (!match) return;

    const end = parseInt(match[1], 10);
    const suffix = match[2];

    const controls = animate(0, end, {
      duration: 2,
      ease: "easeOut",
      onUpdate(value) {
        element.textContent = Math.floor(value) + suffix;
      },
    });

    return () => controls.stop();
  }, [value, inView]);

  return (
    <span
      ref={ref}
      className="tabular-nums opacity-0"
      style={{ opacity: inView ? 1 : 0 }}
    >
      {value}
    </span>
  );
};

// --- Sub-components ---

const Section = ({
  className = "",
  children,
  id = "",
  bg = "bg-white",
  ref,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  bg?: string;
  ref?: React.RefObject<HTMLDivElement>;
}) => (
  <section ref={ref} id={id} className={`py-20 md:py-28 ${bg} ${className}`}>
    {children}
  </section>
);

export default function GoogleAds() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  // const closeForm = () => setIsFormOpen(false);

  const handleOpenForm = () => setIsFormOpen(true);
  const handleCloseForm = () => setIsFormOpen(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-secondary">
      <NavBar />
      {/* 1. HERO SECTION */}
      <BannerGoogleAds bannerImage={BannerImage} onOpenForm={openForm} />

      {/*  CAPABILITY HIGHLIGHTS (Metrics & Trust) */}
      <div className="relative z-20 -mt-20 container mx-auto px-6">
        {/* Metrics Grid */}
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

      <CoreSellingPoints />

      {/* 5. MACHINE PORTFOLIO */}
      <div id="products">
        <ProductsGoogle onRequestQuote={handleOpenForm} />
      </div>

      {/* products 3 image  */}
      {/* <WorkflowCarousel steps={workflowSteps} /> */}

      

      {/* Client Logos */}
      <ClientGoogle />

      {/* 6. WHY CHOOSE US */}
      <WhyChooseUs onOpenForm={handleOpenForm} />

      {/* faq section  */}
      <FAQSection />

      {/* services */}

      {/* 7. INSTALLATION & SERVICE (Key Features) */}
      <Service />

      <Testimonials />
      {/* 9. FINAL CTA */}

      <Section className="relative bg-[#f31524] text-white text-center pb-24">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url("https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/dark_BACKGROUND.jpg")',
          }}
        />

        {/* Dark Overlay */}

        {/* Content */}
        <div className="container mx-auto px-6 bg-transparent relative z-10">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-primary font-medium mb-8 text-white leading-tight">
            Ready to 
            <span className="text-[#f31524]"> Upgrade</span>
          </h2>

          {/* Subtitle */}
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-gray-400 max-w-3xl mx-auto mb-16 font-light leading-relaxed bg-transparent"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Partner with Laser Technologies to enhance productivity, precision,
            and ROI for your manufacturing business.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4 bg-transparent"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={handleOpenForm}
              className="bg-white text-[#f31524] hover:bg-gray-300 hover:text-[#f31524] px-10 py-4 lg:px-12 lg:py-5 text-lg lg:text-xl font-medium border border-white shadow-lg hover:shadow-xl transition-all duration-300"
              whileTap={{ scale: 0.98 }}
            >
              Contact Us for a Demo or Quote
            </motion.button>
          </motion.div>
        </div>
      </Section>

      <AnimatePresence>
        {isFormOpen && (
          <FormGoogleAds
            onClose={handleCloseForm}
            title="Get a Quote"
            subtitle="Tell us about your requirements and we'll get back to you with a custom quote."
          />
        )}
      </AnimatePresence>
      
      <Footer/>
      <YTVideoGoogleAds />
    </div>
  );
}
