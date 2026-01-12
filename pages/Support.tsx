import React from 'react';
import { Section, Heading, FadeIn } from '../components/UI';

const Support: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative bg-black py-24">
        <div className="container mx-auto px-6 text-center text-white">
          <FadeIn>
            <Heading light center title="World-Class Support" subtitle="We Have Your Back" />
            <p className="max-w-2xl mx-auto text-white text-lg">
              You are in business for yourself, but never by yourself. From site selection to profitability coaching, we are with you every step of the way.
            </p>
          </FadeIn>
        </div>
      </div>

      <Section gray>
        <div className="space-y-24">
          {/* Support Phases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <FadeIn>
              <div className="bg-luxury-black p-10 border border-white/5 shadow-lg rounded-sm h-full">
                <h3 className="font-serif text-3xl mb-4 text-white">Pre-Opening</h3>
                <p className="text-gold-500 font-bold text-base uppercase tracking-widest mb-8">Foundation</p>
                <ul className="space-y-4 text-white text-lg">
                  {[
                    "Site selection",
                    "Contractor negotiations",
                    "Purchasing equipment",
                    "Hiring and retention",
                    "Community marketing",
                    "Go to market advertising",
                    "Bookkeeping"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center">
                      <span className="w-2 h-2 bg-gold-500 rounded-full mr-4"></span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-luxury-black text-white p-10 border border-white/5 shadow-lg rounded-sm h-full">
                <h3 className="font-serif text-3xl mb-4 text-white">Post-Opening</h3>
                <p className="text-gold-500 font-bold text-base uppercase tracking-widest mb-8">Growth</p>
                <ul className="space-y-4 text-white text-lg">
                  {[
                    "Profitability coaching",
                    "Business development",
                    "Advertising strategies",
                    "Ongoing Operations support",
                    "Expansion opportunities"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center">
                      <span className="w-2 h-2 bg-gold-500 rounded-full mr-4"></span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          {/* Marketing & Ongoing Support Blurbs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <FadeIn>
                <img src="https://picsum.photos/seed/marketing_social/800/600" className="rounded-sm shadow-xl grayscale-[40%]" alt="Marketing" />
             </FadeIn>
             <FadeIn delay={0.2}>
                <Heading title="Marketing & Support" subtitle="Continuous Growth" />
                <div className="space-y-8">
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-white">Marketing</h4>
                    <p className="text-white text-lg leading-relaxed">
                      We use unique marketing strategies to keep our regular customers returning and to entice new ones to join us.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-white">Ongoing Support</h4>
                    <p className="text-white text-lg leading-relaxed">
                      In addition to our training program, you will have ongoing support and resources to help keep you and your staff knowledgeable and competitive - from startup and beyond.
                    </p>
                  </div>
                </div>
             </FadeIn>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Support;