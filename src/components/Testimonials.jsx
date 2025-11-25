import React, { useState } from 'react';
import { BiLeftArrowAlt, BiRightArrowAlt } from 'react-icons/bi';
import Image1 from '../assets/gallery5.webp';
import Image2 from '../assets/gallery6.webp';

const testimonialsData = [
  {
    pre: 'It feels ',
    em: 'healthier, smoother & more radiant',
    post: " than ever. I love knowing I'm using something natural and effective!",
    name: 'Jennifer K.',
    role: 'Verified Buyer',
  },
  {
    pre: 'My skin feels ',
    em: 'calmer, clearer & balanced',
    post: ' every morning. The routine is simple and results are real.',
    name: 'Aisha M.',
    role: 'Skincare Enthusiast',
  },
  {
    pre: 'Makeup goes on after a ',
    em: 'light, clean & glowy',
    post: ' base—friends keep asking what changed!',
    name: 'Sofia R.',
    role: 'Makeup Artist',
  },
  {
    pre: 'Hydration stays ',
    em: 'fresh, bouncy & weightless',
    post: ' all day long—exactly what I needed.',
    name: 'Liam P.',
    role: 'Verified Buyer',
  },
  {
    pre: 'Redness looks ',
    em: 'softer, smoother & more even',
    post: '. The ingredients genuinely deliver.',
    name: 'Chloe N.',
    role: 'Derm Student',
  },
  {
    pre: 'I appreciate the ',
    em: 'transparent, thoughtful & effective',
    post: ' formulas—this line is now a staple for me.',
    name: 'Ethan T.',
    role: 'Verified Buyer',
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const current = testimonialsData[index];

  const prev = () => setIndex((i) => (i - 1 + testimonialsData.length) % testimonialsData.length);
  const next = () => setIndex((i) => (i + 1) % testimonialsData.length);

  return (
  <section className="testimonials w-full py-16 sm:py-20 px-4 bg-pearl-white text-center min-h-[400px] sm:min-h-[520px]">
    <div className="max-w-4xl mx-auto">
      {/* Product Images - Modern Image Containers */}
      <div className="flex justify-center items-center mb-6 sm:mb-8">
        <div className="relative flex items-center gap-1 sm:gap-2">
          {/* Second Product Container */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white -rotate-12 relative z-10">
            <img 
              src={Image1} 
              alt="Skincare Product 2" 
              className="w-full h-full object-cover rounded-md"
            />
          </div>
          
          {/* Third Product Container */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white rotate-12 -ml-2 sm:-ml-3 md:-ml-4">
            <img 
              src={Image2} 
              alt="Skincare Product 3" 
              className="w-full h-full object-cover rounded-md"
            />
          </div>
        </div>
      </div>

      {/* Main Testimonial */}
      <div className="relative max-w-6xl mx-auto mb-8 sm:mb-12">
        {/* Left Arrow */}
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={prev}
          className="absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-platinum-grey/30 backdrop-blur-md text-pearl-white hover:platinum-grey/50 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
        >
          <BiLeftArrowAlt className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={next}
          className="absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-platinum-grey/30 backdrop-blur-md text-pearl-white hover:platinum-grey/50 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
        >
          <BiRightArrowAlt className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" />
        </button>

        <blockquote className="font-heading text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-light text-gray-800 leading-relaxed mb-6 sm:mb-8 md:mb-10 lg:mb-12 px-8 sm:px-4 md:px-6">
          {current.pre}
          <em className="font-subheading font-medium italic">{current.em}</em>
          {current.post}
        </blockquote>
        
        {/* Star Rating */}
        <div className="flex justify-center mb-3 sm:mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
            </svg>
          ))}
        </div>

        {/* Customer Info */}
        <div>
          <p className="font-heading text-base sm:text-lg font-semibold text-gray-800 mb-1">{current.name}</p>
          <p className="text-xs sm:text-sm text-gray-500">{current.role}</p>
        </div>
      </div>
    </div>
  </section>
  );
}

export default Testimonials;