import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import FooterAnimation from '../components/FooterAnimation';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import CatalogLayout from '../components/CatalogLayout';
import { getProducts } from '../data/products';
import { categoryMatches, tagsMatch, TAG_FALLBACK_TITLES } from '../utils/catalog';

// Products will be loaded from shared data source

const ShopPage = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState([]);
  const [filters, setFilters] = useState({
    categories: [],
    tags: [],
    sizes: [],
    discountRanges: []
  });
  const [sortBy, setSortBy] = useState('relevance');
  const [fallbackTitles, setFallbackTitles] = useState([]);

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

  // Handle category from navbar navigation
  useEffect(() => {
    const incomingCategory = location.state?.category || null;
    const queryTag = searchParams.get('tag');
    const incomingTag = queryTag || location.state?.tag || null;

    setFilters({
      categories: incomingCategory ? [incomingCategory] : [],
      tags: incomingTag ? [incomingTag] : [],
      sizes: [],
      discountRanges: []
    });

    setFallbackTitles(
      Array.isArray(location.state?.fallbackTitles)
        ? location.state.fallbackTitles.map((title) => String(title).toLowerCase())
        : []
    );

    setSortBy('relevance');
  }, [location.state, searchParams]);

  // Filter products based on selected filters
  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      // Category filter
      if (!categoryMatches(product.category, filters.categories)) {
        return false;
      }

      // Tag filter
      if (!tagsMatch(product, filters.tags, fallbackTitles)) {
        return false;
      }

      // Size filter
      if (filters.sizes.length > 0) {
        const productSizes = Array.isArray(product.sizes)
          ? product.sizes.map(s => (typeof s === 'string' ? s : s?.size)).filter(Boolean)
          : [];
        if (product.size) {
          productSizes.push(product.size);
        }
        if (!filters.sizes.some(size => productSizes.includes(size))) {
          return false;
        }
      }

      // Discount filter
      if (filters.discountRanges.length > 0) {
        const discount = product.discount ? parseFloat(product.discount.replace('% OFF', '').replace('%', '').trim()) : 0;
        const discountDefinitions = [
          { label: '10% - 20%', min: 10, max: 20 },
          { label: '20% - 50%', min: 20, max: 50 }
        ];
        const matches = filters.discountRanges.some(range => {
          const { min, max } = discountDefinitions.find(r => r.label === range) || { min: 0, max: 0 };
          return discount >= min && discount <= max;
        });
        if (!matches) return false;
      }

      return true;
    });
  }, [filters, allProducts, fallbackTitles]);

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

  const activeFiltersCount = Object.values(filters).flat().length;

  return (
    <FooterAnimation>
      <Navbar />
      <CatalogLayout
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Shop' }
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {sortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-platinum-grey text-lg">
              No products found matching your filters.
            </p>
          </div>
        )}
      </CatalogLayout>
    </FooterAnimation>
  );
};

export default ShopPage;
