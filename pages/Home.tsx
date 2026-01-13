import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, MapPin, Store, DollarSign, Users, TrendingUp, Gem, Scissors, X } from 'lucide-react';
import { Button, Section, Heading, FadeIn, Input, FlipCard, CountUp } from '../components/UI';
import { AnimatePresence, motion } from 'framer-motion';

import store2 from '../resources/store2.jpeg';
import home1 from '../resources/home1.png';
import USAMap from '../components/USAMap';

// List of US States for Dropdown
const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
  "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
  "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming"
];

const Home: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupState, setPopupState] = useState('');
  const navigate = useNavigate();
  const formRef = useRef<HTMLDivElement>(null);
  const formElementRef = useRef<HTMLFormElement>(null);

  // Handle countdown and auto-reset
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSubmitted && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (isSubmitted && countdown === 0) {
      setIsSubmitted(false);
      if (formElementRef.current) {
        formElementRef.current.reset();
      }
      setSelectedState('');
    }
    return () => clearTimeout(timer);
  }, [isSubmitted, countdown]);

  const handleScrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMapStateClick = (stateName: string) => {
    setPopupState(stateName);
    setIsPopupOpen(true);
  };

  const handlePopupAction = () => {
    setIsPopupOpen(false);
    navigate(`/apply?state=${encodeURIComponent(popupState)}`);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);

    // Convert FormData to URLSearchParams for absolute compatibility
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
    <>
      {/* Hero Section - Split Layout */}
      <div className="relative min-h-[90vh] flex flex-col lg:flex-row bg-luxury-black">
        {/* Left: Text Content with Background Image */}
        <div className="lg:w-1/2 flex flex-col justify-center p-8 lg:p-16 xl:p-24 relative z-10 lg:sticky lg:top-20 lg:h-[calc(100vh-80px)] overflow-hidden">
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={store2}
              alt="Saheli Spa Interior"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/95 to-luxury-black/70"></div>
          </div>

          <div className="relative z-10">
            <FadeIn>
              <div className="mb-8 mt-12 lg:mt-0">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-[1px] w-8 bg-gold-400"></div>
                  <span className="text-gold-400 font-bold tracking-[0.2em] text-base uppercase block">Franchise Opportunity</span>
                </div>

                <h1 className="font-serif text-4xl xl:text-6xl text-white mt-2 mb-8 leading-tight">
                  From Denver to <br />
                  <span className="italic text-gold-200 font-light">your community.</span>
                </h1>

                <div className="border-l-2 border-gold-500 pl-6 mb-10">
                  <h2 className="text-xl md:text-2xl text-white font-heading font-light uppercase tracking-wide">
                    Proven beauty & wellness franchise opportunities
                  </h2>
                </div>

                <p className="text-white text-xl mb-10 leading-8 font-sans font-light max-w-lg">
                  Congratulations on taking your first steps towards owning a Saheli Spa Franchise. Please complete this form with as much detail as possible.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/franchise">
                    <Button variant="white-gold" className="w-full sm:w-auto">Franchise Services</Button>
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Right: Detailed Form */}
        <div className="lg:w-1/2 bg-luxury-charcoal border-l border-white/5 relative" ref={formRef}>
          <div className="p-4 lg:p-8 xl:p-12">
            <FadeIn delay={0.2}>
              <div className="bg-luxury-gray p-6 md:p-8 rounded-sm shadow-xl border-t-4 border-gold-500 relative">
                {/* Conditional Rendering without AnimatePresence for stability */}
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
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
                    ref={formElementRef}
                    className="space-y-8"
                    onSubmit={handleFormSubmit}
                    style={{ opacity: isSubmitting ? 0.7 : 1, pointerEvents: isSubmitting ? 'none' : 'auto' }}
                  >
                    {/* Section 1: Personal Information */}
                    <div>
                      <h3 className="font-heading text-base font-bold text-white mb-6 uppercase tracking-wide border-b border-white/10 pb-2">
                        Personal Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <Input
                          id="home_name"
                          name="name"
                          label="Full Name *"
                          required
                        />
                        <Input
                          id="home_email"
                          name="email"
                          type="email"
                          label="Email Address *"
                          required
                        />
                      </div>
                      <div className="mb-6">
                        <label className="block text-base font-bold uppercase tracking-widest text-white mb-2">Desired Territory *</label>
                        <select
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
                      <div className="mb-6">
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
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Stats Section - Animated Counters */}
      <section className="bg-black text-white py-20 relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-800/50">
            <CountUp end={122.9} suffix="B" label="Market Revenue (2025)" prefix="$" />
            <CountUp end={2.7} suffix="%" label="Annual Growth Rate" />
            <CountUp end={239.3} suffix="" label="Revenue Per Capita" prefix="$" />
            <CountUp end={182} suffix="M+" label="Spa Visits (2023)" />
          </div>
          <div className="text-center mt-12 opacity-50 text-sm tracking-widest uppercase font-sans">
            Source: Statista
          </div>
        </div>
      </section>

      {/* About Us */}
      <Section gray>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold-500/20 rounded-full opacity-50 blur-xl"></div>
              <img
                src={home1}
                alt="Saheli Spa"
                className="w-full h-[400px] object-cover rounded-sm shadow-2xl relative z-10"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Heading title="About Us" subtitle="Our Heritage" />
            <div className="text-[15.75px] text-white leading-relaxed mb-10">
              <p>
                Established by Gita Bhandari, an eyebrow artist with a passion for art and entrepreneurship, Saheli Spa has grown from a single salon to a regional leader, fueled by a loyal customer base.
              </p>
              <p className="mt-4">
                A thriving spa and beauty business with five locations in Denver, Colorado, Saheli Spa is recognized for its clean, welcoming atmosphere and organized operations. Now franchising, Saheli Spa aims to share its proven business model and commitment to high-quality services with entrepreneurs seeking to replicate its success.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Link to="/franchise">
                <Button variant="dark" fullWidth>Model</Button>
              </Link>
              <Link to="/franchise/investment">
                <Button variant="outline" fullWidth>Investment</Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Why Join - Cards Section */}
      <Section>
        <Heading
          center
          title="Why Saheli Spa?"
          subtitle="4 Great Reasons To Join Us"
          className="max-w-4xl mx-auto"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          <FadeIn delay={0.1}>
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-luxury-gray shadow-lg border border-white/5 p-8 flex flex-col items-center text-center rounded-sm h-full"
            >
              <div className="text-gold-500 mb-6">
                <TrendingUp size={48} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                Low-Investment, High Returns
              </h3>
              <div className="w-8 h-1 bg-gold-500 my-4"></div>
              <p className="text-lg text-white leading-relaxed">
                While other franchises require a million-dollar investment, we offer a lucrative opportunity without spending a fortune.
              </p>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-luxury-gray shadow-lg border border-white/5 p-8 flex flex-col items-center text-center rounded-sm h-full"
            >
              <div className="text-gold-500 mb-6">
                <Users size={48} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                Small, Easy to Manage Staff
              </h3>
              <div className="w-8 h-1 bg-gold-500 my-4"></div>
              <p className="text-lg text-white leading-relaxed">
                You only need a small crew to be successful.
              </p>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-luxury-gray shadow-lg border border-white/5 p-8 flex flex-col items-center text-center rounded-sm h-full"
            >
              <div className="text-gold-500 mb-6">
                <Store size={48} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                Small Footprint Big Impact
              </h3>
              <div className="w-8 h-1 bg-gold-500 my-4"></div>
              <p className="text-lg text-white leading-relaxed">
                Minimum 900 square feet
              </p>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-luxury-gray shadow-lg border border-white/5 p-8 flex flex-col items-center text-center rounded-sm h-full"
            >
              <div className="text-gold-500 mb-6">
                <Gem size={48} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                Endless Opportunities
              </h3>
              <div className="w-8 h-1 bg-gold-500 my-4"></div>
              <p className="text-lg text-white leading-relaxed">
                An unlimited potential client base with huge demand for our services.
              </p>
            </motion.div>
          </FadeIn>
        </div>
      </Section>

      {/* Services Showcase (Compact) */}
      <Section gray>
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Heading center title="Popular Services" subtitle="Revenue Streams" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            "Threading", "Eyelash Extension", "Eyelash Refills", "Waxing Services",
            "Henna For Hair", "Eyebrow Tinting", "Services For Men", "Facial Services", "Lash Lifting", "Brow Lamination"
          ].map((service, i) => (
            <motion.div
              key={i}
              className="bg-luxury-black p-6 rounded-sm shadow-sm text-center border border-white/5 hover:border-gold-500 transition-all cursor-default flex flex-col items-center justify-center h-48"
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 bg-luxury-charcoal rounded-full flex items-center justify-center mb-5 border border-white/10">
                <Scissors className="w-6 h-6 text-gold-500" />
              </div>
              <span className="font-heading font-medium text-lg uppercase tracking-wide text-white">{service}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Available Territories Callout */}
      <Section className="bg-luxury-black relative overflow-hidden border-t border-gold-500/20">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Heading center title="Available Territories" subtitle="Nationwide Growth" />
          <p className="text-white text-xl mb-12 leading-relaxed opacity-80">
            Saheli Eyebrow Threading is expanding rapidly across the country. Check below to see if your market is available and <span className="text-gold-500 font-bold">click on a state</span> to start your application.
          </p>

          <USAMap
            selectedState={selectedState}
            onStateClick={handleMapStateClick}
          />
        </div>
      </Section>

      {/* Final CTA */}
      <section className="py-24 bg-luxury-charcoal text-center border-t border-gold-500">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase mb-4 text-white">
              Give us a call today
            </h2>
            <a href="tel:305-592-9229" className="text-gold-500 text-2xl md:text-5xl font-serif font-bold hover:text-white transition-colors">
              305-592-9229
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Territory Popup */}
      <AnimatePresence>
        {isPopupOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPopupOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-luxury-black border border-gold-500/20 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setIsPopupOpen(false)}
                className="absolute top-4 right-4 text-white/40 hover:text-gold-500 transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-gold-500/20">
                  <MapPin className="text-gold-500 w-10 h-10" />
                </div>

                <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4 uppercase tracking-widest">
                  {popupState}
                </h3>

                <div className="w-12 h-1 bg-gold-500 mx-auto mb-6"></div>

                <p className="text-xl text-white/70 mb-10 leading-relaxed font-serif italic">
                  We have territory available in <span className="text-gold-500">{popupState}</span>!
                </p>

                <Button
                  variant="primary"
                  fullWidth
                  className="py-6 text-lg uppercase tracking-widest shadow-2xl"
                  onClick={handlePopupAction}
                >
                  Own A Saheli Spa in {popupState}
                </Button>

                <p className="mt-8 text-xs text-white/30 uppercase tracking-[0.3em]">
                  Limited Opportunities Available in this Region
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Home;