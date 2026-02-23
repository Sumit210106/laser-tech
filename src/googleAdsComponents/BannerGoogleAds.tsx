import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface BannerGoogleAdsProps {
  bannerImage: string;
  onOpenForm: () => void;
}

const DynamicText = () => {
  const words = ["Precision", "Performance", "Reliability"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="text-[#f31524] font-medium inline-block min-w-[200px] md:min-w-[280px] lg:min-w-[360px]">
      <motion.span
        key={currentWordIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5 }}
        className="block"
      >
        {words[currentWordIndex]}
      </motion.span>
    </span>
  );
};

const BannerGoogleAds = ({ bannerImage, onOpenForm }: BannerGoogleAdsProps) => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gray-900 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={bannerImage}
          alt="Laser Machine Factory"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-black/20 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-24 pb-12">
        <div className="max-w-5xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-primary font-light leading-[1.1] mb-8 tracking-tight">
            Industrial Laser Cutting Solutions Built for <span/>
            <DynamicText />
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-light max-w-2xl">
            Advanced sheet and tube laser cutting machines designed to deliver high accuracy,
            multi-material capability, and long-term industrial performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#products">
              <button className="inline-flex items-center justify-center gap-3 bg-[#f31524] text-white px-10 py-5 text-lg font-primary font-medium hover:bg-[#d91220] transition-colors duration-300 shadow-lg shadow-[#f31524]/20 group">
                Explore Laser Cutting Machines
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </a>
            <button
              onClick={onOpenForm}
              className="inline-flex items-center justify-center gap-3 text-white px-10 py-5 md:mb-0 mb-5 text-lg font-primary font-medium border border-white/20 bg-white/5 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              Talk to an Expert
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerGoogleAds;
