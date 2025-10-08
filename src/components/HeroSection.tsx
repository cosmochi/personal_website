import React from 'react';
import { SocialLinks } from './SocialLinks';
import { personalInfo, socialLinks } from '../data/portfolio';

export const HeroSection: React.FC = () => {
  return (
    <section className="pt-24 pb-12 px-4 bg-white">
      <div className="max-w-[650px] mx-auto">
        <h1 className="mb-4">{personalInfo.name}</h1>
        <p className="text-gray-700 mb-6">{personalInfo.bio}</p>
        <SocialLinks links={socialLinks} className="mb-0" />
      </div>
    </section>
  );
};
