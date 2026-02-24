import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  X, Loader2, Check, Mail, User, Building2, Phone,
  MessageSquare, ChevronDown,
} from 'lucide-react';

export interface GeneralQuoteFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
}

interface GeneralQuoteFormProps {
  onClose: () => void;
}

const PRODUCT_OPTIONS = [
  'Single Bed Laser Cutting Machine',
  'Double Bed Laser Cutting Machine',
  'GH Series Fiber Laser Cutting Machine',
  'Tube Laser - 2-Chuck System',
  'Tube Laser - 3-Chuck System',
  'TX3R Heavy-Duty Tube Laser Cutting Machine',
  'Sheet + Tube Combination Machine',
  '3D Laser Cutting Machine',
  'Automation & Storage Systems',
  'Not Sure / Need Guidance',
];

const FIELDS = [
  { id: 'name',    label: 'Full Name',     type: 'text'  as const, icon: User,          required: true,  placeholder: 'Your Name',             half: true  },
  { id: 'company', label: 'Company Name',  type: 'text'  as const, icon: Building2,     required: false, placeholder: 'Your Company (Optional)', half: true  },
  { id: 'email',   label: 'Email Address', type: 'email' as const, icon: Mail,          required: true,  placeholder: 'your@email.com',         half: true  },
  { id: 'phone',   label: 'Phone Number',  type: 'tel'   as const, icon: Phone,         required: true,  placeholder: '+91 98765 43210',        half: true  },
  { id: 'message', label: 'Message',       type: 'textarea' as const, icon: MessageSquare, required: false, placeholder: 'Tell us about your application, material, thickness, production volume...', half: false },
];

