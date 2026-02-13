'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Check, Mail, User, Building2, Phone, MessageSquare } from 'lucide-react';
import emailjs from '@emailjs/browser';

export interface ContactFormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea';
  icon?: React.ReactNode;
  required?: boolean;
  placeholder?: string;
}

const CONTACT_FORM_FIELDS: ContactFormField[] = [
  {
    id: 'name',
    label: 'Full Name',
    type: 'text',
    icon: <User className="w-5 h-5 text-gray-400 bg-transparent" />,
    required: true,
    placeholder:  'Your Name',
  },
  {
    id: 'company',
    label: 'Company Name',
    type: 'text',
    icon: <Building2 className="w-5 h-5 text-gray-400 bg-transparent" />,
    required: false,
    placeholder: 'Your Company (Optional)',
  },
  {
    id: 'email',
    label: 'Email Address',
    type: 'email',
    icon: <Mail className="w-5 h-5 text-gray-400 bg-transparent" />,
    required: true,
    placeholder: 'your@email.com',
  },
  {
    id: 'phone',
    label: 'Phone Number',
    type: 'tel',
    icon: <Phone className="w-5 h-5 text-gray-400 bg-transparent" />,
    required: true,
    placeholder: '+91 98765 43210',
  },
  {
    id: 'message',
    label: 'Message',
    type: 'textarea',
    icon: <MessageSquare className="w-5 h-5 text-gray-400 bg-transparent" />,
    required: true,
    placeholder: 'Tell us about your requirements...',
  },
];

interface FormGoogleAdsProps {
  onClose: () => void;
  onSuccess?: (payload: Record<string, string>) => void;
  title?: string;
  subtitle?: string;
}

const FormGoogleAds: React.FC<FormGoogleAdsProps> = ({
  onClose,
  onSuccess,
  title = 'Get in Touch',
  subtitle = 'Fill out the form below and our team will get back to you within 24 hours.',
}) => {
  const [formData, setFormData] = useState<Record<string, string>>({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    CONTACT_FORM_FIELDS.forEach((field) => {
      const value = (formData[field.id] || '').trim();

      if (field.required && !value) {
        newErrors[field.id] = `${field.label} is required`;
        return;
      }

      if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        newErrors[field.id] = 'Please enter a valid email address';
      }

      if (field.type === 'tel' && value && !/^[\d\s+()-]{7,}$/.test(value)) {
        newErrors[field.id] = 'Please enter a valid phone number';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const content = CONTACT_FORM_FIELDS.map(
        (field) => `${field.label}: ${formData[field.id] || 'N/A'}`
      ).join('\n');

      const payload = {
        subject: 'New Contact Form Submission - Google Ads',
        submission_date: new Date().toLocaleString(),
        content,
      };

      console.log('Sending payload:', payload);

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        payload,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSuccess(true);
      onSuccess?.(payload);

      setTimeout(() => {
        setIsSubmitting(false);
        onClose();
      }, 1500);
    } catch (err) {
      console.error(err);
      setSubmitError('Failed to submit. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
    if (errors[fieldId]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldId];
        return newErrors;
      });
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white w-full max-w-2xl shadow-2xl relative overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', duration: 0.5 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Decorative Header Background */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#f31524] via-[#f31524]/80 to-[#f31524]" />

          {/* Header */}
          <div className="relative bg-white px-6 sm:px-8 pt-8 pb-6 border-b border-gray-200">
            <motion.button
              type="button"
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors duration-300 bg-transparent p-2 hover:bg-gray-100"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5 bg-transparent" />
            </motion.button>

            <h2 className="text-3xl sm:text-4xl font-light text-gray-900 mb-2 bg-transparent pr-12">
              {title}
            </h2>
            <p className="text-base text-gray-600 font-light leading-relaxed bg-transparent">
              {subtitle}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 sm:px-8 py-8 max-h-[70vh] overflow-y-auto bg-white">
            <div className="space-y-6 bg-transparent">
              {CONTACT_FORM_FIELDS.map((field, index) => (
                <motion.div
                  key={field.id}
                  className="bg-transparent"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2 bg-transparent">
                    {field.label}
                    {field.required && <span className="text-[#f31524] ml-1 bg-transparent">*</span>}
                  </label>

                  <div className="relative bg-transparent">
                    {field.type === 'textarea' ? (
                      <div className="relative bg-transparent">
                        <div className="absolute top-3 left-3 z-10 bg-transparent pointer-events-none">
                          {field.icon}
                        </div>
                        <textarea
                          value={formData[field.id] || ''}
                          onChange={(e) => handleInputChange(field.id, e.target.value)}
                          className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f31524] focus:border-transparent transition-all duration-300 resize-none"
                          placeholder={field.placeholder}
                          rows={4}
                        />
                      </div>
                    ) : (
                      <div className="relative bg-transparent">
                        <div className="absolute top-1/2 -translate-y-1/2 left-3 z-10 bg-transparent pointer-events-none">
                          {field.icon}
                        </div>
                        <input
                          type={field.type}
                          value={formData[field.id] || ''}
                          onChange={(e) => handleInputChange(field.id, e.target.value)}
                          className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f31524] focus:border-transparent transition-all duration-300"
                          placeholder={field.placeholder}
                        />
                      </div>
                    )}
                  </div>

                  <AnimatePresence>
                    {errors[field.id] && (
                      <motion.p
                        className="mt-2 text-sm text-[#f31524] bg-transparent"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {errors[field.id]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}

              {/* Submit Error */}
              <AnimatePresence>
                {submitError && (
                  <motion.div
                    className="text-sm text-[#f31524] bg-[#f31524]/10 px-4 py-3 border border-[#f31524]/20"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {submitError}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <div className="pt-4 bg-transparent">
                <motion.button
                  type="submit"
                  disabled={isSubmitting || success}
                  className="w-full py-4 px-6 bg-[#f31524] text-white hover:bg-[#f31524]/90 font-medium flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl"
                  whileHover={!isSubmitting && !success ? { y: -2 } : {}}
                  whileTap={!isSubmitting && !success ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin bg-transparent text-white" />
                      <span className="bg-transparent text-white">Submitting...</span>
                    </>
                  ) : success ? (
                    <>
                      <Check className="w-5 h-5 bg-transparent text-white" />
                      <span className="bg-transparent text-white">Sent Successfully</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-5 h-5 bg-transparent text-white" />
                      <span className="bg-transparent text-white">Send Message</span>
                    </>
                  )}
                </motion.button>

                {/* Success Message */}
                <AnimatePresence>
                  {success && (
                    <motion.div
                      className="mt-4 text-center text-sm text-green-700 bg-green-50 px-4 py-3 border border-green-200"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                    >
                      <div className="flex items-center justify-center gap-2 bg-transparent">
                        <Check className="w-4 h-4 bg-transparent text-green-700" />
                        <span className="bg-transparent text-green-700">
                          Thank you! We'll be in touch soon.
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </form>

          {/* Footer Note */}
          <div className="px-6 sm:px-8 pb-6 bg-white">
            <p className="text-xs text-gray-500 text-center font-light leading-relaxed bg-transparent">
              By submitting this form, you agree to our privacy policy and terms of service.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FormGoogleAds;