import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Settings,
  ShieldCheck,
  Users,
  Zap,
  Award,
  Globe2,
  Wrench,
} from "lucide-react";
import { motion, useInView, animate, AnimatePresence } from "framer-motion";
import "../index.css";
import Testimonials from "../components/TestimonialGoogleAds";
import ClientGoogle from "../components/ClientLogoGoogleAds";
import FormGoogleAds from "../components/FormGoogleAds";
import ProductsGoogle from "../components/ProductsGoogle";


const METRICS = [
  { id: 1, label: "Machine Installations", value: "6500+", icon: Settings },
  { id: 2, label: "Clients Served", value: "7500+", icon: Users },
  { id: 3, label: "Global Partners", value: "10+", icon: Globe2 },
  { id: 4, label: "Stationed Engineers", value: "50+", icon: Wrench },
];

const BENEFITS = [
  "Expert Consultation",
  "Customized Machine Configuration",
  "Installation & Ongoing Support",
];

const MACHINE_CATEGORIES = [
  {
    subtitle: "SHEET METAL",
    title: "2D Laser Cutting",
    desc: "High-precision cutting for flat sheet metal with superior edge quality and minimal material waste.",
  },
  {
    subtitle: "TUBE & PIPE",
    title: "3D Tube Cutting",
    desc: "Advanced tube and pipe processing with complex angle cuts and precise measurements.",
  },
  {
    subtitle: "HYBRID SYSTEMS",
    title: "Combined Solutions",
    desc: "Integrated systems for both sheet and tube processing in a single automated workflow.",
  },
];

const workflowSteps = [
  
  {
    id: 1,
    number: "1",
    title: "Bending Solutions",
    description: "Smart automated bending for accurate forming.",
    bgImage:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/Downstroke%20CNC%20Press%20Brake/Downstroke%20CNC%20Press...%201.jpg",
    gradientFrom: "from-red-800/30",
    numberColor: "text-red-400/70",
    numberHoverColor: "rgb(248, 113, 113)",
    lineGradient: "from-red-400 via-red-500 to-transparent",
  },
  {
    id: 2,
    number: "2",
    title: "Laser Cutting",
    description: "High-precision sheet & tube cutting for primary fabrication.",
    bgImage:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/gh%20series/GH%20Series%201.jpg",
    gradientFrom: "from-red-800/30",
    numberColor: "text-red-400/70",
    numberHoverColor: "rgb(248, 113, 113)",
    lineGradient: "from-red-400 via-red-500 to-transparent",
  },
  {
    id: 3,
    number: "3",
    title: "Welding Solutions",
    description: "Seamless joining with handheld & robotic laser welding.",
    bgImage:
      "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/air-cooled/Air-cooled%201.jpg",
    gradientFrom: "from-red-800/30",
    numberColor: "text-red-400/70",
    numberHoverColor: "rgb(248, 113, 113)",
    lineGradient: "from-red-400 via-red-500 to-transparent",
  },
];

const USPS = [
  {
    title: "Accuracy",
    desc: "Precision engineering for microscopic tolerance and consistent output.",
    icon: CheckCircle2,
  },
  {
    title: "Scalable Configurations",
    desc: "Customizable power and bed sizes to match your production needs.",
    icon: Settings,
  },
  {
    title: "Service-Support",
    desc: "Nationwide network with 50+ engineers ensuring max uptime.",
    icon: ShieldCheck,
  },
  {
    title: "Cutting Capacities",
    desc: "Versatile handling of various metals and thicknesses.",
    icon: Zap,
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

const SectionHeader = ({
  title,
  subtitle,
  center = true,
  light = false,
}: {
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}) => (
  <div className={`mb-16 ${center ? "text-center" : "text-left"}`}>
    <h2
      className={`text-3xl md:text-5xl font-primary font-medium mb-6 leading-tight ${
        light ? "text-white" : "text-gray-900"
      }`}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className={`text-lg md:text-xl font-secondary max-w-3xl mx-auto leading-relaxed ${
          light ? "text-gray-300" : "text-gray-600"
        }`}
      >
        {subtitle}
      </p>
    )}
  </div>
);

