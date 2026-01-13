import React from 'react';
import { Section, Heading, Button, FadeIn } from '../components/UI';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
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

          {/* Simple Form */}
          <FadeIn delay={0.2}>
            <form className="bg-luxury-gray border border-white/5 p-10 shadow-lg rounded-sm">
              <h3 className="font-serif text-2xl mb-6 text-white">Send a Message</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-base font-bold uppercase tracking-widest text-white mb-2">Name</label>
                  <input type="text" className="w-full bg-luxury-black border border-white/10 p-3 outline-none focus:border-gold-500 text-white rounded-sm" />
                </div>
                <div>
                  <label className="block text-base font-bold uppercase tracking-widest text-white mb-2">Email</label>
                  <input type="email" className="w-full bg-luxury-black border border-white/10 p-3 outline-none focus:border-gold-500 text-white rounded-sm" />
                </div>
                <div>
                  <label className="block text-base font-bold uppercase tracking-widest text-white mb-2">Message</label>
                  <textarea className="w-full bg-luxury-black border border-white/10 p-3 outline-none focus:border-gold-500 h-32 text-white rounded-sm"></textarea>
                </div>
                <Button fullWidth variant="primary">Send Message</Button>
              </div>
            </form>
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