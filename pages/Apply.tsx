import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Section, Heading, Button, FadeIn, Input } from '../components/UI';
import { AnimatePresence, motion } from 'framer-motion';

// List of US States for Dropdown
const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
  "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
  "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming"
];

const Apply: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [searchParams] = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stateParam = searchParams.get('state');
    if (stateParam && US_STATES.includes(stateParam)) {
      setSelectedState(stateParam);
    }
  }, [searchParams]);

  // Handle countdown and auto-reset
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSubmitted && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (isSubmitted && countdown === 0) {
      setIsSubmitted(false);
      if (formRef.current) {
        formRef.current.reset();
      }
      setSelectedState('');
    }
    return () => clearTimeout(timer);
  }, [isSubmitted, countdown]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);

    // Convert to URLSearchParams for absolute compatibility
    const params = new URLSearchParams();
    formData.forEach((value, key) => {
      params.append(key, value.toString());
    });

    const SCRIPT_URL = 'https://script.google.com/a/macros/tekmaxllc.com/s/AKfycbzuP4AfShTE5hsbmADrGA0SkS2_vX-gdclkEaR64isHYIR_fTCM8WUBJ7W9URGh2vP2/exec';

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: params,
      });

      setIsSubmitted(true);
      setIsSubmitting(false);
      setCountdown(5);

      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
      console.error('Error!', error);
      alert('There was an error submitting your application. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20">
      <Section gray>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Heading center title="Franchise Application" subtitle="Begin Your Journey" />
            <p className="text-white text-lg">
              Congratulations on taking your first steps towards owning a Saheli Spa Franchise. Please complete this form with as much detail as possible.
            </p>
          </div>

          <FadeIn>
            <div ref={containerRef} className="bg-luxury-gray p-6 md:p-8 rounded-sm shadow-xl border-t-4 border-gold-500 border border-white/5 relative">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="py-20 text-center"
                  >
                    <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-gold-500/20">
                      <Check className="text-white w-10 h-10" />
                    </div>
                    <h3 className="font-serif text-3xl text-white mb-4 italic">Thank You!</h3>
                    <p className="text-white text-lg max-w-sm mx-auto opacity-80 mb-6">
                      Your application has been received. Our team will contact you within 24-48 hours.
                    </p>
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-white/40 text-sm uppercase tracking-widest">Form will reset in</span>
                      <div className="w-12 h-12 rounded-full border-2 border-gold-500/30 flex items-center justify-center">
                        <span className="text-gold-500 font-bold text-xl">{countdown}</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <form
                    key="form"
                    ref={formRef}
                    className="space-y-6"
                    onSubmit={handleSubmit}
                    style={{ opacity: isSubmitting ? 0.7 : 1, pointerEvents: isSubmitting ? 'none' : 'auto' }}
                  >
                    {/* Section 1: Personal Information */}
                    <div className="space-y-4">
                      <h3 className="font-heading text-base font-bold text-white mb-6 uppercase tracking-wide border-b border-white/10 pb-2">
                        Personal Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          id="apply_full_name"
                          name="name"
                          label="Name *"
                          required
                          autoComplete="name"
                        />
                        <Input
                          id="apply_email_address"
                          name="email"
                          type="email"
                          label="Email *"
                          required
                          autoComplete="email"
                        />
                      </div>
                      <div className="mb-6">
                        <label htmlFor="apply_territory" className="block text-base font-bold uppercase tracking-widest text-white mb-2">Desired Territory *</label>
                        <select
                          id="apply_territory"
                          name="desired_territory"
                          className="w-full bg-luxury-black border border-white/10 p-3 outline-none focus:border-gold-500 transition-colors text-white text-base rounded-sm"
                          required
                          value={selectedState}
                          onChange={(e) => setSelectedState(e.target.value)}
                        >
                          <option value="">--- Select Choice ---</option>
                          {US_STATES.map(state => (
                            <option key={state} value={state}>{state}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Section 2: Employment History */}
                    <div>
                      <h3 className="font-heading text-base font-bold text-white mb-6 uppercase tracking-wide border-b border-white/10 pb-2">
                        Employment / Business Experience History
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <Input name="current_company" label="Company" />
                        <Input name="current_employment_dates" label="Date Of Employment (Month/Years)" />
                      </div>
                      <Input name="current_position" label="Position / Title" />
                    </div>

                    {/* Section 3: Former Employment */}
                    <div>
                      <h3 className="font-heading text-base font-bold text-white mb-6 uppercase tracking-wide border-b border-white/10 pb-2">
                        Former Employment / Business Experience History
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <Input name="former_company" label="Company" />
                        <Input name="former_employment_dates" label="Date Of Employment (Month/Years)" />
                      </div>
                      <Input name="former_position" label="Position / Title" />
                    </div>

                    {/* Section 4: Financial Information */}
                    <div>
                      <h3 className="font-heading text-base font-bold text-white mb-6 uppercase tracking-wide border-b border-white/10 pb-2">
                        Financial Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <Input name="net_worth" label="Net Worth" />
                        <Input name="annual_income" label="Total Annual Income" />
                      </div>
                      <div>
                        <label className="block text-base font-bold uppercase tracking-widest text-white mb-2">Liquid Capital *</label>
                        <select name="liquid_capital" className="w-full bg-luxury-black border border-white/10 p-3 outline-none focus:border-gold-500 transition-colors text-white text-base rounded-sm" required>
                          <option value="">--- Select Choice ---</option>
                          <option value="<50k">&lt; 50K</option>
                          <option value="50K-100K">50K - 100K</option>
                          <option value="100K+">100K+</option>
                        </select>
                      </div>
                    </div>

                    {/* Section 5: Consent & Signature */}
                    <div className="pt-4 border-t border-white/10">
                      <div className="flex items-start gap-3 mb-8">
                        <input name="consent_checkbox" type="checkbox" id="consent" className="mt-1 w-5 h-5 text-gold-500 border-gray-600 rounded bg-luxury-black focus:ring-gold-500" required />
                        <label htmlFor="consent" className="text-base text-white leading-relaxed">
                          By signing below, you consent to Saheli Eyebrow Threading using automated technology, including emails and SMS messages, to contact you at the phone number and email address you provide. View our Privacy Policy.
                        </label>
                      </div>

                      <div className="mb-6">
                        <label className="block text-base font-bold uppercase tracking-widest text-white mb-2">Signature</label>
                        <input
                          name="signature"
                          type="text"
                          placeholder="Type your full name as signature"
                          className="w-full bg-transparent border-b-2 border-white/20 p-4 outline-none focus:border-gold-500 transition-colors text-white font-script text-2xl"
                          required
                        />
                        <p className="text-sm text-white mt-2">By signing, you agree to receive franchise opportunity information via SMS, calls and emails from Saheli Eyebrow Threading.</p>
                      </div>

                      <Button
                        type="submit"
                        fullWidth
                        variant="primary"
                        className="mt-4 shadow-xl hover:shadow-2xl text-base py-5"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending Request...' : 'Submit Application'}
                      </Button>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </Section>
    </div>
  );
};

export default Apply;