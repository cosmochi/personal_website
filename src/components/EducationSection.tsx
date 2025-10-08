import React from 'react';
import { education } from '../data/portfolio';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-12 sm:py-16 px-4 bg-white">
      <div className="max-w-[650px] mx-auto">
        <h2 className="mb-8">Education</h2>

        <article className="flex gap-12 border-b border-gray-300 pb-8">
          <div className="flex-shrink-0 w-56">
            <h3>{education.school}</h3>
          </div>
          <div className="flex-1">
            <div className="text-gray-700">{education.degree}</div>
          </div>
        </article>
      </div>
    </section>
  );
};
