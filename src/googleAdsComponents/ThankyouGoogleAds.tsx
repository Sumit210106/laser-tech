import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Phone, ArrowLeft, Tag, Layers, Clock, Mail, Shield } from 'lucide-react';
import Navbar from './HeaderGoogleAds';
interface ThankYouState {
  name?: string;
  productName?: string;
  categoryName?: string;
}

const REDIRECT_SECONDS = 10;

const NEXT_STEPS = [
  {
    icon: Clock,
    title: 'Within 2 Hours',
    desc: 'A dedicated sales engineer will call you to understand your requirements.',
  },
  {
    icon: Mail,
    title: 'Custom Quote',
    desc: 'You will receive a detailed, itemised quote tailored to your application.',
  },
  {
    icon: Shield,
    title: 'Demo & Consultation',
    desc: 'We will schedule a live machine demo or technical consultation at your convenience.',
  },
];

export default function ThankYou() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as ThankYouState) || {};
  const [count, setCount] = useState(REDIRECT_SECONDS);

  const firstName = state.name ? state.name.split(' ')[0] : null;

  useEffect(() => {
    if (count === 0) { navigate('/google-ads'); return; }
    const t = setTimeout(() => setCount(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count, navigate]);

  return (
    <div className="min-h-screen bg-white relative overflow-hidden font-primary">
        <Navbar/>
      {/* ── Background geometric accents ────  ─────────────────────── */}
      <div className="relative z-10 min-h-screen flex flex-col">

        {/* ── Top nav strip ─────────────────────────────────────── */}
        <div className="flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5">
        </div>

        {/* ── Main content ──────────────────────────────────────── */}
        <main className="flex-1 flex items-center justify-center px-6 sm:px-10 py-16">
          <div className="w-full max-w-4xl">

            {/* Top section — check + heading */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16 mb-16">

              {/* Left — animated check */}
              <motion.div
                className="flex-shrink-0 flex justify-center lg:justify-start mb-10 lg:mb-0"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.1 }}
              >
                <div className="relative">
                  {/* Outer ring pulse */}
                  <motion.div
                    className="absolute inset-0 border border-[#f31524]/20"
                    style={{ margin: '-16px' }}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.3, opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
                  />
                  {/* Inner ring pulse */}
                  <motion.div
                    className="absolute inset-0 border border-[#f31524]/30"
                    style={{ margin: '-8px' }}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.8 }}
                  />
                  <div className="w-28 h-28 bg-[#f31524] flex items-center justify-center shadow-lg shadow-[#f31524]/20">
                    <CheckCircle className="w-14 h-14 text-white" strokeWidth={1.5} />
                  </div>
                </div>
              </motion.div>

              {/* Right — heading + enquiry summary */}
              <div className="text-center lg:text-left flex-1">
                <motion.p
                  className="text-xs uppercase tracking-[0.25em] text-[#f31524] mb-4 font-medium"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  Enquiry Received
                </motion.p>

                <motion.h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-medium text-gray-900 leading-tight mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  Thank you
                  {firstName && (
                    <span className="text-[#f31524]">, {firstName}</span>
                  )}
                  <span className="text-[#f31524]">.</span>
                </motion.h1>

                {/* Dynamic enquiry sentence */}
                <motion.p
                  className="text-gray-500 text-base sm:text-lg leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                >
                  {state.productName || state.categoryName ? (
                    <>
                      Your enquiry for the{' '}
                      <span className="text-gray-900 font-medium">
                        {state.productName
                          ? state.productName
                          : state.categoryName}
                      </span>
                      {state.productName && state.categoryName && (
                        <> under <span className="text-gray-900 font-medium">{state.categoryName}</span></>
                      )}{' '}
                      has been received successfully.
                    </>
                  ) : (
                    <>Your enquiry has been received successfully.</>
                  )}
                  {' '}Our team will get back to you within{' '}
                  <span className="text-gray-900 font-medium">24 hours</span>.
                </motion.p>

                {/* Tags */}
                {(state.productName || state.categoryName) && (
                  <motion.div
                    className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                  >
                    {state.categoryName && (
                      <div className="inline-flex items-center gap-1.5 border border-gray-400 px-3 py-1.5 text-xs text-gray-500 uppercase tracking-wider">
                        <Layers className="w-3 h-3 text-gray-400" />
                        {state.categoryName}
                      </div>
                    )}
                    {state.productName && (
                      <div className="inline-flex items-center gap-1.5 border border-[#f31524]/25 bg-[#f31524]/5 px-3 py-1.5 text-xs text-[#f31524] uppercase tracking-wider">
                        <Tag className="w-3 h-3" />
                        {state.productName}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Toll free */}
                <motion.a
                  href="tel:9004005151"
                  className="inline-flex items-center gap-3 border border-gray-400 hover:border-[#f31524]/40 px-5 py-3.5 transition-colors group"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65 }}
                >
                  <div className="w-8 h-8 bg-[#f31524]/10 flex items-center justify-center group-hover:bg-[#f31524] transition-colors">
                    <Phone className="w-4 h-4 text-[#f31524] group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-gray-400 uppercase tracking-widest leading-none mb-0.5">Toll Free</p>
                    <p className="text-gray-900 text-base group-hover:text-[#f31524] transition-colors">9004005151</p>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* ── Divider ──────────────────────────────────────────── */}
            <motion.div
              className="flex items-center gap-4 mb-14"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
            >
              <div className="flex-1 h-px bg-gray-100" />
              <span className="text-xs text-gray-300 uppercase tracking-[0.2em] flex-shrink-0">What happens next</span>
              <div className="flex-1 h-px bg-gray-100" />
            </motion.div>

            {/* ── Next steps ───────────────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
              {NEXT_STEPS.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  className="relative border border-gray-200 p-6 group hover:border-[#f31524]/20 hover:shadow-md transition-all duration-300"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  {/* Step number */}
                  <span className="absolute top-4 right-5 text-5xl font-medium text-gray-50 select-none leading-none">
                    {i + 1}
                  </span>
                  <div className="w-10 h-10 bg-[#f31524]/8 flex items-center justify-center mb-4 group-hover:bg-[#f31524] transition-colors">
                    <Icon className="w-5 h-5 text-[#f31524] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2 uppercase tracking-wide">{title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>

            {/* ── Countdown ────────────────────────────────────────── */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-gray-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-40 h-0.5 bg-gray-100 overflow-hidden">
                  <motion.div
                    className="h-full bg-[#f31524]"
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: REDIRECT_SECONDS, ease: 'linear' }}
                  />
                </div>
                <p className="text-sm text-gray-400 whitespace-nowrap">
                  Back to home in <span className="text-[#f31524] font-medium">{count}s</span>
                </p>
              </div>

              <button
                onClick={() => navigate('/google-ads')}
                className="inline-flex items-center gap-2 text-sm bg-white hover:bg-white text-gray-400 hover:text-[#f31524] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Go back now
              </button>
            </motion.div>

          </div>
        </main>

      </div>
    </div>
  );
}