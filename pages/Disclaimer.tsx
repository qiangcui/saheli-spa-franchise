import React from 'react';
import { Section, Heading, FadeIn } from '../components/UI';

const Disclaimer: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <div className="max-w-4xl mx-auto">
          <Heading center title="Disclaimer" subtitle="Legal Notice" />
          
          <FadeIn>
            <div className="space-y-8 text-white text-lg leading-relaxed">
              <div className="p-6 border border-gold-500/30 bg-white/5 rounded-sm">
                <p className="font-bold text-xl mb-4 text-gold-500">FRANCHISE OFFER DISCLAIMER</p>
                <p>
                  The information on this website is not intended as an offer to sell, or the solicitation of an offer to buy, a franchise. It is for information purposes only. An offer is made only by Franchise Disclosure Document (FDD).
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">State Registrations</h3>
                <p>
                  Currently, the following states regulate the offer and sale of franchises: California, Hawaii, Illinois, Indiana, Maryland, Michigan, Minnesota, New York, North Dakota, Oregon, Rhode Island, South Dakota, Virginia, Washington, and Wisconsin. If you are a resident of one of these states, we will not offer you a franchise unless and until we have complied with applicable pre-sale registration and disclosure requirements in your jurisdiction.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">Financial Performance Representations</h3>
                <p>
                  Any financial performance representations contained on this website are for historical information only. They are not a guarantee of future performance. Actual results vary from franchise to franchise. We cannot estimate the results of any particular franchise. You must accept the risk of not doing as well as the historical data provided. Please refer to Item 19 of our Franchise Disclosure Document (FDD) for further details.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">Third-Party Links</h3>
                <p>
                  This website may contain links to other websites. We are not responsible for the content, accuracy, or opinions expressed in such websites, and such websites are not investigated, monitored, or checked for accuracy or completeness by us.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </div>
  );
};

export default Disclaimer;