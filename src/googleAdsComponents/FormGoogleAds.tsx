import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Check, Mail, User, Building2, Phone, MessageSquare } from 'lucide-react';

export interface QuoteFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  productName: string;
  categoryName: string;
}

interface FormQuoteProps {
  onClose: () => void;
  onSuccess: (data: QuoteFormData) => void;
  productName?: string;
  categoryName?: string;
}

const FIELDS = [
  { id: 'name',    label: 'Full Name',       type: 'text'     as const, icon: User,          required: true,  placeholder: 'Your Name' },
  { id: 'company', label: 'Company Name',    type: 'text'     as const, icon: Building2,     required: false, placeholder: 'Your Company (Optional)' },
  { id: 'email',   label: 'Email Address',   type: 'email'    as const, icon: Mail,          required: true,  placeholder: 'your@email.com' },
  { id: 'phone',   label: 'Phone Number',    type: 'tel'      as const, icon: Phone,         required: true,  placeholder: '+91 98765 43210' },
  { id: 'message', label: 'Message',         type: 'textarea' as const, icon: MessageSquare, required: false, placeholder: 'Tell us about your requirements...' },
];

const FormQuote: React.FC<FormQuoteProps> = ({
  onClose,
  onSuccess,
  productName = '',
  categoryName = '',
}) => {
  const [formData, setFormData] = useState<Record<string, string>>({
    name: '', company: '', email: '', phone: '', message: '',
  });
  const [errors, setErrors]         = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess]       = useState(false);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    FIELDS.forEach(({ id, label, type, required }) => {
      const val = (formData[id] || '').trim();
      if (required && !val) { newErrors[id] = `${label} is required`; return; }
      if (type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))
        newErrors[id] = 'Please enter a valid email address';
      if (type === 'tel' && val && !/^[\d\s+()-]{7,}$/.test(val))
        newErrors[id] = 'Please enter a valid phone number';
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors(prev => { const e = { ...prev }; delete e[id]; return e; });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    // ── Simulated submit — swap this block for emailjs later ──────────────
    await new Promise(res => setTimeout(res, 1000));
    // emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...formData, productName, categoryName }, PUBLIC_KEY);
    // ──────────────────────────────────────────────────────────────────────

    setSuccess(true);
    setTimeout(() => {
      onSuccess({ ...formData, productName, categoryName } as QuoteFormData);
      onClose();
    }, 800);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white w-full max-w-2xl shadow-2xl relative overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', duration: 0.5 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Red top bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#f31524]" />

          {/* Header */}
          <div className="relative bg-white px-6 sm:px-8 pt-8 pb-6 border-b border-gray-200">
            <motion.button
              type="button" onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100"
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5" />
            </motion.button>

            <h2 className="text-3xl sm:text-4xl font-light text-gray-900 mb-1 pr-12">
              Get a Quote
            </h2>

            {/* Show product + category if passed */}
            {/* {(productName || categoryName) && (
              <div className="flex flex-wrap gap-2 mt-3">
                {categoryName && (
                  <span className="text-xs px-3 py-1 border border-gray-200 text-gray-500 uppercase tracking-wider">
                    {categoryName}
                  </span>
                )}
                {productName && (
                  <span className="text-xs px-3 py-1 bg-[#f31524]/10 border border-[#f31524]/20 text-[#f31524] uppercase tracking-wider">
                    {productName}
                  </span>
                )}
              </div>
            )} */}

            <p className="text-sm text-gray-500 font-light leading-relaxed mt-3">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 sm:px-8 py-8 max-h-[65vh] overflow-y-auto bg-white">
            <div className="space-y-5">
              {FIELDS.map(({ id, label, type, icon: Icon, required, placeholder }, index) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07, duration: 0.4 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label}
                    {required && <span className="text-[#f31524] ml-1">*</span>}
                  </label>

                  <div className="relative">
                    {type === 'textarea' ? (
                      <>
                        <div className="absolute top-3 left-3 pointer-events-none">
                          <Icon className="w-5 h-5 text-gray-400" />
                        </div>
                        <textarea
                          value={formData[id] || ''}
                          onChange={e => handleChange(id, e.target.value)}
                          placeholder={placeholder}
                          rows={4}
                          className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f31524] focus:border-transparent transition-all duration-300 resize-none"
                        />
                      </>
                    ) : (
                      <>
                        <div className="absolute top-1/2 -translate-y-1/2 left-3 pointer-events-none">
                          <Icon className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                          type={type}
                          value={formData[id] || ''}
                          onChange={e => handleChange(id, e.target.value)}
                          placeholder={placeholder}
                          className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f31524] focus:border-transparent transition-all duration-300"
                        />
                      </>
                    )}
                  </div>

                  <AnimatePresence>
                    {errors[id] && (
                      <motion.p
                        className="mt-1.5 text-xs text-[#f31524]"
                        initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                      >
                        {errors[id]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}

              {/* Submit */}
              <div className="pt-2">
                <motion.button
                  type="submit"
                  disabled={isSubmitting || success}
                  className="w-full py-4 px-6 bg-[#f31524] text-white hover:bg-[#f31524]/90 font-medium flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-lg"
                  whileHover={!isSubmitting && !success ? { y: -2 } : {}}
                  whileTap={!isSubmitting && !success ? { scale: 0.98 } : {}}
                >
                  {isSubmitting && !success ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /><span>Submitting...</span></>
                  ) : success ? (
                    <><Check className="w-5 h-5" /><span>Redirecting...</span></>
                  ) : (
                    <><Mail className="w-5 h-5" /><span>Request Quote</span></>
                  )}
                </motion.button>
              </div>
            </div>
          </form>

          <div className="px-6 sm:px-8 pb-5 bg-white">
            <p className="text-xs text-gray-400 text-center font-light">
              By submitting this form, you agree to our privacy policy and terms of service.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FormQuote;