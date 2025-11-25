import React, { useMemo, useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { getProducts } from '../data/products';
import best from '../assets/best.webp';
import best1 from '../assets/best1.webp';
import best2 from '../assets/best2.webp';
import SplitText from './SplitText';
import { getCanonicalCategory, categoryMatches } from '../utils/catalog';

const categories = ['Hydra', 'Anti Age', 'Purite', 'Nutri'];

const BestSelling = () => {
  const [active, setActive] = useState('Hydra');
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const productsData = await getProducts();
        setAllProducts(productsData);
      } catch (error) {
        console.error('Error loading products:', error);
        setAllProducts([]);
      }
    };

    loadProducts();
  }, []);

  const products = useMemo(() => {
    const currentCategory = getCanonicalCategory(active);
    return allProducts
      .filter((p) => categoryMatches(p.category, [currentCategory]))
      .slice(0, 3);
  }, [active, allProducts]);

  return (
    <section id="best-selling" className="w-full py-16 sm:py-20 px-4 bg-pearl-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <h2 className="text-center font-subheading italic text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-obsidian">
          <SplitText text="Embrace the Rose," tag="span" className="inline-block" delay={60} duration={0.7} splitType="chars" />
          <div className="inline-block mx-2 sm:mx-3 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white rotate-12">
            <img 
              src={best} 
              alt="Skincare" 
              className="w-full h-full object-cover rounded-md"
            />
          </div>
          <SplitText text="Elevate Your Well-being," tag="span" className="inline-block" delay={60} duration={0.7} splitType="chars" />
          <div className="inline-block mx-2 sm:mx-3 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 border-2 border-gray-200 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out bg-gray-50 hover:bg-white -rotate-12">
            <img 
              src={best1} 
              alt="Wellness" 
              className="w-full h-full object-cover rounded-md"
            />
          </div>
          <SplitText text="Renew Your Radiance." tag="span" className="inline-block" delay={60} duration={0.7} splitType="chars" />
          <div className="inline-block mx-1 w-8 h-8 sm:w-12 sm:h-12 md:w-20 md:h-20 lg:w-32 lg:h-32 hover:scale-105 hover:rotate-6 transition-all duration-300 ease-in-out">
            <img 
              src={best2} 
              alt="Wellness" 
              className="w-full h-full object-cover rounded-md mt-2 sm:mt-4 md:mt-6 lg:mt-9"
            />
          </div>
        </h2>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mt-16 sm:mt-20 md:mt-24 lg:mt-32">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`
                px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 text-sm sm:text-base font-medium rounded-lg transition-all duration-300 text-pearl-white
                ${active === cat 
                  ? 'bg-rose-luxe' 
                  : 'bg-obsidian'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-10 min-h-[400px]">
          {products.length > 0 ? (
            products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))
          ) : (
            // Placeholder cards to maintain space
            Array.from({ length: 3 }).map((_, index) => (
              <div 
                key={`placeholder-${index}`} 
                className="bg-silk-silver/30 rounded-2xl overflow-hidden animate-pulse"
              >
                <div className="aspect-square bg-silk-silver/50"></div>
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-silk-silver/50 rounded w-3/4"></div>
                  <div className="h-3 bg-silk-silver/50 rounded w-1/2"></div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default BestSelling;


