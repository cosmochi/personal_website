import React from 'react';
import { Link } from 'react-router-dom';
import { essays } from '../data/portfolio';

export const EssaysSection: React.FC = () => {
  return (
    <section id="essays" className="py-12 sm:py-16 px-4 bg-white">
      <div className="max-w-[650px] mx-auto">
        <h2 className="mb-8">Essays</h2>

        <div className="space-y-8">
          {essays.map((essay, index) => (
            <article key={index} className="flex gap-12 border-b border-gray-300 pb-8 last:border-b-0">
              <div className="flex-shrink-0 w-56">
                <h3>
                  <Link to={`/essays/${essay.slug}`} className="text-gray-900 hover:underline">
                    {essay.title}
                  </Link>
                </h3>
                <div className="text-sm text-gray-600 mt-1">{essay.date}</div>
              </div>
              <div className="flex-1">
                {essay.description && (
                  <p className="text-gray-700">{essay.description}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
