import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers, Box, Zap, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FormQuote, { QuoteFormData } from './FormGoogleAds';

interface Product {
  id: string;
  name: string;
  shortDesc: string;
  image?: string;
  specs: string[];
  benefits: string[];
  contentLink?: string;
  imageLink?: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

const ProductsGoogle: React.FC<{ onRequestQuote?: () => void }> = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>('2d-sheet');
  const [flippedCard, setFlippedCard] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [quoteForm, setQuoteForm] = useState<{
    open: boolean;
    productName: string;
    categoryName: string;
  }>({ open: false, productName: '', categoryName: '' });

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categories: Category[] = [
    { id: '2d-sheet',  name: '2D Sheet Cutting',          icon: <Layers className="w-5 h-5" /> },
    { id: '3d-sheet',  name: '3D Sheet Cutting',          icon: <Box    className="w-5 h-5" /> },
    { id: 'combined',  name: 'Combination Sheet Cutting', icon: <Zap    className="w-5 h-5" /> },
  ];

  const products: Record<string, Product[]> = {
    '2d-sheet': [
      {
        id: 'single-bed',
        name: 'Single Bed Laser Cutting Machine',
        shortDesc: 'Versatile single-table system for continuous production',
        specs: [
          'Cutting capacity up to 25mm mild steel',
          'Work area: 3000mm × 1500mm',
          'Fiber laser power: 1-15kW options',
          'Positioning accuracy: ±0.03mm',
        ],
        benefits: [
          'Fast cutting speeds with high precision',
          'Low operating costs',
          'Easy to operate and maintain',
          'Ideal for job shops and small batches',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/8b82c692-2c2c-40f6-b5ae-805926c4cd5c',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/c%20series/C%20Series%207.jpg',
      },
      {
        id: 'double-bed',
        name: 'Double Bed Laser Cutting Machine',
        shortDesc: 'Dual-table system for maximum productivity and zero downtime',
        specs: [
          'Cutting capacity up to 30mm mild steel',
          'Dual work areas: 4000mm × 2000mm each',
          'Exchange table system for continuous operation',
          'High-power fiber laser options',
        ],
        benefits: [
          'Doubles productivity with dual tables',
          'Zero downtime during loading/unloading',
          'Handles larger sheet sizes',
          'Perfect for mass production',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/7319aeb3-063d-4b4c-97ae-2e57978a8c93',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/gx%20series/GX%20Series%201.jpg',
      },
      {
        id: 'gh-series',
        name: 'GH Series Fiber Laser Cutting Machine',
        shortDesc: 'Flagship high-power sheet fiber laser cutting machine for high-volume production',
        specs: [
          'Laser power range: 3kW–60kW',
          'Cutting areas: 3100×1550mm / 4100×2050mm / 6200×2550mm',
          'Max linkage speed: 200m/min',
          'Maximum acceleration up to 4G',
        ],
        benefits: [
          'Ultra-high dynamic performance for faster cutting cycles',
          'Intelligent path optimization with smart vibration control',
          'Designed specifically for high-power thick sheet cutting',
          'Supports automation integration and AR contour recognition',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/61b5d0ed-ebb5-421a-a9f9-dab78bac60da',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/gh%20series/GH%20Series%201.jpg',
      },
    ],
    '3d-sheet': [
      {
        id: 'tube-2chuck',
        name: 'Tube Laser - 2-Chuck System',
        shortDesc: 'Efficient tube cutting for standard length profiles',
        specs: [
          'Tube diameter: Ø20-220mm',
          'Maximum length: 6500mm',
          'Round, square, rectangular profiles',
          'Automatic material loading',
        ],
        benefits: [
          'Fast processing of standard tubes',
          'Multiple profile support',
          'No secondary operations needed',
          'Cost-effective for medium production',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/88b07f7d-149e-4a56-a793-379f8290068e',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/r2/R2%201.jpg',
      },
      {
        id: 'tube-3chuck',
        name: 'Tube Laser - 3-Chuck System',
        shortDesc: 'Extended capacity for long tubes with superior stability',
        specs: [
          'Extended length capability: Up to 12000mm',
          'Enhanced stability for long profiles',
          'Automatic chuck positioning',
          'Bevel cutting capability',
        ],
        benefits: [
          'Handle extra-long tubes precisely',
          'Superior clamping stability',
          'Reduced material waste',
          'Advanced bevel cutting features',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/585ba846-8dde-46d9-8184-7946111389df',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/t2/T2%201.jpg',
      },
      {
        id: 'tx3r',
        name: 'TX3R Heavy-Duty Tube Laser Cutting Machine',
        shortDesc: 'Professional heavy-duty tube laser cutter with multi-chuck zero tailing technology',
        specs: [
          'Laser power: 6kW–20kW',
          'Round tube capacity: Φ40–Φ350mm',
          'Square tube capacity: 40×40–350×350mm',
          'Positioning accuracy: ±0.05mm/m',
        ],
        benefits: [
          'Zero tailing cutting reduces material waste',
          'Bevel cutting up to 45° expands fabrication capability',
          'Heavy-duty lathe bed for large and heavy tubes',
          'Automatic loading/unloading improves safety and productivity',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/ab6e0f76-ad63-4a21-a6e7-950d4f46207c',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/tx3r/TX3R%201.jpg',
      },
    ],
    'combined': [
      {
        id: 'combo',
        name: 'Sheet + Tube Combination Machine',
        shortDesc: 'Ultimate versatility - cut both sheets and tubes on one platform',
        specs: [
          'Sheet cutting: 3000mm × 1500mm',
          'Tube cutting: Up to Ø200mm',
          'Quick changeover system',
          'Unified control interface',
        ],
        benefits: [
          'Two machines in one footprint',
          'Maximize equipment utilization',
          'Reduce capital investment',
          'Handle diverse customer orders',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/dc0493d5-9fc5-4f9d-bac6-e63f7d2a6844',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/gb/GB%201.jpg',
      },
      {
        id: '3d-cutting',
        name: '3D Laser Cutting Machine',
        shortDesc: 'Multi-axis precision cutting for complex 3D geometries',
        specs: [
          '5-axis simultaneous processing',
          '3D contour cutting capability',
          'Automatic focus control',
          'Advanced CAD/CAM integration',
        ],
        benefits: [
          'Cut complex shapes in single setup',
          'Eliminate multiple fixtures',
          'Superior edge quality on 3D parts',
          'Faster production of formed parts',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/5fc6ec33-9b82-4072-8407-98a05984c345',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/r3-r3plus/R3_R3%20PLUS%20Series%201.jpg',
      },
      {
        id: 'automation',
        name: 'Automation & Storage Systems',
        shortDesc: 'Fully automated material handling for lights-out manufacturing',
        specs: [
          'Automatic sheet tower (3000kg capacity)',
          'Robotic loading/unloading',
          'Integrated scrap removal',
          'Remote monitoring capability',
        ],
        benefits: [
          'Reduce labor costs by 70%',
          'Maximize machine utilization',
          'Consistent quality 24/7',
          'Faster ROI on equipment',
        ],
        contentLink: 'https://www.lasertechnologies.co.in/product/93a29bc5-1739-4d90-b2e0-147da139dd23',
        imageLink: 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/products/sheet_cutting/ALG-loading-unloading/ALG%20(Loading%20and%20Unloading).jpg',
      },
    ],
  };

  const handleFlip = (cardId: string) => {
    setFlippedCard(flippedCard === cardId ? null : cardId);
  };

  const handleGetQuote = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const cat = categories.find(c => c.id === activeCategory);
    setQuoteForm({
      open: true,
      productName: product.name,
      categoryName: cat?.name ?? '',
    });
  };

  const handleRequestQuote = () => {
    const cat = categories.find(c => c.id === activeCategory);
    setQuoteForm({
      open: true,
      productName: '',
      categoryName: cat?.name ?? '',
    });
  };

  const handleFormSuccess = (data: QuoteFormData) => {
    navigate('/google-ads/thank-you', {
      state: {
        name: data.name,
        productName: data.productName,
        categoryName: data.categoryName,
      },
    });
  };

  return (
    <section className="pt-20 pb-16 md:pt-20 md:pb-16 bg-white">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-primary font-medium mb-8 text-gray-900 leading-tight">
            Our
            <span className="text-[#f31524]"> Product </span>
            Range
          </h2>
        </div>

        {/* Category Navigation */}
        <div className="mb-16">

          {/* Mobile Dropdown */}
          <div className="block sm:hidden">
            <div ref={dropdownRef} className="relative">
              <motion.button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full px-6 py-4 bg-white border-2 border-[#f31524] text-gray-900 font-medium flex items-center justify-between hover:shadow-lg transition-all duration-300"
              >
                <span className="flex items-center gap-3">
                  {categories.find(cat => cat.id === activeCategory)?.icon}
                  {categories.find(cat => cat.id === activeCategory)?.name}
                </span>
                <motion.div animate={{ rotate: isDropdownOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 right-0 mt-3 bg-white border-2 border-[#f31524] shadow-xl z-50 overflow-hidden"
                  >
                    {categories.map((category, idx) => (
                      <motion.button
                        key={category.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.05 }}
                        onClick={() => {
                          setActiveCategory(category.id);
                          setFlippedCard(null);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-6 py-4 flex items-center gap-3 font-medium transition-all duration-200 border-b border-gray-100 last:border-b-0 ${
                          activeCategory === category.id
                            ? 'bg-[#f31524]/10 text-[#f31524]'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-white'
                        }`}
                      >
                        <span className={activeCategory === category.id ? 'text-[#f31524] hover:text-white ' : 'text-gray-400 hover:text-white'}>
                          {category.icon}
                        </span>
                        <span>{category.name}</span>
                        {activeCategory === category.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="ml-auto w-2 h-2 bg-[#f31524] rounded-full"
                          />
                        )}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden sm:flex flex-col sm:flex-row justify-center gap-4">
            {categories.map((category, idx) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => { setActiveCategory(category.id); setFlippedCard(null); }}
                className={`group relative px-8 py-4 font-medium transition-all duration-300 border-2 flex items-center justify-center gap-3 overflow-hidden ${
                  activeCategory === category.id
                    ? 'bg-[#f31524] text-white border-[#f31524] shadow-lg shadow-[#f31524]/20'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#f31524] hover:text-white hover:shadow-md'
                }`}
              >
                <span className={`hover:text-white transition-colors ${activeCategory === category.id ? 'text-white hover:text-white' : 'text-[#f31524] hover:text-white'}`}>
                  {category.icon}
                </span>
                <span>{category.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
          >
            {products[activeCategory].map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-[520px] perspective-1000"
                onClick={() => handleFlip(product.id)}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-700 transform-style-3d cursor-pointer ${
                    flippedCard === product.id ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT */}
                  <div className="absolute w-full h-full backface-hidden bg-white border border-gray-200 hover:border-[#f31524]/40 transition-all duration-500 shadow-sm hover:shadow-xl group overflow-hidden">
                    <div className="h-56 relative overflow-hidden bg-gray-100">
                      {product.imageLink ? (
                        <img
                          src={product.imageLink}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                          <Zap className="w-16 h-16 text-gray-300" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <div className="p-6 flex flex-col h-[calc(100%-14rem)]">
                      <div className="flex-1">
                        <h3 className="text-xl font-primary font-medium mb-2 text-gray-900 leading-tight group-hover:text-[#f31524] transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                          {product.shortDesc}
                        </p>
                        <div className="space-y-2">
                          {product.specs.slice(0, 2).map((spec, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#f31524] mt-0.5 flex-shrink-0" />
                              <span className="text-gray-600 text-xs leading-relaxed">{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100 mt-4">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400 text-xs font-medium">Click for full details</span>
                          <div className="w-8 h-8 bg-[#f31524]/10 flex items-center justify-center group-hover:bg-[#f31524] transition-colors">
                            <ArrowRight className="w-4 h-4 text-[#f31524] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-2 border-[#f31524] shadow-xl overflow-hidden">
                    <div className="h-full overflow-y-auto p-6">
                      <div className="mb-5 pb-4 border-b-2 border-[#f31524]">
                        <h3 className="text-lg font-primary font-medium text-gray-900 leading-tight">
                          {product.name}
                        </h3>
                      </div>

                      <div className="mb-5">
                        <h4 className="text-xs font-medium text-[#f31524] mb-3 uppercase tracking-wider flex items-center gap-2">
                          <span className="w-1 h-4 bg-[#f31524]" />
                          Specifications
                        </h4>
                        <div className="space-y-2">
                          {product.specs.map((spec, idx) => (
                            <div key={idx} className="flex items-start gap-2 pl-3">
                              <span className="w-1.5 h-1.5 bg-gray-400 mt-1.5 flex-shrink-0" />
                              <span className="text-gray-700 text-xs leading-relaxed">{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-5">
                        <h4 className="text-xs font-medium text-[#f31524] mb-3 uppercase tracking-wider flex items-center gap-2">
                          <span className="w-1 h-4 bg-[#f31524]" />
                          Benefits
                        </h4>
                        <div className="space-y-2">
                          {product.benefits.slice(0, 3).map((benefit, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-600 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 text-xs leading-relaxed">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2 border-t pt-10 border-gray-200">
                        <button
                          onClick={(e) => handleGetQuote(e, product)}
                          className="w-full px-4 py-3 bg-[#f31524] text-white font-medium hover:bg-[#f31524]/90 transition-all text-sm flex items-center justify-center gap-2 group shadow-md hover:shadow-lg"
                        >
                          Get Quote
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center pt-12"
        >
          <p className="text-gray-600 mb-6 text-lg">
            Can't find what you're looking for?
          </p>
          <button
            onClick={handleRequestQuote}
            className="px-10 py-4 bg-[#f31524] text-white font-medium hover:bg-[#f31524]/90 transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3 group"
          >
            Request Custom Configuration
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Form Modal */}
      {quoteForm.open && (
        <FormQuote
          onClose={() => setQuoteForm(q => ({ ...q, open: false }))}
          onSuccess={handleFormSuccess}
          productName={quoteForm.productName}
          categoryName={quoteForm.categoryName}
        />
      )}

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </section>
  );
};

export default ProductsGoogle;