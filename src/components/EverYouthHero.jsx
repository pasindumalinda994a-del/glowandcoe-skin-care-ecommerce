import React, { useEffect, useState } from 'react';
import everyouth from '../assets/everyouth.webp';
import SplitText from './SplitText';

const EverYouthHero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 200);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const getContentTransform = () => {
    if (scrollY < 300) return `translateY(${-scrollY * 0.2}px)`;
    return 'translateY(-60px)';
  };

  // Single hero, no navigation

  return (
    <section className="relative w-screen h-[60vh] md:h-[70vh] overflow-hidden bg-transparent" style={{ zIndex: 0 }}>
      <div 
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ 
          backgroundImage: `url(${everyouth})`,
          transform: `translateY(${scrollY * 0.5}px)`,
          backgroundColor: 'transparent',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        }}
      />
      
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")`
        }}
      />
      
      <div className="relative z-10 h-full flex items-center" style={{ backgroundColor: 'transparent' }}>
        <div className="max-w-8xl mx-auto w-full px-6 lg:px-16"
          style={{
            transition: 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
            transform: getContentTransform(),
            opacity: isLoaded ? 1 : 0,
            backgroundColor: 'transparent'
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 pt-24 md:pt-32">
              <div className="space-y-6">
                <SplitText
                  key="everyouth-title"
                  text="Anti Age"
                  tag="h1"
                  className="font-heading block text-7xl lg:text-9xl text-pearl-white leading-tight drop-shadow-[0_8px_30px_rgba(0,0,0,0.55)]"
                  delay={60}
                  duration={0.7}
                  splitType="chars"
                />
                <SplitText
                  key="everyouth-sub"
                  text="Target fine lines and boost youthfulness"
                  tag="h2"
                  className="font-subheading block text-3xl lg:text-4xl italic text-golden-serum opacity-90 drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]"
                  delay={40}
                  duration={0.6}
                  splitType="chars"
                />
              </div>
            </div>
            <div className="hidden lg:block"></div>
          </div>
        </div>
      </div>

      {/* Single image hero - no arrows or dots */}
    </section>
  );
};

export default EverYouthHero;


