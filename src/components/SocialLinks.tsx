import React from 'react';
import { SocialLink } from '../types';

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ links, className = '' }) => {
  return (
    <div className={`flex space-x-4 ${className}`}>
      {links.map((link, index) => {
        const IconComponent = link.icon;
        return (
          <a
            key={index}
            href={link.href}
            className="text-gray-600 hover:text-black"
            aria-label={link.label}
          >
            <IconComponent size={18} />
          </a>
        );
      })}
    </div>
  );
}; 