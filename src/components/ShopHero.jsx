import React from 'react';
import { Link } from 'react-router-dom';
import Copy from './Copy';
import SplitText from './SplitText';

// Import collection images
import everyouth from '../assets/everyouth.webp';  
import hydra from '../assets/hydra.webp';  
import purite from '../assets/purite.webp';  
import nutri from '../assets/nutri.webp';

// Collection data
const collections = [
  {
    id: 1,
    name: 'Purité',
    image: purite,
    description: 'Combination to oily skin',
    href: '/collection/purite'
  },
  {
    id: 2,
    name: 'Hydra',
    image: hydra,
    description: 'Normal to dehydrated skin',
    href: '/collection/hydra'
  },
  {
    id: 3,
    name: 'Nutri',
    image: nutri,
    description: 'Dry skin',
    href: '/collection/nutri'
  },
  {
    id: 4,
    name: 'Ever Youth',
    image: everyouth,
    description: 'Anti-Age - mature skin',
    href: '/collection/ever-youth'
  }
];

const ShopHero = () => {
  return (
    <section className="relative w-full min-h-[56vh] md:h-[70vh] overflow-hidden bg-pearl-white pt-20 sm:pt-24 pb-8 sm:pb-12" style={{ zIndex: 0 }}>
      {/* Hero Title Section */}
      <div className="flex flex-col items-center justify-center h-full relative z-10">
        <SplitText
          key="shop-hero-title"
          text="Shop"
          tag="h1"
          className="text-4xl sm:text-6xl md:text-8xl font-heading tracking-tight text-center mb-1 sm:mb-4 text-obsidian drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
          delay={60}
          duration={0.7}
          ease="power3.out"
          splitType="chars"
        />
        <p className="text-base sm:text-lg md:text-xl text-obsidian/80 font-medium text-center">Discover our premium skincare collections</p>
        
        {/* Collections Grid Section */}
        <div className="w-full px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 mt-4 sm:mt-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-6">
            {collections.map((collection, index) => (
              <Copy key={collection.id} animateOnScroll={false} delay={0.7 + (index * 0.1)}>
                <Link
                  to={collection.href}
                    className="group relative bg-silk-silver/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl overflow-hidden border border-silk-silver/20 hover:border-silk-silver/40 transition-all duration-500 md:duration-700 md:hover:scale-105 hover:shadow-xl md:hover:shadow-2xl hover:shadow-rose-luxe/10"
                >
                  {/* Image Container */}
                    <div className="relative w-full aspect-square md:aspect-[3/2] overflow-hidden rounded-xl sm:rounded-2xl">
                    <img 
                      src={collection.image} 
                      alt={collection.name} 
                        className="w-full h-full object-cover transition-all duration-500 md:duration-700 ease-out md:group-hover:scale-110" 
                    />
                    {/* Collection name and description - always visible */}
                      <div className="absolute inset-0 flex items-end p-2 sm:p-3 md:p-4">
                      <div className="text-pearl-white">
                        <h3 className="text-sm sm:text-lg md:text-xl font-heading font-bold mb-0.5 tracking-tight">
                          {collection.name}
                        </h3>
                        <p className="text-[10px] sm:text-xs md:text-sm text-pearl-white/90 font-medium">
                          {collection.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </Copy>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopHero;


