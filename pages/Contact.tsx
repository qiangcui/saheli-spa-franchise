import React, { useState, useRef, useEffect } from 'react';
import { Section, Heading, Button, FadeIn, Input } from '../components/UI';
import { Mail, Phone, MapPin, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const formRef = useRef<HTMLFormElement>(null);

  // Handle countdown and auto-reset
  useEffect(() => {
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
    }
    return () => clearTimeout(timer);
  }, [isSubmitted, countdown]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    formData.append('form_type', 'contact');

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

    } catch (error) {
      console.error('Error!', error);
      alert('There was an error sending your message. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-[18px] md:pt-8">
      <Section>
        <Heading center title="Contact Us" subtitle="Get in Touch" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">

          {/* Contact Info */}
          <FadeIn>
            <div className="bg-luxury-gray text-white p-10 h-full flex flex-col justify-center rounded-sm border border-white/5">
              <h3 className="font-serif text-2xl mb-8">Corporate Headquarters</h3>

              <div className="space-y-8">
                <div className="flex items-start">
                  <MapPin className="text-gold-500 w-6 h-6 mr-4 mt-1" />
                  <div>
                    <p className="font-bold uppercase tracking-wider text-base text-gold-500 mb-1">Visit Us</p>
                    <p className="text-white text-lg">10890 Dartmouth Ave. #5<br />Denver, CO 80014</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="text-gold-500 w-6 h-6 mr-4 mt-1" />
                  <div>
                    <p className="font-bold uppercase tracking-wider text-base text-gold-500 mb-1">Call Us</p>
                    <p className="text-white text-lg">305-592-9229</p>
                    <p className="text-white text-sm mt-1">Mon-Fri, 9am - 5pm MST</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="text-gold-500 w-6 h-6 mr-4 mt-1" />
                  <div>
                    <p className="font-bold uppercase tracking-wider text-base text-gold-500 mb-1">Email Us</p>
                    <p className="text-white text-lg">skincare108@yahoo.com</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.2}>
            <div className="bg-luxury-gray border border-white/5 p-10 shadow-lg rounded-sm relative min-h-[500px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-gold-500/20">
                      <Check className="text-white w-10 h-10" />
                    </div>
                    <h3 className="font-serif text-3xl text-white mb-4 italic">Thank You!</h3>
                    <p className="text-white text-lg max-w-sm mx-auto opacity-80 mb-6">
                      Your message has been sent successfully. Our team will get back to you shortly.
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
                    onSubmit={handleSubmit}
                    method="POST"
                    className="space-y-6"
                    style={{ opacity: isSubmitting ? 0.7 : 1, pointerEvents: isSubmitting ? 'none' : 'auto' }}
                  >
                    <h3 className="font-serif text-2xl mb-6 text-white">Send a Message</h3>
                    <div className="space-y-4">
                      <Input
                        name="personal_name"
                        label="Name"
                        required
                        placeholder="Your full name"
                      />
                      <Input
                        name="personal_email"
                        type="email"
                        label="Email"
                        required
                        placeholder="your@email.com"
                      />
                      <div>
                        <label className="block text-base font-bold uppercase tracking-widest text-white mb-2">Message</label>
                        <textarea
                          name="message"
                          required
                          className="w-full bg-luxury-black border border-white/10 p-3 outline-none focus:border-gold-500 h-32 text-white rounded-sm placeholder-gray-500 transition-colors"
                          placeholder="How can we help you?"
                        ></textarea>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      fullWidth
                      variant="primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Map Placeholder */}
      <div className="h-96 w-full bg-luxury-charcoal relative grayscale">
        <iframe
          src="https://maps.google.com/maps?q=10890%20Dartmouth%20Ave%20%235%20Denver%20CO%2080014&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, opacity: 0.6 }}
          loading="lazy"
          title="Map"
        ></iframe>
        <div className="absolute inset-0 pointer-events-none border-t-8 border-gold-500"></div>
      </div>
    </div>
  );
};

export default Contact;