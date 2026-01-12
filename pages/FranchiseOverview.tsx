import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Section, Heading, FadeIn } from '../components/UI';
import { 
  ArrowRight, PieChart, Users, Trophy, UserCheck, BookOpen, DollarSign, TrendingUp, BarChart3,
  MessageCircle, Briefcase, GraduationCap, Phone, MonitorPlay, FileText, PenLine
} from 'lucide-react';

const FranchiseOverview: React.FC = () => {
  return (
    <div className="pt-20">
      <Section className="bg-luxury-black">
        <div className="max-w-6xl mx-auto mb-24">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Heading center title="The Opportunity" subtitle="Franchise Overview" />
              <p className="text-xl text-white leading-relaxed">
                Be part of a thriving industry. The Beauty & Personal Care market in North America is showing robust growth, prioritizing grooming, self-care, and wellness.
              </p>
            </div>

            {/* Industry Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
               <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-gray-800 -z-10 hidden md:block"></div>

               {/* Stat Card 1 */}
               <div className="bg-luxury-gray p-8 rounded-sm shadow-xl border-b-4 border-gold-500 text-center group hover:-translate-y-2 transition-transform duration-300 border border-white/5">
                  <div className="w-16 h-16 bg-luxury-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500 transition-colors duration-300 border border-gold-500/20">
                    <DollarSign className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-5xl font-serif text-white mb-2 font-medium">$122.9B</h3>
                  <p className="text-gold-500 font-bold uppercase tracking-widest text-base mb-3">Market Revenue</p>
                  <p className="text-white text-base leading-relaxed">
                    Projected revenue in North America for 2025.
                  </p>
               </div>

               {/* Stat Card 2 */}
               <div className="bg-luxury-gray p-8 rounded-sm shadow-xl border-b-4 border-gold-500 text-center group hover:-translate-y-2 transition-transform duration-300 border border-white/5">
                  <div className="w-16 h-16 bg-luxury-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500 transition-colors duration-300 border border-gold-500/20">
                    <TrendingUp className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-5xl font-serif text-white mb-2 font-medium">2.70%</h3>
                  <p className="text-gold-500 font-bold uppercase tracking-widest text-base mb-3">Annual Growth</p>
                  <p className="text-white text-base leading-relaxed">
                    Expected CAGR (2025-2029).
                  </p>
               </div>

               {/* Stat Card 3 */}
               <div className="bg-luxury-gray p-8 rounded-sm shadow-xl border-b-4 border-gold-500 text-center group hover:-translate-y-2 transition-transform duration-300 border border-white/5">
                  <div className="w-16 h-16 bg-luxury-black rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500 transition-colors duration-300 border border-gold-500/20">
                    <BarChart3 className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-5xl font-serif text-white mb-2 font-medium">$239.30</h3>
                  <p className="text-gold-500 font-bold uppercase tracking-widest text-base mb-3">Per Capita</p>
                  <p className="text-white text-base leading-relaxed">
                    Estimated revenue per person in 2025.
                  </p>
               </div>
            </div>
            <div className="text-center mt-8">
                <p className="text-sm text-white italic font-medium">Source: Statista</p>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 max-w-6xl mx-auto">
           <FadeIn>
              <h3 className="font-heading text-2xl font-bold mb-4 text-white">Customer Base</h3>
              <p className="text-white text-lg leading-relaxed mb-4">
                The customer base for the beauty and personal care industry is diverse, encompassing individuals of all ages, genders, and demographics. Key segments include:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-white text-lg">
                <li>Young adults seeking trendy and aesthetic services.</li>
                <li>Working professionals looking for convenience and reliability.</li>
                <li>Older consumers focusing on skincare and anti-aging solutions.</li>
                <li>Clients willing to invest in high-quality, personalized luxury experiences.</li>
              </ul>
           </FadeIn>
           <FadeIn delay={0.2}>
              <h3 className="font-heading text-2xl font-bold mb-4 text-white">Why Us?</h3>
              <ul className="space-y-3">
                 {[
                   "Access to lucrative markets",
                   "Assistance with site selection",
                   "Direct access to the founders",
                   "Proven business model",
                   "Marketing support",
                   "Access to a billion-dollar market"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center text-white font-medium text-lg">
                     <CheckIcon className="w-5 h-5 text-gold-500 mr-3" />
                     {item}
                   </li>
                 ))}
              </ul>
           </FadeIn>
        </div>
      </Section>

      <Section gray>
        <Heading center title="Operations Model" subtitle="Simple & Efficient" />
        <p className="text-center text-white text-lg max-w-4xl mx-auto mb-12">
           It is our mission to keep your business operations as simple as possible. The simplicity of our established business operations helps you concentrate on running the business while spending time with your team members and making valuable connections with your consumers.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <FadeIn>
            <div className="bg-luxury-black p-8 border-t-4 border-gold-500 shadow-xl h-full border border-white/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gold-500/20 p-3 rounded-full"><Users className="text-gold-500" /></div>
                <h3 className="font-serif text-2xl text-white">Manager</h3>
              </div>
              <ul className="space-y-3 text-white text-lg">
                <li>• Monitor and order inventory</li>
                <li>• Train and mentor employees</li>
                <li>• Manage employee scheduling</li>
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="bg-luxury-black p-8 border-t-4 border-white shadow-xl h-full border border-white/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-white/20 p-3 rounded-full"><UserCheck className="text-white" /></div>
                <h3 className="font-serif text-2xl text-white">Esthetician</h3>
              </div>
              <ul className="space-y-3 text-white text-lg">
                <li>• Perform spa treatments</li>
                <li>• Process customer payments</li>
                <li>• Deliver high-quality service</li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>
      
      {/* QUALIFICATIONS SECTION */}
      <Section>
        <Heading center title="What Are The Qualifications?" subtitle="Ideal Candidate" />
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-xl text-white leading-relaxed">
            Below are some of the strengths we look for in a potential franchisee. We seek partners who share our vision and values.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
           {[
             { icon: <MessageCircle className="w-8 h-8" />, label: "Strong Communications" },
             { icon: <Users className="w-8 h-8" />, label: "Team Builder" },
             { icon: <Briefcase className="w-8 h-8" />, label: "Business Experience" },
             { icon: <GraduationCap className="w-8 h-8" />, label: "Open To Learning" },
             { icon: <TrendingUp className="w-8 h-8" />, label: "Growth Minded" }
           ].map((item, i) => (
             <FadeIn key={i} delay={i * 0.1}>
               <div className="bg-luxury-gray p-6 rounded-sm shadow-lg border border-white/5 hover:border-gold-500 transition-colors text-center h-full flex flex-col items-center justify-center group min-h-[200px]">
                 <div className="w-16 h-16 bg-luxury-black rounded-full flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-colors duration-300 border border-gold-500/20">
                    <div className="text-gold-500 group-hover:text-white transition-colors duration-300">{item.icon}</div>
                 </div>
                 <h4 className="font-heading font-bold text-white uppercase tracking-wide text-base leading-relaxed">{item.label}</h4>
               </div>
             </FadeIn>
           ))}
        </div>
      </Section>

      <Section gray>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
             <Heading title="Comprehensive Training" subtitle="Success From Day One" />
             <p className="text-white text-lg mb-8 leading-relaxed">
               As part of your investment, you will gain access to our comprehensive training program and operations manual. It’ll prepare you and your staff to handle all aspects of the business, including proper staffing, and customer service etiquette. We’ll share our knowledge with you and provide complete training on all things to help you launch successfully!
             </p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {[
                 "Introduction to Saheli Spa", "Understanding Services", "Permits & Coding",
                 "Billing & Collections", "Regulatory Compliance", "Bookkeeping",
                 "Do’s and Don’ts", "Marketing & Advertising"
               ].map((module, i) => (
                 <div key={i} className="flex items-center text-white text-base">
                   <BookOpen className="w-4 h-4 text-gold-500 mr-3" />
                   {module}
                 </div>
               ))}
             </div>
          </FadeIn>
          <FadeIn delay={0.3}>
             <img src="https://picsum.photos/seed/training_class/800/1000" alt="Training Class" className="rounded-sm shadow-2xl opacity-80 grayscale-[30%]" />
          </FadeIn>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <FadeIn>
              <div className="flex flex-col h-full justify-center">
                <Heading title="Marketing" subtitle="Brand Growth" />
                <p className="text-white text-lg leading-relaxed mb-6">
                  We use unique marketing strategies to keep our regular customers returning and to entice new ones to join us.
                </p>
                <div className="w-16 h-1 bg-gold-500"></div>
              </div>
           </FadeIn>
           <FadeIn delay={0.2}>
              <div className="flex flex-col h-full justify-center">
                <Heading title="Ongoing Support" subtitle="We Are With You" />
                <p className="text-white text-lg leading-relaxed mb-6">
                  In addition to our training program, you will have ongoing support and resources to help keep you and your staff knowledgeable and competitive - from startup and beyond.
                </p>
                <div className="w-16 h-1 bg-white"></div>
              </div>
           </FadeIn>
        </div>
        <div className="text-center mt-12">
            <Link to="/franchise/support">
               <Button variant="outline">Learn More About Support</Button>
            </Link>
        </div>
      </Section>

      {/* NEXT STEPS SECTION */}
      <Section className="bg-black text-white overflow-hidden relative border-t border-gold-500/20">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         
         <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
               <Heading light title="Next Steps" subtitle="Join The Family" />
               <div className="prose prose-lg text-white mb-8">
                 <p className="mb-4">
                   Thank you for choosing to franchise with Saheli Spa! We are thrilled to partner with passionate entrepreneurs like you to bring our high-quality beauty and personal care services to more communities.
                 </p>
                 <p className="mb-4">
                   As a part of our family, you can look forward to leveraging our proven business model, exceptional training, and unwavering commitment to client satisfaction to build a thriving and rewarding business.
                 </p>
                 <p>
                   If you have already spoken with one of our consultants, your next step is to schedule your webinar presentation and receive our franchise disclosure document.
                 </p>
               </div>
               
               <div className="bg-luxury-gray p-8 border-l-4 border-gold-500 mt-8">
                  <h4 className="font-serif text-2xl text-white mb-4">Ready to move forward?</h4>
                  <p className="text-white mb-6">
                    If you haven’t spoken with a consultant already, what are you waiting for? Give us a call today.
                  </p>
                  <a href="tel:305-592-9229" className="flex items-center text-gold-500 font-bold text-2xl md:text-3xl hover:text-white transition-colors font-serif">
                    <Phone className="w-6 h-6 md:w-8 md:h-8 mr-4" /> 305-592-9229
                  </a>
               </div>
            </FadeIn>

            <FadeIn delay={0.2}>
               {/* Vertical Timeline */}
               <div className="relative space-y-8 pl-8 md:pl-12 before:absolute before:left-[15px] md:before:left-[19px] before:top-4 before:bottom-4 before:w-[2px] before:bg-gray-800">
                  {[
                    { title: "Introductory Call", icon: Phone, desc: "Initial discussion about your goals." },
                    { title: "Attend Informational Webinar", icon: MonitorPlay, desc: "Learn about the business model in detail." },
                    { title: "FDD Review", icon: FileText, desc: "Schedule a time for review." },
                    { title: "Meeting with Owners", icon: Users, desc: "For an in-depth look at Saheli Spa." },
                    { title: "Franchise Agreement", icon: PenLine, desc: "Sign via Docusign." }
                  ].map((step, i) => (
                    <div key={i} className="relative flex items-center bg-luxury-gray p-6 rounded-sm border border-white/5 hover:border-gold-500/50 transition-colors group">
                       <div className="absolute -left-[45px] md:-left-[53px] w-8 h-8 md:w-10 md:h-10 rounded-full bg-gold-500 border-4 border-luxury-black flex items-center justify-center z-10 shadow-lg group-hover:scale-110 transition-transform">
                          <CheckIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                       </div>
                       
                       <div className="mr-6 bg-black p-3 rounded-full flex-shrink-0 group-hover:bg-gold-500/10 transition-colors">
                          <step.icon className="w-6 h-6 text-gold-500" />
                       </div>
                       <div>
                          <h4 className="font-heading font-bold text-lg text-white uppercase tracking-wide mb-1">{step.title}</h4>
                          <p className="text-white text-base">{step.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
               
               <div className="mt-12 text-center lg:text-left pl-8">
                  <Link to="/apply">
                    <Button variant="primary" className="shadow-lg hover:shadow-gold-500/20">Start Your Application</Button>
                  </Link>
               </div>
            </FadeIn>
         </div>
      </Section>
    </div>
  );
};

const CheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

export default FranchiseOverview;