import React, { useEffect, useMemo, useState } from 'react';
import { BiLeftArrowAlt, BiRightArrowAlt } from 'react-icons/bi';
import heroImage0 from '../assets/hero1.webp';
import heroImage1 from '../assets/hero2.webp';
import textImage1 from '../assets/rose1.webp';
import textImage2 from '../assets/paris1.webp';
import SplitText from './SplitText';
import { getProducts } from '../data/products';
import { getCanonicalCategory, categoryMatches } from '../utils/catalog';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroImages = [heroImage0, heroImage1];
  const [heroIndex, setHeroIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  const [latestProducts, setLatestProducts] = useState([]);

  // Content variations for each hero image
  const heroContent = [
    {
      title: { main: "French", sub: "Expertise" },
      description: "Experience the absolute essence of Rose Damascena, combining scientific effectiveness with luxurious Parisian well-being.",
      buttonText: "Shop Now",
      buttonLink: "#best-selling"
    },
    {
      title: { main: "The Rose", sub: "Revelation" },
      description: "Rediscover your skin's vitality with the unique, pure active ingredient—Absolute Rose essence—trusted by beauty professionals since 2010.",
      buttonText: "Explore Collection",
      buttonLink: "#products"
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 200);
    const handleScroll = () => setScrollY(window.scrollY);
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    // Load latest products for hotspot cards
    (async () => {
      try {
        const products = await getProducts();
        const sorted = [...products].sort((a, b) => {
          const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          if (aTime !== 0 || bTime !== 0) return bTime - aTime;
          const aId = Number(a.id) || 0;
          const bId = Number(b.id) || 0;
          return bId - aId;
        });
        setLatestProducts(sorted.slice(0, 2));
      } catch (e) {
        setLatestProducts([]);
      }
    })();
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Animate content on scroll - start with content positioned nicely, then move up on scroll
  const getContentTransform = () => {
    // Initial offset to position content nicely at start (below navbar area)
    const initialOffset = 100; // Start content nicely positioned from top
    const scrollOffset = scrollY * 0.2; // Move up on scroll
    if (scrollY < 300) {
      return `translateY(${initialOffset - scrollOffset}px)`;
    }
    return `translateY(${initialOffset - 60}px)`; // Max scroll position
  };

  const prevHero = () => {
    setHeroIndex((i) => (i - 1 + heroImages.length) % heroImages.length);
  };
  
  const nextHero = () => {
    setHeroIndex((i) => (i + 1) % heroImages.length);
  };

  const currentContent = heroContent[heroIndex];

  // Breakpoint detection aligned with Tailwind defaults
  const currentBreakpoint = useMemo(() => {
    const w = viewportWidth;
    if (w >= 1536) return '2xl';
    if (w >= 1280) return 'xl';
    if (w >= 1024) return 'lg';
    if (w >= 768) return 'md';
    if (w >= 640) return 'sm';
    return 'base';
  }, [viewportWidth]);

  // Configure two hotspots per hero image with per-breakpoint positions
  // Each hero image (0, 1, 2) has its own set of 2 hotspots
  const fallbackProducts = [
    { category: 'Hydra', title: 'Radiance Facial Scrub' },
    { category: 'Purite', title: 'Purifying Cleansing Foam' }
  ];

  const productFromIndex = (idx) => {
    const product = latestProducts[idx];
    if (!product) {
      return {
        image: null,
        category: fallbackProducts[idx]?.category || 'Skincare',
        title: fallbackProducts[idx]?.title || 'Product',
        price: ''
      };
    }

    return {
      image: product.image || product.images?.[0] || product.hoverImage || null,
      category: getCanonicalCategory(product.category) || 'Skincare',
      title: product.title || fallbackProducts[idx]?.title || 'Product',
      price: product.price || ''
    };
  };

  const hotspotsPerHero = {
    0: [ // Hero image 0
      {
        id: 'hero0-hotspot-1',
        position: {
          base: { top: '24%', right: '6%' },
          sm:   { top: '24%', right: '6%' },
          md:   { top: '26%', right: '7%' },
          lg:   { top: '28%', right: '8%' },
          xl:   { top: '30%', right: '35%' },
          '2xl':{ top: '30%', right: '35%' }
        },
        product: productFromIndex(0)
      },
      {
        id: 'hero0-hotspot-2',
        position: {
          base: { top: '52%', right: '12%' },
          sm:   { top: '52%', right: '12%' },
          md:   { top: '54%', right: '13%' },
          lg:   { top: '56%', right: '14%' },
          xl:   { top: '58%', right: '40%' },
          '2xl':{ top: '62%', right: '45%' }
        },
        product: productFromIndex(1)
      }
    ],
    1: [ // Hero image 1
      {
        id: 'hero1-hotspot-1',
        position: {
          base: { top: '20%', right: '8%' },
          sm:   { top: '20%', right: '8%' },
          md:   { top: '22%', right: '10%' },
          lg:   { top: '24%', right: '12%' },
          xl:   { top: '26%', right: '38%' },
          '2xl':{ top: '26%', right: '38%' }
        },
        product: productFromIndex(0)
      },
      {
        id: 'hero1-hotspot-2',
        position: {
          base: { top: '58%', right: '10%' },
          sm:   { top: '58%', right: '10%' },
          md:   { top: '60%', right: '12%' },
          lg:   { top: '62%', right: '15%' },
          xl:   { top: '64%', right: '42%' },
          '2xl':{ top: '66%', right: '48%' }
        },
        product: productFromIndex(1)
      }
    ]
  };

  // Get hotspots for the current hero image
  const currentHotspots = hotspotsPerHero[heroIndex] || [];

  const getHotspotStyle = (hs) => {
    const bp = hs.position[currentBreakpoint] || hs.position.base;
    return {
      top: bp.top,
      right: bp.right
    };
  };

  return (
    <section 
      className="relative w-full min-h-[100vh] md:h-screen overflow-hidden" 
      style={{ 
        backgroundColor: 'transparent',
        marginTop: 0,
        paddingTop: 0,
        position: 'relative',
        zIndex: 0
      }}
    >
      {/* Parallax Background Image - covers full area including under navbar - OVERRIDES white background */}
      <div 
        className="absolute inset-0 bg-cover bg-center will-change-transform opacity-100"
        style={{ 
          backgroundImage: `url(${heroImages[heroIndex]})`,
          transform: `translateY(${scrollY * 0.5}px)`,
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'transparent',
          zIndex: 1,
          background: `url(${heroImages[heroIndex]}) center/cover no-repeat transparent`
        }}
      />
      
      {/* Content with scroll animation - positioned to start visible */}
      <div className="relative z-10 min-h-full flex items-start pt-16 md:pt-20 lg:pt-24" style={{ backgroundColor: 'transparent' }}>
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
          style={{
            backgroundColor: 'transparent',
            transition: 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
            transform: getContentTransform(),
            opacity: isLoaded ? 1 : 0,
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content - Dynamic based on heroIndex */}
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-4 sm:space-y-6">
                <SplitText
                  key={`hero-main-${heroIndex}`}
                  text={currentContent.title.main}
                  tag="h1"
                  className="font-heading block text-6xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl text-pearl-white leading-tight animate-fade-in drop-shadow-[0_8px_30px_rgba(0,0,0,0.55)]"
                  delay={60}
                  duration={0.7}
                  splitType="chars"
                />
                <SplitText
                  key={`hero-sub-${heroIndex}`}
                  text={currentContent.title.sub}
                  tag="h2"
                  className="font-subheading block text-6xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl italic text-obsidian/75 opacity-90 drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]"
                  delay={40}
                  duration={0.6}
                  splitType="chars"
                />
                <p 
                  key={`desc-${heroIndex}`} // Key prop for smooth transitions
                  className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl text-pearl-white/90 max-w-lg leading-relaxed font-light animate-fade-in-delay"
                >
                  {currentContent.description}
                </p>
              </div>
              
              {/* Dynamic Button */}
              <div className="pt-2 sm:pt-4">
                <a
                  href={currentContent.buttonLink}
                  className="relative inline-block text-pearl-white text-lg sm:text-xl font-light tracking-wide group cursor-pointer overflow-hidden"
                >
                  <span className="relative z-10 transition-all duration-500 ease-out group-hover:tracking-widest">
                    {currentContent.buttonText}
                  </span>
                  {/* Animated underline */}
                  <div className="absolute bottom-0 left-0 w-full h-px bg-pearl-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out origin-center"></div>
                </a>
              </div>
            </div>
            
            {/* Hero Arrows */}
            <div className="hidden lg:block"></div>
          </div>
        </div>
      </div>

      {/* Arrow Controls */}
      <button
        type="button"
        aria-label="Previous hero image"
        onClick={prevHero}
        className="absolute left-4 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-platinum-grey/30 backdrop-blur-md text-pearl-white hover:platinum-grey/50 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
      >
        <BiLeftArrowAlt className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      <button
        type="button"
        aria-label="Next hero image"
        onClick={nextHero}
        className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-platinum-grey/30 backdrop-blur-md text-pearl-white hover:platinum-grey/50 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
      >
        <BiRightArrowAlt className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      
      {/* Scroll Indicator */}
      <div className={`absolute bottom-4 sm:bottom-8 right-4 sm:right-8 transition-all duration-1000 delay-1000 ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="flex flex-col items-center space-y-2">
          <span className="text-pearl-white/70 text-xs sm:text-sm font-light">Scroll Down</span>
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-pearl-white/70 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
      
      {/* Product Hotspots (right side) */}
      {currentHotspots.map((hs) => (
        <div
          key={hs.id}
          className="absolute z-20 group hidden md:block"
          style={getHotspotStyle(hs)}
        >
          <button
            type="button"
            aria-label={`Show ${hs.product.title}`}
            className="relative w-3 h-3 sm:w-3 sm:h-3 rounded-full bg-pearl-white shadow-[0_0_0_2px_rgba(255,255,255,0.7)] ring-4 ring-pearl-white/30 focus:outline-none focus:ring-rose-luxe/50"
          >
            <span className="absolute inset-0 rounded-full bg-pearl-white/80 animate-ping"></span>
            <span className="relative block w-full h-full rounded-full bg-pearl-white"></span>
          </button>

          {/* Hover Card */}
          <div
            className="absolute left-full ml-4 top-1/2 -translate-y-1/2 opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-hover:pointer-events-auto transition-all duration-300"
          >
            <div className="flex items-center gap-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl px-4 py-3 min-w-[240px] max-w-[340px] border border-silk-silver/30">
              <img src={hs.product.image} alt="" className="w-12 h-12 object-contain rounded-lg bg-white" />
              <div className="min-w-0">
                <div className="text-[11px] font-subheading uppercase tracking-wide text-neutral-500">{hs.product.category}</div>
                <div className="text-base font-heading font-semibold text-neutral-900 truncate">{hs.product.title}</div>
                <div className="text-sm text-rose-luxe font-medium">{hs.product.price}</div>
              </div>
              <BiLeftArrowAlt className="text-neutral-500 shrink-0" />
            </div>
          </div>
        </div>
      ))}

      {/* Pagination Dots */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setHeroIndex(i)}
            className={`${i === heroIndex ? 'bg-rose-luxe' : 'bg-pearl-white/50'} w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 hover:scale-125 cursor-pointer`}
            aria-label={`Go to slide ${i + 1}`}
          ></button>
        ))}
      </div>

      <style jsx>{`
      
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default Hero;