import React from 'react';
import { personalInfo } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-gray-300/50">
      <div className="max-w-[650px] mx-auto px-4 text-center">
        <a href={`mailto:${personalInfo.email}`} className="text-sm text-gray-600 hover:underline">
          Always open to having an interesting conversation. Let's get in touch!
        </a>
      </div>
    </footer>
  );
}; 