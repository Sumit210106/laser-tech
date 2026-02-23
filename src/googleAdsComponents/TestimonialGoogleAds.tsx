'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  designation: string;
  company: string;
  rating: number;
  message: string;
  image: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    designation: 'Production Manager',
    company: 'ABC Manufacturing Ltd.',
    rating: 5,
    message: 'The laser cutting machines from Laser Technologies have transformed our production capabilities. The precision and speed are unmatched in the industry.',
    image: '/testimonials/person1.jpg',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    designation: 'Operations Director',
    company: 'Tech Solutions Inc.',
    rating: 5,
    message: 'Outstanding service and support. The team guided us through the entire process, from selection to installation. Highly recommended for any manufacturing setup.',
    image: '/testimonials/person2.jpg',
  },
  {
    id: 3,
    name: 'Amit Patel',
    designation: 'CEO',
    company: 'Precision Engineering',
    rating: 5,
    message: 'Excellent quality machines with reliable performance. The after-sales support has been exceptional, ensuring minimal downtime in our operations.',
    image: '/testimonials/person3.jpg',
  },
  {
    id: 4,
    name: 'Sneha Desai',
    designation: 'Technical Head',
    company: 'Innovation Metals',
    rating: 5,
    message: 'The tube cutting solutions have significantly improved our workflow efficiency. The automation features save us countless hours of manual work.',
    image: '/testimonials/person4.jpg',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    designation: 'Plant Manager',
    company: 'Steel Fabricators Co.',
    rating: 5,
    message: 'Great investment for our facility. The machines are robust, easy to operate, and the training provided by the team was comprehensive.',
    image: '/testimonials/person5.jpg',
  },
  {
    id: 6,
    name: 'Anjali Reddy',
    designation: 'Quality Assurance Lead',
    company: 'Premium Components',
    rating: 5,
    message: 'The precision and consistency we get from these laser cutting systems have improved our product quality tremendously. Absolutely worth every penny.',
    image: '/testimonials/person6.jpg',
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isAutoPlaying]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  // Get visible testimonials for desktop (2 cards per row, 1 row total)
  const getVisibleTestimonials = () => {
    const testimonials = [];
    for (let i = 0; i < 2; i++) {
      const index = (currentIndex + i) % TESTIMONIALS.length;
      testimonials.push(TESTIMONIALS[index]);
    }
    return testimonials;
  };

  const visibleTestimonials = getVisibleTestimonials();

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  // const renderStars = (rating: number) => {
  //   return Array.from({ length: 5 }, (_, index) => (
  //     <Star
  //       key={index}
  //       className={`w-5 h-5 ${
  //         index < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300 fill-gray-300'
  //       } bg-transparent`}
  //     />
  //   ));
  // };

  return (
    <section className="relative py-16 lg:py-24 bg-gray-100 overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-gray-100">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f31524] filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-900 filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent">
        {/* Header */}
        <motion.div
          className="text-center mb-12 lg:mb-16 bg-transparent"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-primary font-medium mb-8 text-gray-900 leading-tight">
            What Our 
            <span className="text-[#f31524]"> Clients Say</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed bg-transparent">
            Trusted by industry leaders across the manufacturing sector
          </p>
        </motion.div>

        {/* Desktop View - 2x2 Grid (4 Cards) */}
        <div className="hidden lg:block relative bg-transparent">
          <div className="grid grid-cols-2 gap-8 bg-transparent">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              {visibleTestimonials.map((testimonial, idx) => (
                <motion.div
                  key={`${testimonial.id}-${currentIndex}-${idx}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                  className="bg-transparent"
                >
                  <TestimonialCard testimonial={testimonial} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Tablet View - 1x2 Grid (2 Cards) */}
        <div className="hidden md:block lg:hidden relative bg-transparent">
          <div className="grid grid-cols-2 gap-6 bg-transparent">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              {visibleTestimonials.slice(0, 2).map((testimonial, idx) => (
                <motion.div
                  key={`${testimonial.id}-${currentIndex}-${idx}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                  className="bg-transparent"
                >
                  <TestimonialCard testimonial={testimonial} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile View - 1 Card */}
        <div className="md:hidden relative bg-transparent">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="bg-transparent"
            >
              <TestimonialCard testimonial={TESTIMONIALS[currentIndex]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-center gap-4 mt-12 bg-transparent">
          <motion.button
            onClick={handlePrev}
            className="p-3 bg-white text-gray-900 border border-gray-200 hover:bg-[#f31524] hover:text-white hover:border-[#f31524] transition-all duration-300 shadow-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 bg-transparent" />
          </motion.button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2 bg-transparent">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-2 h-2 transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#f31524] w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <motion.button
            onClick={handleNext}
            className="p-3 bg-white text-gray-900 border border-gray-200 hover:bg-[#f31524] hover:text-white hover:border-[#f31524] transition-all duration-300 shadow-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 bg-transparent" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

// Testimonial Card Component - Matching the reference image
const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300 fill-gray-300'
        } bg-transparent`}
      />
    ));
  };

  return (
    <div className="relative bg-white p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-500 h-full flex flex-col rounded-3xl">
      {/* Profile Image - Positioned at top right */}
      <div className="absolute -top-8 right-8 flex-shrink-0 bg-transparent z-20">
        <div className="w-20 h-20 lg:w-24 lg:h-24 bg-white rounded-full border-4 border-white shadow-lg overflow-hidden">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-full h-full object-cover bg-transparent"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                testimonial.name
              )}&background=f31524&color=fff&size=128`;
            }}
          />
        </div>
      </div>

      {/* Header Box with Name and Designation */}
      <div className="relative bg-whiteBgButtonBg  hover:bg-whiteBgButtonBg text-white px-6 py-4 -mx-6 -mt-6 mb-6 lg:mb-8 rounded-tl-3xl rounded-br-[80px] z-10">
        <h3 className="text-lg lg:text-xl font-medium bg-transparent text-white mb-1">
          {testimonial.name}
        </h3>
        <p className="text-sm lg:text-base text-red-50 font-light bg-transparent">
          {testimonial.designation}
        </p>
      </div>

      {/* Left Border Line */}
      <div className="absolute left-0 top-24 bottom-0 w-1 bg-whiteBgButtonBg  hover:bg-whiteBgButtonBg rounded-full"></div>

      {/* Content Area */}
      <div className="pl-4 lg:pl-6 flex-1 flex flex-col bg-transparent">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-4 bg-transparent">
          {renderStars(testimonial.rating)}
        </div>

        {/* Message */}
        <p className="text-base lg:text-lg text-gray-700 font-light leading-relaxed flex-1 bg-transparent">
          {testimonial.message}
        </p>

        {/* Company Name */}
        {testimonial.company && (
          <p className="text-xs lg:text-sm text-gray-500 mt-4 font-light bg-transparent italic">
            - {testimonial.company}
          </p>
        )}
      </div>
    </div>
  );
};

export default Testimonials;