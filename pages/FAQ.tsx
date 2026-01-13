import React, { useState } from 'react';
import { Section, Heading, FadeIn } from '../components/UI';
import { FAQs } from '../constants';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-[18px] md:pt-8">
      <Section gray>
        <Heading center title="Frequently Asked Questions" subtitle="Common Queries" />
        <div className="max-w-3xl mx-auto mt-12">
          {FAQs.map((faq, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="mb-4 bg-luxury-black shadow-sm rounded-sm overflow-hidden border border-white/5">
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none bg-luxury-black hover:bg-luxury-charcoal transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className={`font-serif text-xl ${openIndex === index ? 'text-gold-500' : 'text-white'}`}>
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <Minus className="text-gold-500 flex-shrink-0" size={20} />
                  ) : (
                    <Plus className="text-white flex-shrink-0" size={20} />
                  )}
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-white text-lg leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default FAQ;