import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Settings,
  ShieldCheck,
  Users,
  Globe2,
  Wrench,
} from "lucide-react";
import { motion, useInView, animate, AnimatePresence } from "framer-motion";
import "../index.css";
import Testimonials from "../components/TestimonialGoogleAds";
import ClientGoogle from "../components/ClientLogoGoogleAds";
import FormGoogleAds from "../components/FormGoogleAds";
import ProductsGoogle from "../components/ProductsGoogle";
import CoreSellingPoints from "../components/CoreSellingPoints";
import BannerImage from "../../public/BannerGoogle.png";
import NavBar from "../tempComponents/Navbar";

const METRICS = [
  { id: 1, label: "Machine Installations", value: "6500+", icon: Settings },
  { id: 2, label: "Clients Served", value: "7500+", icon: Users },
  { id: 3, label: "Global Partners", value: "10+", icon: Globe2 },
  { id: 4, label: "Stationed Engineers", value: "50+", icon: Wrench },
];



const workflowSteps = [
  
  {
    id: 1,
    number: "1",
    title: "Bending Solutions",
    description: "Smart automated bending for accurate forming.",
    bgImage:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/Downstroke%20CNC%20Press%20Brake/Downstroke%20CNC%20Press...%201.jpg",
    gradientFrom: "from-[#f31524]/30",
    numberColor: "text-[#f31524]/70",
    numberHoverColor: "#f31524",
    lineGradient: "from-[#f31524]/70 via-[#f31524] to-transparent",
  },
  {
    id: 2,
    number: "2",
    title: "Laser Cutting",
    description: "High-precision sheet & tube cutting for primary fabrication.",
    bgImage:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/gh%20series/GH%20Series%201.jpg",
    gradientFrom: "from-[#f31524]/30",
    numberColor: "text-[#f31524]/70",
    numberHoverColor: "#f31524",
    lineGradient: "from-[#f31524]/70 via-[#f31524] to-transparent",
  },
  {
    id: 3,
    number: "3",
    title: "Welding Solutions",
    description: "Seamless joining with handheld & robotic laser welding.",
    bgImage:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/air-cooled/Air-cooled%201.jpg",
    gradientFrom: "from-[#f31524]/30",
    numberColor: "text-[#f31524]/70",
    numberHoverColor: "#f31524",
    lineGradient: "from-[#f31524]/70 via-[#f31524] to-transparent",
  },
];

// const USPS = [
//   {
//     title: "Accuracy",
//     desc: "Precision engineering for microscopic tolerance and consistent output.",
//     icon: CheckCircle2,
//   },
//   {
//     title: "Scalable Configurations",
//     desc: "Customizable power and bed sizes to match your production needs.",
//     icon: Settings,
//   },
//   {
//     title: "Service-Support",
//     desc: "Nationwide network with 50+ engineers ensuring max uptime.",
//     icon: ShieldCheck,
//   },
//   {
//     title: "Cutting Capacities",
//     desc: "Versatile handling of various metals and thicknesses.",
//     icon: Zap,
//   },
// ];

const SERVICE_SUPPORT = [
  {
    id: 1,
    title: "Pre-Sales Support",
    icon: CheckCircle2,
    items: [
      "Application consultation",
      "Material compatibility guidance",
      "Machine configuration recommendations",
    ],
  },
  {
    id: 2,
    title: "Installation & Training",
    icon: Settings,
    items: [
      "On-site installation support",
      "Operator training programs",
      "Software training & nesting guidance",
    ],
  },
  {
    id: 3,
    title: "After-Sales Support",
    icon: Users,
    items: [
      "Dedicated service team",
      "Remote & on-site technical assistance",
      "Spare parts availability",
      "Preventive maintenance guidance",
    ],
  },
  {
    id: 4,
    title: "Out-of-Warranty Support",
    icon: ShieldCheck,
    items: [
      "On-demand service assistance",
      "Component replacement & upgrades",
      "AMC (Annual Maintenance Contract) options",
    ],
  },
];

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

// const SectionHeader = ({
//   title,
//   subtitle,
//   center = true,
//   light = false,
// }: {
//   title: string;
//   subtitle?: string;
//   center?: boolean;
//   light?: boolean;
// }) => (
//   <div className={`mb-16 ${center ? "text-center" : "text-left"}`}>
//     <h2
//       className={`text-3xl md:text-5xl font-primary font-medium mb-6 leading-tight ${
//         light ? "text-white" : "text-gray-900"
//       }`}
//     >
//       {title}
//     </h2>
//     {subtitle && (
//       <p
//         className={`text-lg md:text-xl font-secondary max-w-3xl mx-auto leading-relaxed ${
//           light ? "text-gray-300" : "text-gray-600"
//         }`}
//       >
//         {subtitle}
//       </p>
//     )}
//   </div>
// );