const GeneralQuoteForm: React.FC<GeneralQuoteFormProps> = ({ onClose }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Record<string, string>>({
    name: '', company: '', email: '', phone: '', productInterest: '', message: '',
  });
  const [errors, setErrors]             = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess]           = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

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
    if (!formData.productInterest) newErrors.productInterest = 'Please select a product interest';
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

    // ── Simulated submit — swap for emailjs later ──────────────────────────
    try {
  const res = await fetch("/api/send-mail", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...formData,
      productName: formData.productInterest,
      categoryName: "General Enquiry",
    }),
  });

  if (!res.ok) throw new Error("Mail failed");

  setSuccess(true);

  setTimeout(() => {
    onClose();
    navigate("/google-ads/thank-you", {
      state: {
        name: formData.name,
        productName:
          formData.productInterest !== "Not Sure / Need Guidance"
            ? formData.productInterest
            : "",
        categoryName: "General Enquiry",
      },
    });
  }, 900);
} catch (err) {
  alert("Failed to send request");
} finally {
  setIsSubmitting(false);
}
    // await emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...formData }, PUBLIC_KEY);
    // ──────────────────────────────────────────────────────────────────────

    setSuccess(true);
    setTimeout(() => {
      onClose();
      navigate('/google-ads/thank-you', {
        state: {
          name: formData.name,
          productName: formData.productInterest !== 'Not Sure / Need Guidance' ? formData.productInterest : '',
          categoryName: 'General Enquiry',
        },
      });
    }, 900);
  };

  const handleChange2 = (id: string, value: string) => {
    handleChange(id, value);
    if (errors[id]) setErrors(prev => { const e = { ...prev }; delete e[id]; return e; });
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
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', duration: 0.45 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Red top bar */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#f31524]" />

          {/* Header */}
          <div className="px-6 sm:px-8 pt-8 pb-6 border-b border-gray-100">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-700 bg-white  hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            
            <p className="text-sm text-gray-400 mt-2 leading-relaxed">
              Fill in your details and a dedicated engineer will reach out within 24 hours.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 sm:px-8 py-7 max-h-[68vh] overflow-y-auto">

            {/* Two-column grid for half-width fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">

              {FIELDS.filter(f => f.half).map(({ id, label, type, icon: Icon, required, placeholder }, index) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, duration: 0.35 }}
                >
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                    {label}{required && <span className="text-[#f31524] ml-1">*</span>}
                  </label>
                  <div className="relative">
                    <div className="absolute top-1/2 -translate-y-1/2 left-3 pointer-events-none">
                      <Icon className="w-4 h-4 text-gray-300" />
                    </div>
                    <input
                      type={type}
                      value={formData[id] || ''}
                      onChange={e => handleChange(id, e.target.value)}
                      placeholder={placeholder}
                      className="w-full pl-10 pr-4 py-3 text-sm bg-white text-gray-900 border border-gray-200 focus:outline-none focus:border-[#f31524] focus:ring-1 focus:ring-[#f31524]/20 transition-all duration-200 placeholder:text-gray-300"
                    />
                  </div>
                  <AnimatePresence>
                    {errors[id] && (
                      <motion.p className="mt-1 text-xs text-[#f31524]"
                        initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                        {errors[id]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            {/* Product Interest — custom dropdown */}
            <motion.div
              className="mt-5"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.35 }}
            >
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Product Interest <span className="text-[#f31524]">*</span>
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen(o => !o)}
                  className={`w-full flex items-center justify-between pl-10 pr-4 py-3 text-sm border transition-all duration-200 text-left ${
                    formData.productInterest ? 'text-gray-900' : 'text-gray-300'
                  } ${errors.productInterest ? 'border-[#f31524]' : 'border-gray-200 focus:border-[#f31524]'} bg-white`}
                >
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDown className={`w-4 h-4 text-gray-300 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                  <span className={formData.productInterest ? 'text-gray-900' : 'text-gray-300'}>
                    {formData.productInterest || 'Select a product or category...'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-300 flex-shrink-0 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.ul
                      className="absolute top-full left-0 right-0 z-50 bg-white border border-gray-200 text-black hover:text-black shadow-xl mt-1 max-h-52 overflow-y-auto"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                    >
                      {PRODUCT_OPTIONS.map(opt => (
                        <li key={opt}>
                          <button
                            type="button"
                            onClick={() => {
                              handleChange('productInterest', opt);
                              setDropdownOpen(false);
                              if (errors.productInterest)
                                setErrors(prev => { const e = { ...prev }; delete e.productInterest; return e; });
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm bg-white hover:text-black text-black transition-colors ${
                              formData.productInterest === opt
                                ? 'bg-white text-black '
                                : ' hover:bg-gray-50  text-black'
                            }`}
                          >
                            {opt}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
              <AnimatePresence>
                {errors.productInterest && (
                  <motion.p className="mt-1 text-xs text-[#f31524]"
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    {errors.productInterest}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Message */}
            {FIELDS.filter(f => !f.half).map(({ id, label, icon: Icon, required, placeholder }, index) => (
              <motion.div
                key={id}
                className="mt-5"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.30 + index * 0.06, duration: 0.35 }}
              >
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                  {label}{required && <span className="text-[#f31524] ml-1">*</span>}
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <Icon className="w-4 h-4 text-gray-300" />
                  </div>
                  <textarea
                    value={formData[id] || ''}
                    onChange={e => handleChange2(id, e.target.value)}
                    placeholder={placeholder}
                    rows={3}
                    className="w-full pl-10 pr-4 py-3 text-sm bg-white text-gray-900 border border-gray-200 focus:outline-none focus:border-[#f31524] focus:ring-1 focus:ring-[#f31524]/20 transition-all duration-200 resize-none placeholder:text-gray-300"
                  />
                </div>
              </motion.div>
            ))}

            {/* Submit */}
            <motion.div
              className="mt-7"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.35 }}
            >
              <motion.button
                type="submit"
                disabled={isSubmitting || success}
                className="w-full py-4 px-6 bg-[#f31524] text-white text-sm hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center gap-3"
                whileHover={!isSubmitting && !success ? { y: -1 } : {}}
                whileTap={!isSubmitting && !success ? { scale: 0.99 } : {}}
              >
                {isSubmitting && !success ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /><span>Submitting...</span></>
                ) : success ? (
                  <><Check className="w-4 h-4" /><span>Redirecting...</span></>
                ) : (
                  <><Mail className="w-4 h-4" /><span>Submit Quote Request</span></>
                )}
              </motion.button>

              <p className="text-xs text-gray-300 text-center mt-4 leading-relaxed">
                By submitting, you agree to our privacy policy. We will never share your data.
              </p>
            </motion.div>

          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GeneralQuoteForm;