export default function GoogleAds() {
  // const navigate = useNavigate();
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Redirect to contact page
  // const handleContactRedirect = () => {
  //   navigate("/contact");
  // };

  const handleOpenForm = () => setIsFormOpen(true);
  const handleCloseForm = () => setIsFormOpen(false);

  // Smooth scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-secondary">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-gray-900 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/banner.png"
            alt="Laser Machine Factory"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-24 pb-12">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-primary font-light leading-[1.1] mb-8 tracking-tight">
              Precision Sheet Laser <br />
              <span className="text-red-500 font-medium">Cutting Machines</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-light max-w-2xl">
              High-accuracy, high-productivity laser solutions engineered for
              modern industrial metal fabrication.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button
                onClick={handleOpenForm}
                className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 font-semibold text-lg transition-all flex items-center justify-center gap-3 group shadow-lg shadow-red-900/20"
              >
                Request a Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={handleOpenForm}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-10 py-5 font-semibold text-lg transition-all flex items-center justify-center gap-3 backdrop-blur-sm"
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITY HIGHLIGHTS (Metrics & Trust) */}
      <div className="relative z-20 -mt-20 container mx-auto px-6">
        {/* Metrics Grid */}
        <div className="bg-white shadow-2xl rounded-sm grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-100 border border-gray-100">
          {METRICS.map((m) => (
            <div
              key={m.id}
              className="p-8 md:p-10 text-center bg-white group hover:bg-gray-50 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 mb-6 group-hover:scale-110 transition-transform duration-300">
                <m.icon className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-3xl md:text-4xl font-medium text-gray-900 mb-2 font-primary tracking-tight">
                <Counter value={m.value} />
              </h3>
              <p className="text-sm md:text-base text-gray-500 uppercase tracking-wider font-medium">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Assurance Indicators - Explicit Section */}
      <Section className="pt-0 pb-20 ">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto border-t border-b border-gray-200 py-12">
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left items-center">
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <Award className="w-12 h-12 text-yellow-500 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-gray-900 text-lg">
                    ISO 9001:2015 Certified
                  </h4>
                  <p className="text-sm text-gray-500">
                    Credible quality assurance
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <Globe2 className="w-12 h-12 text-blue-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">
                    Global Standards
                  </h4>
                  <p className="text-sm text-gray-500">
                    European safety compliance
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <ShieldCheck className="w-12 h-12 text-green-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">
                    Nationwide Network
                  </h4>
                  <p className="text-sm text-gray-500">
                    Fast service across India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Client Logos */}
      <ClientGoogle />

      {/* 3. PRODUCT USPs */}
      <Section>
        <div className="container mx-auto px-6 -mt-4">
          <SectionHeader
            title="Why Our Laser Solutions Stand Out"
            subtitle="Engineered for performance, stability, and long-term reliability."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {USPS.map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-white border border-gray-300 hover:border-red-500/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group "
              >
                <div className="w-14 h-14 bg-gray-50 flex items-center justify-center shadow-sm mb-6 group-hover:bg-red-600 transition-colors">
                  <item.icon className="w-7 h-7 text-red-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 font-primary">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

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
                <stop offset="0%" stopColor="#991b1b" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#dc2626" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#991b1b" stopOpacity="0.6" />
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

      {/* 5. MACHINE PORTFOLIO */}
       <Section bg="bg-white">
        <div className="container mx-auto px-6 bg-white">
          <SectionHeader
            title="Our Laser Cutting Machine Range"
            subtitle="From 2D sheets to complex tube structures, we cover it all."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto bg-white">
            {MACHINE_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={idx}
                className="bg-white text-gray-900 p-8 lg:p-10 border border-gray-200 hover:border-red-800/30 transition-all duration-500 group relative overflow-hidden shadow-none hover:shadow-lg hover:shadow-red-800/5"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                {/* Background Accent - Animated Shape */}
                <motion.div
                  className="absolute top-0 right-0 w-40 h-40 bg-red-50 -mr-20 -mt-20 z-0"
                  initial={{ scale: 1, backgroundColor: "rgb(254, 242, 242)" }}
                  whileHover={{
                    scale: 2.2,
                    backgroundColor: "rgb(153, 27, 27)",
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />

                {/* Subtle Gradient Overlay on Hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-red-800/0 to-red-900/0 z-0"
                  initial={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Content Container */}
                <div className="relative z-10 bg-transparent">
                  {/* Subtitle */}
                  <motion.h4
                    className="text-xs font-medium text-red-800 hover:text-red-800 uppercase tracking-[0.2em] mb-3 bg-transparent"
                    transition={{ duration: 0.3 }}
                  >
                    {cat.subtitle}
                  </motion.h4>

                  {/* Title */}
                  <motion.h3
                    className="text-2xl lg:text-3xl font-light text-gray-900 hover:text-red-800 mb-4 bg-transparent leading-tight"
                    transition={{ duration: 0.3 }}
                  >
                    {cat.title}
                  </motion.h3>

                  {/* Description */}
                  <motion.p
                    className="text-base text-gray-600 mb-8 lg:mb-10 bg-transparent text-red-800 hover:text-red-800leading-relaxed font-light"
                    transition={{ duration: 0.3 }}
                  >
                    {cat.desc}
                  </motion.p>

                  {/* CTA Button */}
                  <motion.button
                    onClick={handleOpenForm}
                    className="text-sm font-medium text-gray-900 bg-transparent flex hover:bg-white hover:text-red-800 items-center gap-2 border-b border-red-800 pb-1 hover:border-white transition-colors duration-300"
                    transition={{ duration: 0.3 }}
                  >
                    <span className="bg-transparent">View Details</span>
                    <motion.div
                      className="bg-transparent"
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight className="w-4 h-4 text-current bg-transparent" />
                    </motion.div>
                  </motion.button>
                </div>

                {/* Decorative Line Accent */}
                <motion.div
                  className="absolute bottom-0 left-0 h-px w-0 bg-red-400"
                  transition={{ duration: 0.6 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <ProductsGoogle onRequestQuote={handleOpenForm}/>

            
      {/* 6. WHY CHOOSE US */}
      <Section bg="bg-gray-50">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-primary font-medium mb-8 text-gray-900 leading-tight">
              Why Choose Our <br />
              <span className="text-red-600">Laser Machines?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12">
              We combine world-class technology with local expertise to deliver
              machines that just work.
            </p>
            <div className="space-y-6">
              {[
                {
                  title: "Precision & Quality",
                  desc: "Micron-level accuracy for zero-defect production.",
                },
                {
                  title: "Peak Productivity",
                  desc: "High-speed cutting heads maximize throughput.",
                },
                {
                  title: "Flexible Handling",
                  desc: "Process copper, brass, aluminum, and steel with ease.",
                },
                {
                  title: "User-Friendly",
                  desc: "Intuitive CNC controls require minimal training.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-5 bg-white p-6  border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 flex-shrink-0 bg-red-50 flex items-center justify-center  mt-1">
                    <CheckCircle2 className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 font-primary">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.desc}
                    </p>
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
                  <span className="text-xs font-bold bg-red-100 text-red-700 px-3 py-1  uppercase tracking-wide">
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
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-primary font-light mb-16 tracking-tight">
            Dedicated{" "}
            <span className="font-medium text-red-500">Service & Support</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-zinc-800/50 p-10  border border-zinc-700 hover:bg-zinc-800 transition-all hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto bg-black rounded-full flex items-center justify-center mb-8 shadow-lg border border-zinc-700">
                <Settings className="w-10 h-10 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-primary">
                Free Installation Support
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Complete setup and calibration included for applicable models to
                get you started immediately.
              </p>
            </div>
            <div className="bg-zinc-800/50 p-10  border border-zinc-700 hover:bg-zinc-800 transition-all hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto bg-black rounded-full flex items-center justify-center mb-8 shadow-lg border border-zinc-700">
                <Users className="w-10 h-10 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-primary">
                Service & Maintenance
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Dedicated service engineers providing 24/7 post-installation
                assistance and annual maintenance.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Testimonials />
      {/* 9. FINAL CTA */}

      <Section className="relative bg-red-800 text-white text-center pb-24">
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
            className="text-lg md:text-xl lg:text-2xl text-red-100 max-w-3xl mx-auto mb-16 font-light leading-relaxed bg-transparent"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Partner with Laser Technologies to enhance productivity, precision,
            and ROI for your manufacturing business.
          </motion.p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16 text-left bg-transparent">
            {BENEFITS.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4 bg-white/10 text-white p-5 lg:p-6 border border-white/20 backdrop-blur-sm hover:bg-white/20 hover:border-white/30 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                {/* Icon */}
                <motion.div
                  className="w-8 h-8 bg-white/20 flex items-center justify-center text-yellow-300 flex-shrink-0"
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgb(255, 255, 255, 0.3)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle2 className="w-5 h-5 text-yellow-300 bg-transparent" />
                </motion.div>

                {/* Text */}
                <span className="font-medium text-base lg:text-lg text-white bg-transparent">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>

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
              className="bg-white text-red-800 hover:bg-gray-300 hover:text-red-800 px-10 py-4 lg:px-12 lg:py-5 text-lg lg:text-xl font-medium border border-white shadow-lg hover:shadow-xl transition-all duration-300"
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

