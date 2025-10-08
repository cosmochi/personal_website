import React from 'react';
import { personalInfo } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-12 sm:py-16 px-4 bg-white">
      <div className="max-w-[650px] mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-gray-900">
          <a href={`mailto:${personalInfo.email}`} className="hover:underline">
            Get In Touch
          </a>
        </h2>
        <p className="text-gray-700 text-sm sm:text-base">
          I'm always open to discussing new opportunities, collaborations, or just having a chat about technology and innovation.
        </p>
      </div>
    </section>
  );
}; 