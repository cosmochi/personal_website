import React from 'react';
import { experiences } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-12 sm:py-16 px-4 bg-white">
      <div className="max-w-[650px] mx-auto">
        <h2 className="mb-8">Experience</h2>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <article key={index} className="flex gap-12 border-b border-gray-300 pb-8 last:border-b-0">
              <div className="flex-shrink-0 w-56">
                <h3 className="mb-1">{experience.company}</h3>
                <div className="text-sm text-gray-600">{experience.duration}</div>
              </div>
              <div className="flex-1">
                <div className="text-gray-700 mb-2">{experience.position}</div>
                {experience.description.length > 0 && (
                  <ul className="space-y-1 text-gray-700">
                    {experience.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}; 