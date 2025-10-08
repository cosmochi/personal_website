import React from 'react';
import { projects } from '../data/portfolio';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-12 sm:py-16 px-4 bg-white">
      <div className="max-w-[650px] mx-auto">
        <h2 className="mb-8">Projects</h2>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <article key={index} className="flex gap-12 border-b border-gray-300 pb-8 last:border-b-0">
              <div className="flex-shrink-0 w-56">
                <h3>
                  <a href={project.link} className="text-gray-900 hover:underline">
                    {project.title}
                  </a>
                </h3>
              </div>
              <div className="flex-1">
                <p className="text-gray-700 mb-2">{project.description}</p>
                <div className="text-sm text-gray-600">
                  {project.tech.join(' · ')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}; 