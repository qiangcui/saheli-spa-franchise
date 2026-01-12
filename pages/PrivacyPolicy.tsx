import React from 'react';
import { Section, Heading, FadeIn } from '../components/UI';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <div className="max-w-4xl mx-auto">
          <Heading center title="Privacy Policy" subtitle="Last Updated: October 2024" />
          
          <FadeIn>
            <div className="space-y-8 text-white text-lg leading-relaxed">
              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">1. Introduction</h3>
                <p>
                  Saheli Spa Franchise ("we," "our," or "us") respects your privacy and is committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit our website and our practices for collecting, using, maintaining, protecting, and disclosing that information.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">2. Information We Collect</h3>
                <p className="mb-4">
                  We collect several types of information from and about users of our Website, including information:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>By which you may be personally identified, such as name, postal address, e-mail address, telephone number, or financial information ("personal information");</li>
                  <li>About your internet connection, the equipment you use to access our Website, and usage details.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">3. How We Use Your Information</h3>
                <p className="mb-4">
                  We use information that we collect about you or that you provide to us, including any personal information:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To present our Website and its contents to you.</li>
                  <li>To provide you with information, products, or services that you request from us, specifically regarding franchise opportunities.</li>
                  <li>To fulfill any other purpose for which you provide it.</li>
                  <li>To notify you about changes to our Website or any products or services we offer or provide though it.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">4. SMS and Communications</h3>
                <p>
                  By providing your phone number, you consent to receive text messages (SMS) from us regarding your franchise inquiry. Message and data rates may apply. You may opt-out of receiving text messages at any time by replying "STOP" to any message you receive from us.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">5. Data Security</h3>
                <p>
                  We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. All information you provide to us is stored on our secure servers behind firewalls.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif text-gold-500 mb-4">6. Contact Information</h3>
                <p>
                  To ask questions or comment about this privacy policy and our privacy practices, contact us at: <br/>
                  <a href="mailto:skincare108@yahoo.com" className="text-gold-500 hover:text-white transition-colors">skincare108@yahoo.com</a>
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </div>
  );
};

export default PrivacyPolicy;