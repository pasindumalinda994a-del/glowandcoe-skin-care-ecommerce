import React from 'react';
import gallery1 from '../assets/gallery1.webp';
import gallery2 from '../assets/gallery2.webp';
import gallery3 from '../assets/gallery3.webp';
import gallery4 from '../assets/gallery4.webp';
import gallery5 from '../assets/bestproH2.webp';
import gallery6 from '../assets/gallery6.webp';
import gallery7 from '../assets/bestproH1.webp';
import SplitText from './SplitText';

const Gallery = () => {
  // Placeholder images - you can replace these with your imported images
  const placeholderImage1 = gallery1;
  const placeholderImage2 = gallery2;
  const placeholderImage3 = gallery3;
  const placeholderImage4 = gallery4;
  const placeholderImage5 = gallery5;
  const placeholderImage6 = gallery6;
  const placeholderImage7 = gallery7;
  
  const galleryItems = [
    {
      id: 1,
      type: 'product',
      image: placeholderImage5,
      alt: 'Skincare routine setup'
    },
    {
      id: 2,
      type: 'lifestyle',
      image: placeholderImage2,
      alt: 'Woman with natural skincare'
    },
    {
      id: 3,
      type: 'product',
      image: placeholderImage4,
      alt: 'Natural botanicals'
    },
    {
      id: 4,
      type: 'lifestyle',
      image: placeholderImage6,
      alt: 'Skincare products flat lay'
    },
    {
      id: 5,
      type: 'product',
      image: placeholderImage1,
      alt: 'Natural ingredients'
    },
    {
      id: 6,
      type: 'lifestyle',
      image: placeholderImage7,
      alt: 'Self-care routine'
    },
    // Duplicate items for seamless loop
    {
      id: 7,
      type: 'product',
      image: placeholderImage3,
      alt: 'Skincare routine setup'
    },
    {
      id: 8,
      type: 'lifestyle',
      image: placeholderImage6,
      alt: 'Woman with natural skincare'
    }
  ];

  return (
    <section className="w-full py-12 sm:py-16 bg-pearl-white overflow-hidden">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12 px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
          <SplitText
            text="Follow On"
            tag="h2"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-gray-800"
            delay={60}
            duration={0.7}
            splitType="chars"
          />
          
          {/* Product Images - Modern Image Containers */}
          <div className="flex justify-center items-center">
            <div className="relative flex items-center gap-1 sm:gap-2">
              {/* Second Product Container */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white -rotate-12 relative z-10">
                <img 
                  src={placeholderImage1}
                  alt="Skincare Product 2" 
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
              
              {/* Third Product Container */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white rotate-12 -ml-2 sm:-ml-3 md:-ml-4">
                <img 
                  src={placeholderImage2}
                  alt="Skincare Product 3" 
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
            </div>
          </div>
          
          <SplitText
            text="Instagram"
            tag="h2"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif italic text-gray-800"
            delay={40}
            duration={0.6}
            splitType="chars"
          />
        </div>
      </div>

      {/* Marquee Gallery */}
      <div className="relative">
        <div className="flex animate-marquee hover:animate-none">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 mx-2 sm:mx-3 md:mx-4 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer bg-white group"
            >
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-white rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS Animation Styles */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Gallery;