import React from 'react';
import {
  Navigation,
  HeroSection,
  EssaysSection,
  ExperienceSection,
  ProjectsSection,
  EducationSection,
  ContactSection,
  Footer,
  ParallaxBackground
} from './index';

export const Portfolio: React.FC = () => {
  return (
    <ParallaxBackground>
      <div className="min-h-screen text-gray-900">
        <Navigation />
        <HeroSection />
        <EssaysSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <Footer />
      </div>
    </ParallaxBackground>
  );
}; 