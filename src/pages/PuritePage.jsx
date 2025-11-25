import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FooterAnimation from '../components/FooterAnimation';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import PuriteHero from '../components/PuriteHero';
import CatalogLayout from '../components/CatalogLayout';
import SplitText from '../components/SplitText';
import { getProducts } from '../data/products';
import { categoryMatches, tagsMatch } from '../utils/catalog';

const PuritePage = () => {
  const location = useLocation();
  const [allProducts, setAllProducts] = useState([]);
  const [filters, setFilters] = useState({
    categories: ['Purite'],
    tags: [],
    sizes: [],
    discountRanges: []
  });
  const [sortBy, setSortBy] = useState('relevance');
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

  useEffect(() => {
    const incomingTag = location.state?.tag || null;
    setFilters(prev => ({
      ...prev,
      tags: incomingTag ? [incomingTag] : []
    }));
    if (location.state?.sort) {
      setSortBy(location.state.sort);
    }
  }, [location.state]);

  // Filter products for Purité collection only
  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      // Category filter - only Purite products
      if (!categoryMatches(product.category, ['Purite'])) {
        return false;
      }

      // Tag filter
      if (!tagsMatch(product, filters.tags)) {
        return false;
      }

      // Size filter - check if product has any size matching the filter
      if (filters.sizes.length > 0) {
        const productSizes = Array.isArray(product.sizes) ? product.sizes : [];
        const sizeLabels = productSizes.map(s => s.size || s).filter(Boolean);
        // Also check if product has a single size property (legacy support)
        if (product.size) {
          sizeLabels.push(product.size);
        }
        if (!filters.sizes.some(filterSize => sizeLabels.includes(filterSize))) {
          return false;
        }
      }

      // Discount filter
      if (filters.discountRanges.length > 0) {
        const discountRanges = [
          { label: '10% - 20%', min: 10, max: 20 },
          { label: '20% - 50%', min: 20, max: 50 }
        ];
        
        const discount = product.discount ? parseFloat(product.discount.replace('% OFF', '').replace('%', '').trim()) : 0;
        const matchesDiscount = filters.discountRanges.some(range => {
          const { min, max } = discountRanges.find(r => r.label === range) || { min: 0, max: 0 };
          return discount >= min && discount <= max;
        });
        if (!matchesDiscount) return false;
      }

      return true;
    });
  }, [allProducts, filters]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => parseFloat(a.price.replace(',', '.').replace(' €', '')) - parseFloat(b.price.replace(',', '.').replace(' €', '')));
      case 'price-high':
        return sorted.sort((a, b) => parseFloat(b.price.replace(',', '.').replace(' €', '')) - parseFloat(a.price.replace(',', '.').replace(' €', '')));
      case 'name':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter(item => item !== value)
        : [...prev[filterType], value]
    }));
  };

  // Count active filters (excluding the pre-set category filter)
  const activeFiltersCount = useMemo(() => {
    const { categories, ...otherFilters } = filters;
    return Object.values(otherFilters).flat().length;
  }, [filters]);

  const hasProducts = sortedProducts.length > 0;

  return (
    <FooterAnimation>
      <Navbar />
      <CatalogLayout
        hero={<PuriteHero />}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          { label: 'Purite' }
        ]}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={() =>
          setFilters({ categories: ['Purite'], tags: [], sizes: [], discountRanges: [] })
        }
        activeFiltersCount={activeFiltersCount}
        sortBy={sortBy}
        onSortChange={setSortBy}
      >
        {hasProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {sortedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[60vh] py-16 sm:py-24">
            <div className="max-w-2xl mx-auto text-center px-4">
              <div className="mb-8">
                <SplitText
                  text="Coming Soon"
                  tag="h2"
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-normal text-obsidian mb-6"
                  delay={60}
                  duration={0.7}
                  splitType="chars"
                />
              </div>
              <div className="mb-8">
                <SplitText
                  text="We're crafting something extraordinary for you"
                  tag="p"
                  className="text-lg sm:text-xl md:text-2xl font-subheading italic text-platinum-grey mb-4"
                  delay={100}
                  duration={0.6}
                  splitType="words"
                />
              </div>
              <div className="mb-12">
                <SplitText
                  text="The Purite collection is being prepared with the finest ingredients and utmost care. Stay tuned for updates!"
                  tag="p"
                  className="text-base sm:text-lg text-platinum-grey/80 leading-relaxed max-w-xl mx-auto"
                  delay={140}
                  duration={0.6}
                  splitType="words"
                />
              </div>
              <div className="flex items-center justify-center gap-2 pt-4">
                <div className="h-px bg-gradient-to-r from-transparent via-rose-luxe/30 to-transparent w-24"></div>
                <div className="w-2 h-2 rounded-full bg-rose-luxe/50 animate-pulse"></div>
                <div className="h-px bg-gradient-to-r from-transparent via-rose-luxe/30 to-transparent w-24"></div>
              </div>
            </div>
          </div>
        )}
      </CatalogLayout>
    </FooterAnimation>
  );
};

export default PuritePage;
