import React from 'react';
import { Section, Heading, FadeIn } from '../components/UI';

const TermsOfService: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <div className="max-w-4xl mx-auto">
          <Heading center title="Terms of Service" subtitle="Usage Agreement" />
          
          <FadeIn>
            <div className="space-y-8 text-white text-lg leading-relaxed">
              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">1. Acceptance of Terms</h3>
                <p>
                  By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this websites particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">2. Franchise Information</h3>
                <p>
                  The information provided on this website is for general informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy a franchise. An offer of a franchise can only be made through the delivery of a Franchise Disclosure Document (FDD).
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">3. Intellectual Property</h3>
                <p>
                  The Site and its original content, features, and functionality are owned by Saheli Spa and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">4. Limitation of Liability</h3>
                <p>
                  In no event shall Saheli Spa, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">5. Governing Law</h3>
                <p>
                  These Terms shall be governed and construed in accordance with the laws of Colorado, United States, without regard to its conflict of law provisions.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">6. Changes to Terms</h3>
                <p>
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </div>
  );
};

export default TermsOfService;