import React from 'react';
import { FiAward } from 'react-icons/fi';
import heroImage from '../assets/aboutImage.webp';
import best from '../assets/best.webp';
import best1 from '../assets/best1.webp';
import best3 from '../assets/gallery1.webp';
import about from '../assets/about.webp';
import rose from '../assets/rose.webp';
import product1 from '../assets/product1.webp';
import SplitText from './SplitText';

const About = () => (
  <section className="w-full py-16 sm:py-20 px-4 bg-pearl-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start mb-12 sm:mb-16 gap-6 sm:gap-8">
        <div className="flex-1">
          <SplitText
            text="Why Your Skin"
            tag="h1"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading leading-tight text-gray-900 mb-1 sm:mb-2"
            delay={60}
            duration={0.7}
            splitType="chars"
          />
          <SplitText
            text="Deserves the Absolute Rose."
            tag="h2"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-subheading italic text-gray-600 leading-tight"
            delay={40}
            duration={0.6}
            splitType="chars"
          />
        </div>
        
        {/* Reviews Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 lg:ml-8">
          {/* Star Rating */}
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          
          {/* Rating Text */}
          <div className="text-left sm:text-right">
            <div className="text-base sm:text-lg font-semibold text-gray-900">4.7 (1,109 reviews)</div>
          </div>
          
          {/* Customer Photos - Modern Image Containers */}
          <div className="flex gap-1 sm:gap-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white rotate-3">
              <img 
                src={best} 
                alt="Customer 1" 
                className="w-full h-full object-cover rounded-md"
              />
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white -rotate-6 -ml-2 sm:-ml-3">
              <img 
                src={best1} 
                alt="Customer 2" 
                className="w-full h-full object-cover rounded-md"
              />
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white rotate-12 -ml-2 sm:-ml-3">
              <img 
                src={best3} 
                alt="Customer 3" 
                className="w-full h-full object-cover rounded-md"
              />
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[520px] md:h-[680px] lg:h-[800px]">
        
        {/* Left Side - Image Container with White Card Overlay */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl h-full min-h-[340px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${about})`,
            }}
          />
          {/* Mobile contrast overlay for readability */}
          <div className="absolute inset-0 sm:hidden bg-black/10" />
          
          {/* White Card Overlay */}
          <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg w-[calc(100%-2rem)] sm:w-auto max-w-sm">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-gray-200 flex items-center justify-center">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-gray-900 text-sm sm:text-base">Proven</h3>
                <h3 className="font-subheading text-gray-500 italic text-sm sm:text-base">Effectiveness</h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              French natural skincare powered by Rose Damascena oil for radiant, healthy skin.
            </p>
          </div>
        </div>

        {/* Right Side - Two Containers */}
        <div className="flex flex-col gap-4 sm:gap-6 h-full">
          
          {/* Top Right Container */}
          <div className="flex-1 bg-gradient-to-br from-rose-luxe to-rose-luxe/80 rounded-2xl sm:rounded-3xl shadow-xl p-4 sm:p-6 md:p-8 flex flex-col justify-center relative overflow-hidden border border-white/10 text-pearl-white">
            {/* Glossy highlights */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_60%_at_0%_0%,rgba(255,255,255,0.22),transparent_60%)]"></div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0)_40%)] mix-blend-screen"></div>

            {/* Decorative Rose - Hidden on mobile, visible on larger screens */}
            <img src={product1} alt="Rose" className="absolute -right-16 sm:-right-24 md:-right-32 top-1/2 -translate-y-1/2 w-[400px] sm:w-[500px] md:w-[600px] lg:w-[700px] h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] object-contain opacity-95 drop-shadow-xl select-none pointer-events-none hidden sm:block" />
            
            <div className="flex items-center justify-start mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <FiAward className="w-5 h-5 sm:w-6 sm:h-6 text-pearl-white" />
              </div>
            </div>
            
            <SplitText
              text="Valcena"
              tag="h2"
              className="font-heading text-2xl sm:text-3xl md:text-4xl font-normal text-pearl-white mb-2 sm:mb-4"
              delay={60}
              duration={0.7}
              splitType="chars"
            />
            <SplitText
              text="Commitment"
              tag="h3"
              className="font-subheading font-normal text-2xl sm:text-3xl md:text-4xl text-obsidian/75 italic mb-4 sm:mb-6"
              delay={40}
              duration={0.6}
              splitType="chars"
            />
            <SplitText
              text="Thoughtful design ensuring quality French care for both your skin and the environment."
              tag="p"
              className="text-pearl-white/80 leading-relaxed text-sm sm:text-base lg:mr-48"
              delay={20}
              duration={0.6}
              splitType="words"
            />
          </div>

          {/* Bottom Right Container */}
          <div className="flex-1 bg-gradient-to-br from-obsidian to-obsidian/90 rounded-2xl sm:rounded-3xl shadow-xl p-4 sm:p-6 md:p-8 flex items-center text-white relative overflow-hidden border border-white/10">
            {/* Glossy highlights */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_100%_0%,rgba(255,255,255,0.18),transparent_60%)]"></div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.12),rgba(255,255,255,0)_45%)] mix-blend-screen"></div>
            
            {/* Decorative Rose - Hidden on mobile, visible on larger screens */}
            <img src={rose} alt="Rose" className="absolute -left-1 sm:-left-2 md:-left-32 top-1/2 -translate-y-1/2 w-[400px] sm:w-[500px] md:w-[600px] lg:w-[700px] h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] object-contain opacity-95 drop-shadow-xl select-none pointer-events-none hidden sm:block" />
            
            <div className="sm:ml-32 md:ml-48 lg:ml-64 flex-1">
              <SplitText
                text="Absolute Rose"
                tag="h2"
                className="font-heading text-2xl sm:text-3xl md:text-4xl font-normal mb-1 sm:mb-2"
                delay={60}
                duration={0.7}
                splitType="chars"
              />
              <SplitText
                text="Rose Damascena Purity"
                tag="h3"
                className="font-subheading font-normal text-2xl sm:text-3xl md:text-4xl italic mb-4 sm:mb-6 md:mb-8 text-platinum-grey"
                delay={40}
                duration={0.6}
                splitType="chars"
              />
              
              <ul className="space-y-2 sm:space-y-3">
                <li className="flex items-center gap-2 sm:gap-3">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-300 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-xs sm:text-sm">100% Effectiveness</span>
                </li>
                <li className="flex items-center gap-2 sm:gap-3">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-300 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                  </svg>
                  <span className="text-xs sm:text-sm">No Compromise</span>
                </li>
                <li className="flex items-center gap-2 sm:gap-3">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-300 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span className="text-xs sm:text-sm">French Spa-Quality</span>
                </li>
                <li className="flex items-center gap-2 sm:gap-3">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-300 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span className="text-xs sm:text-sm">Active Ingredient Excellence</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;