export default function GoogleAds() {
    const [isFormOpen, setIsFormOpen] = useState(false);
  
  const openForm = () => setIsFormOpen(true);
  // const closeForm = () => setIsFormOpen(false);

  const handleOpenForm = () => setIsFormOpen(true);
  const handleCloseForm = () => setIsFormOpen(false);

  // Smooth scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-secondary">
      <NavBar/>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-gray-900 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={BannerImage}
            // src="https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/banner.png"
            alt="Laser Machine Factory"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/50 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-24 pb-12">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-primary font-light leading-[1.1] mb-8 tracking-tight">
              Precision Sheet Laser <br />
              <span className="text-[#f31524] font-medium">Cutting Machines</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-light max-w-2xl">
              High-accuracy, high-productivity laser solutions engineered for
              modern industrial metal fabrication.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#products">
              <button
                className="inline-flex items-center justify-center gap-3 bg-[#f31524] text-white px-10 py-5 text-lg font-primary font-medium hover:bg-[#d91220] transition-colors duration-300 shadow-lg shadow-[#f31524]/20 group"
              >
                Explore Laser Cutting Machines
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              </a>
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

      {/* Client Logos */}
      <ClientGoogle />

     

      {/* 5. MACHINE PORTFOLIO */}
      <div id="products">
          <ProductsGoogle onRequestQuote={handleOpenForm}/>
      </div>

            {/* products 3 image  */}
      <section className="relative w-full">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {workflowSteps.map((step, index) => (
            <motion.div
              key={step.id}
              className="group relative min-h-[500px] md:min-h-[600px] lg:min-h-[700px] overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 + 0.1 }}
              viewport={{ once: true }}
            >
              {/* Background Image */}
              <motion.div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url("${step.bgImage}")`,
                }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.7 }}
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/0 to-black/80" />
              <motion.div
                className={`absolute inset-0 bg-gradient-to-tr ${step.gradientFrom} via-transparent to-transparent`}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.7 }}
              />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10 lg:p-12">
                <motion.div
                  className="space-y-4 md:space-y-6"
                  whileHover={{ y: -16 }}
                  transition={{ duration: 0.5 }}
                >


                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-wide">
                    {step.title}
                  </h3>

                  <p className="text-base md:text-lg lg:text-xl text-gray-300 font-light leading-relaxed max-w-sm">
                    {step.description}
                  </p>

                  <div className="pt-2 overflow-hidden">
                    <motion.div
                      className={`h-px bg-gradient-to-r ${step.lineGradient}`}
                      initial={{ width: "4rem" }}
                      whileHover={{ width: "8rem" }}
                      transition={{ duration: 0.7 }}
                    />
                  </div>
                </motion.div>
              </div>

              {/* Border */}
              {index < workflowSteps.length - 1 && (
                <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Connecting Flow Line (Desktop Only) */}
        <div className="hidden md:block absolute top-1/2 left-0 right-0 -translate-y-1/2 pointer-events-none px-12">
          <svg
            className="w-full h-2"
            viewBox="0 0 100 2"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="flowGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#f31524" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#f31524" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f31524" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <motion.line
              x1="0"
              y1="1"
              x2="100"
              y2="1"
              stroke="url(#flowGradient)"
              strokeWidth="0.5"
              strokeDasharray="4,4"
              opacity="0.4"
              animate={{
                strokeDashoffset: [0, 8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </svg>
        </div>
      </section>

      <CoreSellingPoints/>
            
      {/* 6. WHY CHOOSE US */}
      <Section bg="bg-gray-50">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-primary font-medium mb-8 text-gray-900 leading-tight">
              Why Choose Our <br />
              <span className="text-[#f31524]">Laser Machines?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12">
              We combine world-class technology with local expertise to deliver
              machines that just work.
            </p>
            <div className="space-y-6">
              {[
                {
                  title: "Comprehensive range of sheet & tube laser cutting machines",
                },
                {
                  title: "Strong technical knowledge & application understanding",
                },
                {
                  title: "Reliable service ecosystem",
                },
                {
                  title: "Proven installations across industries",
                },
                {
                  title: "Long-term performance & durability",
                },
                {
                  title: "Customer-centric solution approach",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-5 bg-white p-6  border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 flex-shrink-0 bg-[#f31524]/10 flex items-center justify-center  mt-1">
                    <CheckCircle2 className="w-6 h-6 text-[#f31524]" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 font-primary">
                      {item.title}
                    </h4>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="bg-white  p-4 shadow-xl border border-gray-100 rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="bg-gray-100  aspect-[4/3] flex items-center justify-center overflow-hidden relative">
                <img
                  src="https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/banner.png"
                  alt="Laser Machine"
                  className="w-full h-full object-cover mix-blend-multiply  transition-all duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold bg-[#f31524]/10 text-[#f31524] px-3 py-1  uppercase tracking-wide">
                    Best Seller
                  </span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-2 h-2  bg-green-500" />
                    ))}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  High-Power Fiber Laser
                </h3>
                <p className="text-gray-500 text-sm">
                  Experience the cutting edge of manufacturing technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. INSTALLATION & SERVICE (Key Features) */}
      <Section className="bg-zinc-900 text-white border-t border-zinc-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-primary font-light mb-4 tracking-tight">
              Comprehensive{" "}
              <span className="font-medium text-[#f31524]">Service & Support</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              From initial consultation to long-term maintenance, we're with you every step of the way.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_SUPPORT.map((service) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.id}
                  className="bg-zinc-800/50 border border-zinc-700 hover:border-[#f31524]/50 p-8 hover:bg-zinc-800/80 transition-all duration-300 hover:-translate-y-2 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: service.id * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ borderColor: "#f31524" }}
                >
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto bg-[#f31524]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#f31524]/20 transition-all">
                    <IconComponent className="w-8 h-8 text-[#f31524]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-6 font-primary text-center text-white">
                    {service.title}
                  </h3>

                  {/* Items */}
                  <ul className="space-y-4">
                    {service.items.map((item, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: (service.id * 0.1) + (idx * 0.05) }}
                        viewport={{ once: true }}
                      >
                        <span className="w-1.5 h-1.5 bg-[#f31524] rounded-full flex-shrink-0 mt-2" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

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
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 tracking-wide bg-transparent"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to Upgrade?
          </motion.h2>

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
    </div>
  );
}

