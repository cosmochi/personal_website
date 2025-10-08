import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { essays } from '../data/portfolio';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

export const EssayDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const essay = essays.find(e => e.slug === slug);

  if (!essay) {
    return (
      <div className="min-h-screen text-gray-900">
        <Navigation />
        <div className="max-w-[650px] mx-auto px-4 py-16">
          <button
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-gray-900 mb-8 font-bold text-xl"
          >
            ←
          </button>
          <h1 className="text-2xl font-bold mb-4">Essay not found</h1>
          <p>The essay you're looking for doesn't exist.</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-gray-900">
      <Navigation />
      <article className="max-w-[650px] mx-auto px-4 py-16">
        <button
          onClick={() => navigate('/')}
          className="text-gray-600 hover:text-gray-900 mb-8 font-bold text-xl"
        >
          ←
        </button>

        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-2">{essay.title}</h1>
          <time className="text-gray-600">{essay.date}</time>
        </header>

        <div className="prose prose-gray max-w-none">
          {essay.content ? (
            <div className="whitespace-pre-wrap">{essay.content}</div>
          ) : (
            <p className="text-gray-500 italic">Essay content coming soon...</p>
          )}
        </div>
      </article>
      <Footer />
    </div>
  );
};
