'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';

interface Client {
  id: number;
  name: string;
  image_url: string;
}

const Clients: React.FC = () => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const PAGE_SIZE = 20;
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch clients from Supabase
  const fetchClients = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('clients_google')
      .select('id, name, image_url')
      .order('id', { ascending: true })
      .limit(PAGE_SIZE);

    setLoading(false);
    if (error) {
      console.error('Error fetching clients:', error);
      return;
    }
    if (data) {
      setClients(data as Client[]);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // Split into two halves for marquee rows
  const mid = Math.ceil(clients.length / 2);
  const row1 = clients.slice(0, mid);
  const row2 = clients.slice(mid);

  // Pause/resume marquee animation on hover
  useEffect(() => {
    const handleMouseEnter = (ref: React.RefObject<HTMLDivElement>) => {
      if (ref.current) {
        ref.current.style.animationPlayState = 'paused';
      }
    };
    const handleMouseLeave = (ref: React.RefObject<HTMLDivElement>) => {
      if (ref.current) {
        ref.current.style.animationPlayState = 'running';
      }
    };

    const row1Element = row1Ref.current;
    const row2Element = row2Ref.current;

    const row1EnterHandler = () => handleMouseEnter(row1Ref);
    const row1LeaveHandler = () => handleMouseLeave(row1Ref);
    const row2EnterHandler = () => handleMouseEnter(row2Ref);
    const row2LeaveHandler = () => handleMouseLeave(row2Ref);

    if (row1Element) {
      row1Element.addEventListener('mouseenter', row1EnterHandler);
      row1Element.addEventListener('mouseleave', row1LeaveHandler);
    }
    if (row2Element) {
      row2Element.addEventListener('mouseenter', row2EnterHandler);
      row2Element.addEventListener('mouseleave', row2LeaveHandler);
    }

    return () => {
      if (row1Element) {
        row1Element.removeEventListener('mouseenter', row1EnterHandler);
        row1Element.removeEventListener('mouseleave', row1LeaveHandler);
      }
      if (row2Element) {
        row2Element.removeEventListener('mouseenter', row2EnterHandler);
        row2Element.removeEventListener('mouseleave', row2LeaveHandler);
      }
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 bg-white">
        <svg className="animate-spin h-10 w-10 text-red-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
        </svg>
      </div>
    );
  }

  if (clients.length === 0) {
    return (
      <div className="text-center py-20 bg-white text-gray-600 text-lg font-light">
        No clients found
      </div>
    );
  }

  return (
    <section className="relative py-16 lg:py-24 bg-white overflow-hidden" aria-label="Our Clients">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-white">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-800 filter blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gray-900 filter blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-red-600 filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent">
        {/* Header */}
        <motion.div 
          className="text-center mb-16 lg:mb-20 bg-transparent"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-4 tracking-wide bg-transparent">
            Trusted by Industry Leaders
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed bg-transparent">
            Join hundreds of companies that rely on our solutions
          </p>
        </motion.div>

        {/* Top Marquee - Left to Right */}
        {/* <div className="relative mb-8 lg:mb-12 bg-transparent">
          <div className="flex overflow-hidden bg-transparent [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div 
              ref={row1Ref} 
              className="flex gap-6 lg:gap-8 animate-marquee-left will-change-transform bg-transparent"
            >
              {[...row1, ...row1, ...row1].map((client, idx) => (
                <motion.div
                  key={`row1-${idx}`}
                  className="group flex-shrink-0 w-40 h-20 sm:w-48 sm:h-24 lg:w-56 lg:h-28 bg-white shadow-sm hover:shadow-md flex items-center justify-center p-4 sm:p-5 lg:p-6 transition-all duration-500 border border-gray-200 hover:border-red-800/30"
                  style={{ 
                    transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
                  }}
                  whileHover={{ 
                    y: -4, 
                  }}
                >
                  <img
                    src={client.image_url || ""}
                    alt={`${client.name} logo`}
                    className="max-w-full max-h-full object-contain bg-transparent"
                    loading="lazy"
                    width="200"
                    height="80"
                    decoding="async"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div> */}

        {/* Bottom Marquee - Right to Left */}
        <div className="relative bg-transparent">
          <div className="flex overflow-hidden bg-transparent [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div 
              ref={row2Ref} 
              className="flex gap-6 lg:gap-8 animate-marquee-right will-change-transform bg-transparent"
            >
              {[...row2, ...row2, ...row2].map((client, idx) => (
                <motion.div
                  key={`row2-${idx}`}
                  className="group flex-shrink-0 w-40 h-20 sm:w-48 sm:h-24 lg:w-56 lg:h-28 bg-white shadow-sm hover:shadow-md flex items-center justify-center p-4 sm:p-5 lg:p-6 transition-all duration-500 border border-gray-200 hover:border-red-800/30"
                  style={{ 
                    transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
                  }}
                  whileHover={{ 
                    y: -4, 
                  }}
                >
                  <img
                    src={client.image_url || ""}
                    alt={`${client.name} logo`}
                    className="max-w-full max-h-full object-contain bg-transparent"
                    loading="lazy"
                    width="200"
                    height="80"
                    decoding="async"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style >{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 45s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 45s linear infinite;
        }
        .will-change-transform {
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left,
          .animate-marquee-right {
            animation: none;
          }
        }
        .animate-marquee-left,
        .animate-marquee-right {
          backface-visibility: hidden;
          perspective: 1000px;
          transform: translateZ(0);
        }
      `}</style>
    </section>
  );
};

export default Clients;