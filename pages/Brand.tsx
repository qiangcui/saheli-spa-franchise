import React from 'react';
import { Section, Heading, FadeIn } from '../components/UI';

const Brand: React.FC = () => {
  return (
    <div className="pt-20">
      <Section gray>
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Heading center title="Our Story" subtitle="Origins" />
            <p className="text-2xl text-white leading-relaxed font-light mb-12">
              Born from a desire to elevate the simple act of threading into a ritual of self-care.
            </p>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
           <FadeIn>
             <div className="prose prose-xl text-white">
               <p>
                 Established by Gita Bhandari, an eyebrow artist with a passion for art and entrepreneurship, Saheli Spa has grown from a single salon to a regional leader, fueled by a loyal customer base.
               </p>
               <p>
                 A thriving spa and beauty business with five locations in Denver, Colorado, Saheli Spa is recognized for its clean, welcoming atmosphere and organized operations.
               </p>
               <p>
                 Saheli Spa provides threading, waxing, facials, henna for hair, eyelash extensions, eyelash refills, and eyelash tinting, catering to diverse beauty needs.
               </p>
               <p>
                 Committed to delivering high-quality services, exceptional customer value, outstanding customer service, building lasting relationships, investing in employee training and retention, and maintaining convenient, easily accessible locations.
               </p>
             </div>
           </FadeIn>
           <FadeIn delay={0.2}>
             <img src="https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?q=80&w=2070&auto=format&fit=crop" alt="Eyebrow Threading Service" className="rounded-sm shadow-xl w-full grayscale-[20%]" />
           </FadeIn>
        </div>
      </Section>

      <Section dark>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <Heading light title="Solving Industry Problems" subtitle="The Saheli Difference" />
            <p className="text-white text-lg leading-relaxed mb-6">
              Saheli Spa addresses gaps in the spa and beauty industry by focusing on consistency, quality, and customer satisfaction. Unlike many competitors, we have built a reputation for delivering reliable, high-standard services through well-trained and retained employees.
            </p>
            <p className="text-white text-lg leading-relaxed">
              Our emphasis on personalized customer care and relationship building creates a welcoming and trustworthy environment for clients. Furthermore, Saheli Spa’s commitment to maintaining organized operations and clean, accessible facilities ensures a seamless and enjoyable experience for every visitor.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
             <div className="bg-luxury-gray p-8 border border-white/5">
                <h3 className="font-serif text-2xl text-gold-400 mb-6">Our Commitments</h3>
                <ul className="space-y-4">
                  {["Consistency in Service", "Employee Retention & Training", "Trustworthy Environment", "Clean, Accessible Facilities"].map((item, i) => (
                    <li key={i} className="flex items-center text-white text-lg">
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-4"></span>
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
          </FadeIn>
        </div>
      </Section>

      <Section>
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Heading center title="The Saheli Signature" subtitle="What Makes Us Special" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1933&auto=format&fit=crop" alt="Salon Interior" className="w-full h-80 object-cover grayscale-[30%]" />
          <img src="https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1888&auto=format&fit=crop" alt="Eye Makeup Detail" className="w-full h-80 object-cover grayscale-[30%]" />
          <img src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2070&auto=format&fit=crop" alt="Beauty Tools" className="w-full h-80 object-cover grayscale-[30%]" />
          <div className="bg-gold-600/10 p-12 flex items-center justify-center text-center border border-gold-500/20">
             <div>
               <h4 className="font-serif text-3xl mb-4 text-gold-500">Experience It</h4>
               <p className="text-white text-lg">Every detail, from the scent of lemongrass to the thread count of our linens, is curated for luxury.</p>
             </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Brand;