import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FooterAnimation from '../components/FooterAnimation';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import ShopHero from '../components/ShopHero';
import CatalogLayout from '../components/CatalogLayout';
import { getProducts } from '../data/products';
import { categoryMatches, tagsMatch } from '../utils/catalog';

const AllProductsPage = () => {
  const location = useLocation();
  const [allProducts, setAllProducts] = useState([]);
  const [filters, setFilters] = useState({
    categories: [],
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
    const incomingCategory = location.state?.category || null;
    const incomingTag = location.state?.tag || null;
    setFilters({
      categories: incomingCategory ? [incomingCategory] : [],
      tags: incomingTag ? [incomingTag] : [],
      sizes: [],
      discountRanges: []
    });
    if (location.state?.sort) {
      setSortBy(location.state.sort);
    }
  }, [location.state]);

  // Filter products - show all products when no category filter is applied
  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      // Category filter
      if (!categoryMatches(product.category, filters.categories)) {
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

  // Count active filters
  const activeFiltersCount = useMemo(() => {
    return Object.values(filters).flat().length;
  }, [filters]);

  return (
    <FooterAnimation>
      <Navbar />
      <CatalogLayout
        hero={<ShopHero />}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          { label: 'All Products' }
        ]}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={() =>
          setFilters({ categories: [], tags: [], sizes: [], discountRanges: [] })
        }
        activeFiltersCount={activeFiltersCount}
        sortBy={sortBy}
        onSortChange={setSortBy}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {sortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12 sm:py-16">
            <p className="text-platinum-grey text-base sm:text-lg mb-4">
              No products found matching your filters.
            </p>
            {activeFiltersCount > 0 && (
              <button
                onClick={() =>
                  setFilters({ categories: [], tags: [], sizes: [], discountRanges: [] })
                }
                className="text-rose-luxe hover:text-rose-luxe/80 underline text-sm font-semibold transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </CatalogLayout>
    </FooterAnimation>
  );
};

export default AllProductsPage;
