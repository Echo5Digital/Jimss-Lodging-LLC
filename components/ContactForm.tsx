'use client';

import { useState, FormEvent } from 'react';
import { Send, User, Mail, Phone, MessageSquare, AlertCircle, CheckCircle } from 'lucide-react';

interface ContactFormProps {
  onSubmit?: (data: FormData) => void;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  showAppointmentNote?: boolean;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const validate = (data: FormData): FormErrors => {
  const errors: FormErrors = {};
  if (!data.name.trim()) {
    errors.name = 'Full name is required.';
  }
  if (!data.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (data.phone && !/^[+\d\s\-().]{7,20}$/.test(data.phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!data.message.trim()) {
    errors.message = 'Please include a message or request details.';
  } else if (data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  return errors;
};

export default function ContactForm({
  onSubmit,
  heading = 'Reserve Your Experience',
  subheading = 'Our concierge team will respond within 24 hours to confirm your request.',
  submitLabel = 'Send Enquiry',
  showAppointmentNote = true,
}: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (touched[field]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(formData));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, phone: true, message: true };
    setTouched(allTouched);
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit?.(formData);
      setSubmitted(true);
      setIsSubmitting(false);
    }, 600);
  };

  const inputBase =
    'w-full bg-white border text-sm font-body pl-10 pr-4 py-3 outline-none transition-all duration-200 placeholder-gray-400';
  const inputNormal = 'border-[#D6CEC0] focus:border-[#C9A96E] focus:ring-1 focus:ring-[#C9A96E]';
  const inputError = 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-300';

