import React, { useEffect, useState } from 'react';

export const ParallaxBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax effect: backgrounds move at 50% of scroll speed
  const parallaxOffset = scrollY * 0.5;

  return (
    <div className="relative min-h-screen">
      {/* Main content */}
      <div className="relative">
        {children}
      </div>
    </div>
  );
};
