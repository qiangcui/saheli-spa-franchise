import React from 'react';
import { Button, Section, Heading, FadeIn } from '../components/UI';
import { Link } from 'react-router-dom';

const Investment: React.FC = () => {
  return (
    <div className="pt-[18px] md:pt-8">
      <Section gray>
        <Heading center title="Financial Investment" subtitle="Overview" />
        <div className="max-w-4xl mx-auto text-center mb-12">
          <p className="text-white text-lg leading-relaxed">
            We believe in complete transparency. Below is the estimated range of the initial investment required to open a Saheli Spa franchise.
          </p>
        </div>

        <FadeIn>
          <div className="max-w-3xl mx-auto bg-luxury-black shadow-xl rounded-sm overflow-hidden border border-white/5">
            <div className="bg-gold-500 p-6 md:p-8 text-center border-b border-gold-600">
              <h3 className="font-heading text-2xl md:text-3xl font-bold uppercase tracking-widest text-luxury-black">Start-Up Costs</h3>
              <p className="text-luxury-black/80 text-base font-bold mt-2 uppercase tracking-wide opacity-75">Estimated Initial Investment</p>
            </div>
            
            <div className="divide-y divide-white/10 text-base md:text-lg">
              {[
                ["Initial Franchise Fee", "$40,000"],
                ["Travel & Living Expenses (Training)", "$2,800 - $3,750"],
                ["Real Estate Rent Deposits & Pre-Paid", "$15,000 - $37,500"],
                ["Furniture, Fixtures, and Décor", "$20,000 - $30,000"],
                ["Construction of Leasehold Improvements", "$75,000 - $125,000"],
                ["Initial Inventory", "$10,000 - $14,000"],
                ["Business Licenses and Permits", "$750 - $1,250"],
                ["Grand Opening Advertising", "$3,000 - $4,500"],
                ["Insurance (3 months)", "$1,000 - $1,500"],
                ["Equipment, TV, Cameras, Supplies", "$13,000 - $22,000"],
                ["Signage", "$4,000 - $8,000"],
                ["Accountant and Attorney Fees", "$450 - $2,500"],
                ["Additional Funds (3 months)", "$20,000 - $35,000"],
              ].map(([item, cost], i) => (
                <div key={i} className="p-4 md:p-5 flex justify-between items-center hover:bg-white/5 text-white">
                  <span className="font-medium">{item}</span>
                  <span className="font-bold text-gold-500 text-right">{cost}</span>
                </div>
              ))}
              <div className="p-6 bg-white/5 flex flex-col md:flex-row justify-between items-center border-t-2 border-gold-500/30 gap-2">
                <span className="font-serif font-bold text-xl text-white">Total Estimated Investment</span>
                <span className="font-serif font-bold text-2xl text-gold-500">$205,000 - $325,000</span>
              </div>
            </div>
            <div className="bg-black/50 p-4 text-center border-t border-white/10">
               <p className="text-sm text-white uppercase tracking-wider">Figures based on the 2024 Franchise Disclosure Document (FDD)</p>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* NEW PROMINENT BANNER SECTION */}
      <section className="relative py-24 bg-black overflow-hidden border-y-4 border-gold-600">
         {/* Decorative background elements */}
         <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute right-0 top-0 w-64 h-64 bg-gold-500 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute left-0 bottom-0 w-64 h-64 bg-gold-500 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
         </div>
         
         <div className="container mx-auto px-6 relative z-10 text-center">
            <FadeIn>
               <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 tracking-tight mb-8 drop-shadow-sm leading-tight">
                 Your Success <br className="md:hidden" /> Is Our Success!
               </h2>
               <div className="w-32 h-2 bg-gold-500 mx-auto rounded-full mb-8"></div>
               <p className="text-white text-xl md:text-2xl font-serif italic tracking-wide max-w-3xl mx-auto">
                 "We are dedicated to supporting your growth every step of the way, providing the tools and guidance you need to thrive."
               </p>
            </FadeIn>
         </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <FadeIn>
            <Heading title="Financing Options" subtitle="Funding Your Dream" />
            <p className="text-white text-lg mb-6 leading-relaxed">
              Franchisees can finance their dreams in a number of ways. Saheli Spa is approved for SBA financing, and we can guide you to third-party lenders.
            </p>
            <ul className="list-disc pl-5 space-y-3 text-white text-lg mb-8 font-medium">
              <li>SBA 7A Loan</li>
              <li>ROBS (401K Rollover)</li>
              <li>Home equity line of credit (HELOC)</li>
            </ul>
            <Link to="/contact">
              <Button variant="outline">Contact Finance Team</Button>
            </Link>
          </FadeIn>
          <FadeIn delay={0.2}>
             <div className="bg-luxury-gray text-white p-12 text-center h-full flex flex-col justify-center border border-white/5">
               <h3 className="font-serif text-3xl mb-8 text-gold-400">Qualifications</h3>
               <div className="space-y-6 text-left max-w-xs mx-auto">
                 <div>
                    <span className="block text-base uppercase text-white tracking-widest mb-1">Liquid Assets</span>
                    <span className="text-2xl font-bold">$65,000+</span>
                 </div>
                 <div>
                    <span className="block text-base uppercase text-white tracking-widest mb-1">Credit Score</span>
                    <span className="text-2xl font-bold">700+</span>
                 </div>
                 <div className="pt-4 border-t border-white/10">
                    <p className="text-base text-white">
                      • No bankruptcy in last 10 years<br/>
                      • No criminal convictions
                    </p>
                 </div>
               </div>
             </div>
          </FadeIn>
        </div>
      </Section>
    </div>
  );
};

export default Investment;