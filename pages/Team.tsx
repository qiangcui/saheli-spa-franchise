import React from 'react';
import { Section, Heading, FadeIn } from '../components/UI';
import { TEAM } from '../constants';

const Team: React.FC = () => {
  return (
    <div className="pt-20">
      <Section>
        <div className="text-center mb-16">
          <Heading center title="Meet the Leadership" subtitle="Visionaries" />
          <p className="max-w-2xl mx-auto text-white text-lg">
            Guided by decades of experience in beauty, luxury retail, and franchising.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member, index) => (
            <FadeIn key={index} delay={index * 0.2}>
              <div className="group text-center">
                <div className="relative overflow-hidden mb-6 mx-auto w-full aspect-[3/4] max-w-sm">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[40%] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <h3 className="font-serif text-2xl mb-1 text-white">{member.name}</h3>
                <p className="text-gold-500 text-base font-bold uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-white text-base leading-relaxed max-w-xs mx-auto">
                  {member.bio}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Team;