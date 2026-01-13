import React from 'react';
import { Section, Heading, FadeIn } from '../components/UI';
import { TEAM } from '../constants';
import gitaImg from '../resources/gita.jpeg';

const Team: React.FC = () => {
  const member = TEAM[0];

  return (
    <div className="pt-[18px] md:pt-8">
      <Section>
        <div className="text-center mb-16">
          <Heading center title="Leadership" subtitle="Visionary" />
          <p className="max-w-2xl mx-auto text-white text-lg">
            Guiding Saheli Spa with passion and artistic vision.
          </p>
        </div>

        <div className="flex justify-center">
          <FadeIn>
            <div className="group text-center max-w-md">
              <div className="relative overflow-hidden mb-6 mx-auto w-full aspect-[3/4] max-w-sm">
                <img
                  src={gitaImg}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gold-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <h3 className="font-serif text-3xl mb-1 text-white">{member.name}</h3>
              <p className="text-gold-500 text-lg font-bold uppercase tracking-widest mb-6">{member.role}</p>
              <p className="text-white text-lg leading-relaxed px-4">
                {member.bio}
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>
    </div>
  );
};

export default Team;