import React from 'react';
import { Section, Heading, FadeIn } from '../components/UI';

const Accessibility: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <div className="max-w-4xl mx-auto">
          <Heading center title="Accessibility Statement" subtitle="Our Commitment" />
          
          <FadeIn>
            <div className="space-y-8 text-white text-lg leading-relaxed">
              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">General</h3>
                <p>
                  Saheli Spa Franchise strives to ensure that its services are accessible to people with disabilities. We have invested a significant amount of resources to help ensure that our website is made easier to use and more accessible for people with disabilities, with the strong belief that every person has the right to live with dignity, equality, comfort, and independence.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">Accessibility on this Website</h3>
                <p>
                  We make available the UserWay Website Accessibility Widget that is powered by a dedicated accessibility server. The software allows us to improve our compliance with the Web Content Accessibility Guidelines (WCAG 2.1).
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">Disclaimer</h3>
                <p>
                  We continue our efforts to constantly improve the accessibility of our site and services in the belief that it is our collective moral obligation to allow seamless, accessible, and unhindered use also for those of us with disabilities. Despite our efforts to make all pages and content on our website fully accessible, some content may not have yet been fully adapted to the strictest accessibility standards. This may be a result of not having found or identified the most appropriate technological solution.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">Here For You</h3>
                <p>
                  If you are experiencing difficulty with any content on our website or require assistance with any part of our site, please contact us during normal business hours and we will be happy to assist.
                </p>
              </div>

              <div className="bg-luxury-gray p-8 border border-white/5 rounded-sm">
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Contact Us</h3>
                <p className="mb-2">If you wish to report an accessibility issue, have any questions or need assistance, please contact Customer Support as follows:</p>
                <p className="text-gold-500 font-bold">Email: skincare108@yahoo.com</p>
                <p className="text-gold-500 font-bold">Phone: 305-592-9229</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </div>
  );
};

export default Accessibility;