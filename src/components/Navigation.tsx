import React from 'react';
import { personalInfo } from '../data/portfolio';

const navigationItems = ['Essays', 'Experience', 'Projects', 'Education'];

export const Navigation: React.FC = () => {
  return (
    <nav className="fixed w-full z-50 bg-white">
      <div className="max-w-[650px] mx-auto px-4 py-3">
        <div className="flex justify-end gap-4 text-sm">
          {navigationItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-600 hover:text-gray-900"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};