  if (submitted) {
    return (
      <div
        style={{
          backgroundColor: '#F8F5F0',
          fontFamily: 'Jost, sans-serif',
          borderRadius: '0.25rem',
        }}
        className="w-full max-w-xl mx-auto px-8 py-14 text-center shadow-lg"
      >
        <div className="flex justify-center mb-5">
          <CheckCircle size={52} color="#C9A96E" strokeWidth={1.5} />
        </div>
        <h3
          style={{
            fontFamily: 'var(--font-gilda-display), serif',
            color: '#222222',
            fontSize: '2rem',
            letterSpacing: '0.02em',
          }}
          className="mb-3 font-semibold"
        >
          Thank You
        </h3>
        <p style={{ color: '#222222' }} className="text-sm leading-relaxed opacity-75">
          Your enquiry has been received. A member of our concierge team will be in touch with you shortly.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTouched({});
            setErrors({});
          }}
          style={{
            backgroundColor: '#C9A96E',
            color: '#222222',
            borderRadius: '0.25rem',
            fontFamily: 'Jost, sans-serif',
            letterSpacing: '0.15em',
          }}
          className="mt-8 px-8 py-3 text-xs font-semibold uppercase tracking-widest shadow-md hover:opacity-90 transition-opacity"
        >
          New Enquiry
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: '#F8F5F0',
        fontFamily: 'Jost, sans-serif',
        borderRadius: '0.25rem',
      }}
      className="w-full max-w-xl mx-auto px-8 py-10 shadow-lg"
    >
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span
            style={{ backgroundColor: '#C9A96E' }}
            className="block h-px w-10 opacity-60"
          />
          <span
            style={{
              fontFamily: 'Jost, sans-serif',
              color: '#C9A96E',
              letterSpacing: '0.2em',
              fontSize: '0.65rem',
            }}
            className="uppercase font-semibold tracking-widest"
          >
            Contact Us
          </span>
          <span
            style={{ backgroundColor: '#C9A96E' }}
            className="block h-px w-10 opacity-60"
          />
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-gilda-display), serif',
            color: '#222222',
            fontSize: '2.1rem',
            letterSpacing: '0.02em',
          }}
          className="font-semibold leading-snug mb-2"
        >
          {heading}
        </h2>
        {subheading && (
          <p
            style={{ color: '#222222', fontSize: '0.85rem' }}
            className="opacity-65 leading-relaxed"
          >
            {subheading}
          </p>
        )}
      </div>

      {/* Divider */}
      <div
        style={{ backgroundColor: '#C9A96E' }}
        className="h-px w-16 mx-auto mb-8 opacity-40"
      />

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="cf-name"
            style={{ color: '#222222', fontSize: '0.72rem', letterSpacing: '0.12em' }}
            className="block uppercase font-semibold mb-1.5"
          >
            Full Name <span style={{ color: '#C9A96E' }}>*</span>
          </label>
          <div className="relative">
            <User
              size={15}
              color="#C9A96E"
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="cf-name"
              type="text"
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              aria-describedby={errors.name ? 'cf-name-error' : undefined}
              className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
              style={{ borderRadius: '0.25rem', color: '#222222' }}
            />
          </div>
          {errors.name && touched.name && (
            <p id="cf-name-error" className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
              <AlertCircle size={12} /> {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="cf-email"
            style={{ color: '#222222', fontSize: '0.72rem', letterSpacing: '0.12em' }}
            className="block uppercase font-semibold mb-1.5"
          >
            Email Address <span style={{ color: '#C9A96E' }}>*</span>
          </label>
          <div className="relative">
            <Mail
              size={15}
              color="#C9A96E"
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="cf-email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-describedby={errors.email ? 'cf-email-error' : undefined}
              className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
              style={{ borderRadius: '0.25rem', color: '#222222' }}
            />
          </div>
          {errors.email && touched.email && (
            <p id="cf-email-error" className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
              <AlertCircle size={12} /> {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="cf-phone"
            style={{ color: '#222222', fontSize: '0.72rem', letterSpacing: '0.12em' }}
            className="block uppercase font-semibold mb-1.5"
          >
            Phone Number <span style={{ color: '#222222', opacity: 0.4, fontWeight: 400 }}>(Optional)</span>
          </label>
          <div className="relative">
            <Phone
              size={15}
              color="#C9A96E"
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id="cf-phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              aria-describedby={errors.phone ? 'cf-phone-error' : undefined}
              className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
              style={{ borderRadius: '0.25rem', color: '#222222' }}
            />
          </div>
          {errors.phone && touched.phone && (
            <p id="cf-phone-error" className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
              <AlertCircle size={12} /> {errors.phone}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="cf-message"
            style={{ color: '#222222', fontSize: '0.72rem', letterSpacing: '0.12em' }}
            className="block uppercase font-semibold mb-1.5"
          >
            Message / Request <span style={{ color: '#C9A96E' }}>*</span>
          </label>
          <div className="relative">
            <MessageSquare
              size={15}
              color="#C9A96E"
              className="absolute left-3 top-3.5 pointer-events-none"
            />
            <textarea
              id="cf-message"
              rows={5}
              placeholder="Tell us about your stay preferences, special occasions, or any requests…"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              onBlur={() => handleBlur('message')}
              aria-describedby={errors.message ? 'cf-message-error' : undefined}
              className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
              style={{ borderRadius: '0.25rem', color: '#222222', paddingTop: '0.75rem' }}
            />
          </div>
          {errors.message && touched.message && (
            <p id="cf-message-error" className="flex items-center gap-1 mt-1.5 text-red-500 text-xs">
              <AlertCircle size={12} /> {errors.message}
            </p>
          )}
        </div>

        {/* Appointment note */}
        {showAppointmentNote && (
          <p
            style={{
              color: '#222222',
              fontSize: '0.75rem',
              borderLeft: '2px solid #C9A96E',
              paddingLeft: '0.75rem',
            }}
            className="opacity-60 leading-relaxed"
          >
            For same-day reservations or urgent requests, please call our front desk directly.
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            backgroundColor: isSubmitting ? '#d4bc8f' : '#C9A96E',
            color: '#222222',
            borderRadius: '0.25rem',
            fontFamily: 'Jost, sans-serif',
            letterSpacing: '0.18em',
            boxShadow: '0 4px 14px rgba(201,169,110,0.35)',
          }}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all duration-200 hover:opacity-90 active:scale-[0.99] disabled:cursor-not-allowed mt-2"
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Sending…
            </>
          ) : (
            <>
              <Send size={14} />
              {submitLabel}
            </>
          )}
        </button>
      </form>
    </div>
  );
}