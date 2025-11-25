import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getProducts } from '../data/products';

import everyouth from '../assets/everyouth.webp';  
import hydra from '../assets/hydra.webp';  
import purite from '../assets/purite.webp';  
import nutri from '../assets/nutri.webp';  
import { useCart } from '../context/CartContext';
import { computeDisplayPrice } from '../utils/price';
import { createFallbackImage } from '../utils/imageUtils';

// Premium Logo Icon (kept as in user design)
const LogoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="url(#paint0_linear_header)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 17L12 22L22 17" stroke="url(#paint1_linear_header)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="url(#paint2_linear_header)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="paint0_linear_header" x1="12" y1="2" x2="12" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#34D399"/>
        <stop offset="1" stopColor="#059669"/>
      </linearGradient>
      <linearGradient id="paint1_linear_header" x1="12" y1="17" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#34D399"/>
        <stop offset="1" stopColor="#059669"/>
      </linearGradient>
      <linearGradient id="paint2_linear_header" x1="12" y1="12" x2="12" y2="17" gradientUnits="userSpaceOnUse">
        <stop stopColor="#34D399" stopOpacity="0.6"/>
        <stop offset="1" stopColor="#059669" stopOpacity="0.8"/>
      </linearGradient>
    </defs>
  </svg>
);

// Navbar Product Card Component (optimized for dropdown)
const NavbarProductCard = ({ product, onCloseDropdown }) => {
  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const inStockSize = sizes.find(s => (s?.stock || 0) > 0) || null;
  const priceSource = inStockSize?.price || product.price;
  const { finalText, hasDiscount, baseText } = computeDisplayPrice(priceSource, product.discount);
  const imageSources = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
  const mainImage = imageSources[0] || product.image || product.hoverImage || createFallbackImage(product.title);
  const secondaryImage = imageSources[1] || product.hoverImage || mainImage;

  return (
    <Link
      to={`/product/${product.id}`}
      onClick={() => {
        // Close dropdown after navigation
        if (onCloseDropdown) {
          setTimeout(() => onCloseDropdown(), 100);
        }
      }}
      className="relative bg-silk-silver/50 rounded-2xl flex flex-col border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-500 hover:scale-105 group overflow-hidden"
    >
      {/* Top badges */}
      <div className="absolute top-3 left-3 z-10">
        <button 
          className="w-7 h-7 rounded-full bg-white/95 border border-gray-200 flex items-center justify-center text-neutral-400 hover:text-rose-luxe hover:border-rose-luxe transition-all duration-300 shadow-sm"
          onClick={(e) => {
            e.preventDefault();
            // Handle wishlist toggle
          }}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      {product.discount && (
        <span className="absolute top-3 right-3 z-10 text-[10px] tracking-tight bg-golden-serum text-white px-2 py-1 rounded-full font-semibold shadow-sm">
          {product.discount}
        </span>
      )}

      {/* Image with hover effect */}
      <div className="relative w-full overflow-hidden aspect-square bg-gray-50 rounded-t-2xl">
        {/* Main Image */}
        <img 
          src={mainImage} 
          alt={product.title} 
          className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110" 
        />
        {/* Hover Image */}
        <img 
          src={secondaryImage} 
          alt={`${product.title} - Hover`} 
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" 
        />
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h4 className="text-sm font-heading font-semibold text-obsidian mb-2 transition-colors duration-300">
          {product.title}
        </h4>
        <div className="mt-auto flex items-center gap-2">
          <p className="text-sm font-medium text-golden-serum">{finalText}</p>
          {hasDiscount && <span className="text-xs text-platinum-grey line-through">{baseText}</span>}
        </div>
      </div>
    </Link>
  );
};

// Helper to create URL-safe hero keys (handles accents like Purité → purite)
const slugify = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-');

const navItems = [
  { id: 'shop', label: 'Shop +', hasDropdown: true },
  { id: 'collections', label: 'Collections +', hasDropdown: true },
  { id: 'contact', label: 'Contact', href: '/contact' }
];

const shopPrimaryLinks = [
  { label: 'All Products', href: '/all-products' },
  { label: 'Anti Age', href: '/collection/anti-age' },
  { label: 'Hydra', href: '/collection/hydra' },
  { label: 'Purite', href: '/collection/purite', comingSoon: true },
  { label: 'Nutri', href: '/collection/nutri', comingSoon: true }
];

const shopGeneral = [
  {
    label: 'Eye Care',
    to: {
      pathname: '/shop',
      search: '?tag=Eye%20Care'
    }
  },
  {
    label: 'Cleansers + Scrub + Toners + Mist',
    to: {
      pathname: '/shop',
      search: '?tag=Cleansers%20%2B%20Scrub%20%2B%20Toners%20%2B%20Mist'
    }
  }
];

// This will be populated dynamically from Firebase

const collectionCategories = [
  {
    id: 1,
    name: 'Purite',
    image: purite,
    description: 'Purify and balance for combination to oily skin',
    href: '/collection/purite',
    comingSoon: true
  },
  {
    id: 2,
    name: 'Hydra',
    image: hydra,
    description: 'Hydrate deeply for normal to dehydrated skin',
    href: '/collection/hydra'
  },
  {
    id: 3,
    name: 'Nutri',
    image: nutri,
    description: 'Nourish and comfort dry, delicate skin',
    href: '/collection/nutri',
    comingSoon: true
  },
  {
    id: 4,
    name: 'Anti Age',
    image: everyouth,
    description: 'Target fine lines for youthful skin',
    href: '/collection/anti-age'
  }
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [shopProducts, setShopProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { open, items } = useCart();

  // Hide header on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (isMobileMenuOpen) {
        setIsHeaderVisible(true);
        return;
      }
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
  }, [isMobileMenuOpen]);

  // Load products for navbar dropdown
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await getProducts();
        setAllProducts(products);
        // Pick latest two products: prefer createdAt, fallback to highest id
        const sorted = [...products].sort((a, b) => {
          const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          if (aTime !== 0 || bTime !== 0) {
            return bTime - aTime; // newer first
          }
          // fallback: by id desc if numeric
          const aId = Number(a.id) || 0;
          const bId = Number(b.id) || 0;
          return bId - aId;
        });
        setShopProducts(sorted.slice(0, 2));
      } catch (error) {
        console.error('Error loading products for navbar:', error);
        setShopProducts([]);
        setAllProducts([]);
      }
    };
    
    loadProducts();
  }, []);

  // Handle dropdown toggle
  const handleDropdownToggle = (itemId) => {
    if (activeDropdown === itemId) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(itemId);
    }
  };

  // Close dropdown when clicking outside (desktop only)
  useEffect(() => {
    if (!activeDropdown) return;
    
    const handleClickOutside = (event) => {
      const isDesktop = window.innerWidth >= 1024; // lg breakpoint
      if (!isDesktop || isMobileMenuOpen) return;
      
      // Check if click is outside dropdown container and dropdown content
      const dropdownContainer = event.target.closest('.dropdown-container');
      const dropdownContent = event.target.closest('.dropdown-content');
      
      if (!dropdownContainer && !dropdownContent) {
        setActiveDropdown(null);
      }
    };

    // Small delay to prevent immediate closing when clicking the button
    const timeoutId = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeDropdown, isMobileMenuOpen]);

  // Close search on ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allProducts
      .filter(p => (
        p.title?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        (p.tags || []).some(t => String(t).toLowerCase().includes(q))
      ))
      .slice(0, 8);
  }, [searchQuery, allProducts]);

  return (
    <>
      {/* Header Wrapper */}
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out px-0 relative ${
          isHeaderVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
        <header className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-3.5 sm:py-4.5 grid grid-cols-3 items-center bg-gradient-to-br from-pearl-white via-pearl-white to-white/90 backdrop-blur-xl shadow-2xl border border-white/60 relative overflow-visible before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-700">
          {/* Subtle shine effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none"></div>
          {/* Left Navigation */}
          <nav className="hidden lg:flex items-center space-x-10 justify-self-start relative z-10">
            {navItems.map((item) => (
              <div
                key={item.id}
                className="relative dropdown-container"
              >
                {item.hasDropdown ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDropdownToggle(item.id);
                    }}
                    className="relative text-obsidian transition-all duration-300 text-[15px] font-semibold tracking-tight
                               after:content-[''] after:absolute after:left-0 after:bottom-[-8px] after:h-[2.5px] after:w-0 after:bg-gradient-to-r after:from-rose-luxe after:via-rose-luxe/80 after:to-rose-luxe
                               after:transition-all after:duration-500 after:ease-out hover:after:w-full hover:text-rose-luxe
                               flex items-center gap-1.5 group"
                  >
                    <span className="relative z-10">{item.label.replace(' +', '')}</span>
                    <svg 
                      className={`w-4 h-4 transition-all duration-300 ease-out ${activeDropdown === item.id ? 'rotate-45 scale-110' : 'rotate-0'} group-hover:scale-110`} 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.5" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    className="relative text-obsidian transition-all duration-300 text-[15px] font-semibold tracking-tight
                               after:content-[''] after:absolute after:left-0 after:bottom-[-8px] after:h-[2.5px] after:w-0 after:bg-gradient-to-r after:from-rose-luxe after:via-rose-luxe/80 after:to-rose-luxe
                               after:transition-all after:duration-500 after:ease-out hover:after:w-full hover:text-rose-luxe"
                  >
                    {item.label}
                  </Link>
                )}
                
                {/* Dropdown for Shop and Collections */}
                {item.hasDropdown && activeDropdown === item.id && (
                  <div 
                    className="dropdown-content absolute top-full left-0 mt-8 w-[720px] bg-gradient-to-br from-white via-pearl-white to-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/80 overflow-hidden z-[100] pointer-events-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-luxe/5 via-transparent to-transparent pointer-events-none"></div>
                    {/* Invisible bridge */}
                    <div className="absolute -top-6 left-0 w-full h-6 bg-transparent pointer-events-auto"></div>
                    
                    {/* Shop Dropdown */}
                    {item.id === 'shop' && (
                      <div className="p-8 relative z-10">
                        <div className="flex gap-8">
                          {/* Left side - Categories */}
                          <div className="w-1/3 space-y-8">
                            <div>
                              <h3 className="text-2xl font-heading font-bold text-obsidian mb-4 tracking-tight relative">
                                Shop
                                <span className="absolute bottom-[-8px] left-0 w-12 h-0.5 bg-gradient-to-r from-rose-luxe to-transparent"></span>
                              </h3>
                              <ul className="space-y-2">
                                {shopPrimaryLinks.map((link, index) => (
                                  <li key={index}>
                                    <Link 
                                      to={link.href}
                                      onClick={() => {
                                        setTimeout(() => setActiveDropdown(null), 100);
                                      }}
                                      className="group flex items-center text-sm font-medium text-platinum-grey hover:text-obsidian transition-all duration-300 text-left block py-2.5 px-2 rounded-lg hover:bg-rose-luxe/5 relative"
                                    >
                                      <span className="group-hover:translate-x-1.5 transition-transform duration-300 relative z-10 flex items-center gap-2">
                                        {link.label}
                                        {link.comingSoon && (
                                          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-rose-luxe bg-rose-luxe/10 px-2 py-0.5 rounded-full">
                                            Soon
                                          </span>
                                        )}
                                      </span>
                                      <svg 
                                        className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 text-rose-luxe" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        strokeWidth="2.5" 
                                        viewBox="0 0 24 24"
                                      >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                      </svg>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-4 border-t border-silk-silver/40">
                              <h4 className="text-sm font-semibold uppercase tracking-[0.35em] text-platinum-grey mb-3">In General</h4>
                              <ul className="space-y-2">
                                {shopGeneral.map((general) => (
                                  <li key={general.label}>
                                    <Link
                                      to={general.to}
                                      onClick={() => {
                                        setTimeout(() => setActiveDropdown(null), 100);
                                      }}
                                      className="group flex items-center text-sm font-medium text-platinum-grey hover:text-obsidian transition-all duration-300 text-left block py-2.5 px-2 rounded-lg hover:bg-rose-luxe/5 relative"
                                    >
                                      <span className="group-hover:translate-x-1.5 transition-transform duration-300 relative z-10">
                                        {general.label}
                                      </span>
                                      <svg 
                                        className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 text-rose-luxe" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        strokeWidth="2.5" 
                                        viewBox="0 0 24 24"
                                      >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                      </svg>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          
                          {/* Right side - Products */}
                          <div className="w-2/3">
                            <div className="grid grid-cols-2 gap-6">
                              {shopProducts.map((product) => (
                                <NavbarProductCard 
                                  key={product.id} 
                                  product={product} 
                                  onCloseDropdown={() => setActiveDropdown(null)}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Collections Dropdown */}
                    {item.id === 'collections' && (
                      <div className="p-8 relative z-10">
                        <h3 className="text-2xl font-heading font-bold text-obsidian mb-8 tracking-tight relative">
                          Our Collections
                          <span className="absolute bottom-[-8px] left-0 w-12 h-0.5 bg-gradient-to-r from-rose-luxe to-transparent"></span>
                        </h3>
                        <div className="grid grid-cols-2 gap-6">
                          {collectionCategories.map((category) => (
                            <Link 
                              key={category.id} 
                              to={category.href}
                              onClick={() => {
                                // Close dropdown after navigation
                                setTimeout(() => setActiveDropdown(null), 100);
                              }}
                              className="group relative bg-silk-silver/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-silk-silver/20 hover:border-silk-silver/40 transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:shadow-rose-luxe/10"
                            >
                              <div className="relative w-full h-28 overflow-hidden">
                                <img 
                                  src={category.image} 
                                  alt={category.name} 
                                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110" 
                                />
                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/30 to-transparent"></div>
                                
                                {/* Coming Soon Badge */}
                                {category.comingSoon && (
                                  <div className="absolute top-2 right-2 z-20">
                                    <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-pearl-white bg-rose-luxe/90 backdrop-blur-sm px-2 py-1 rounded-full shadow-lg border border-white/20">
                                      Coming Soon
                                    </span>
                                  </div>
                                )}
                                
                                {/* Collection name and description - always visible */}
                                <div className="absolute inset-0 flex items-end p-3">
                                  <div className="text-pearl-white">
                                    <h4 className="text-sm font-heading font-bold mb-0.5 tracking-tight flex items-center gap-2">
                                      {category.name}
                                    </h4>
                                    <p className="text-xs text-pearl-white/90 font-medium">
                                      {category.description}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              {/* Shine effect */}
                              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:left-[100%] transition-all duration-1000 ease-out"></div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>
          
          {/* Center Logo */}
          <Link to="/" className="flex items-center hover:scale-105 transition-all duration-300 justify-self-center col-start-2 relative z-10 group">
            <div className="absolute inset-0 bg-gradient-to-r from-rose-luxe/0 via-rose-luxe/10 to-rose-luxe/0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            <span className="text-2xl sm:text-3xl font-heading tracking-tight text-obsidian">
              Glow &amp; Coe
            </span>
          </Link>
          
          {/* Right Icons */}
          <div className="hidden sm:flex lg:flex items-center space-x-1.5 sm:space-x-3 justify-self-end col-start-3 relative z-10">
            {/* Search Icon */}
            <button 
              onClick={() => setIsSearchOpen(true)} 
              className="relative p-2 sm:p-2.5 rounded-full transition-all duration-300 hover:scale-110 group bg-transparent hover:bg-gradient-to-br hover:from-rose-luxe/10 hover:to-rose-luxe/5 border border-transparent hover:border-rose-luxe/20"
            >
              <div className="absolute inset-0 bg-rose-luxe/0 group-hover:bg-rose-luxe/5 rounded-full blur-sm transition-all duration-300"></div>
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-platinum-grey group-hover:text-rose-luxe transition-all duration-300 relative z-10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2.5" fill="none" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
            
            {/* Heart Icon */}
            <button className="relative p-2 sm:p-2.5 rounded-full transition-all duration-300 hover:scale-110 group bg-transparent hover:bg-gradient-to-br hover:from-rose-luxe/10 hover:to-rose-luxe/5 border border-transparent hover:border-rose-luxe/20">
              <div className="absolute inset-0 bg-rose-luxe/0 group-hover:bg-rose-luxe/5 rounded-full blur-sm transition-all duration-300"></div>
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-platinum-grey group-hover:text-rose-luxe transition-all duration-300 relative z-10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            
            {/* Cart Icon */}
            <button 
              onClick={open} 
              className="relative p-2 sm:p-2.5 rounded-full transition-all duration-300 hover:scale-110 group bg-transparent hover:bg-gradient-to-br hover:from-rose-luxe/10 hover:to-rose-luxe/5 border border-transparent hover:border-rose-luxe/20"
            >
              <div className="absolute inset-0 bg-rose-luxe/0 group-hover:bg-rose-luxe/5 rounded-full blur-sm transition-all duration-300"></div>
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-platinum-grey group-hover:text-rose-luxe transition-all duration-300 relative z-10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              {items.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-[20px] px-1.5 rounded-full bg-gradient-to-br from-rose-luxe to-rose-luxe/90 text-[11px] font-semibold leading-[20px] text-pearl-white text-center shadow-lg ring-2 ring-white/50">
                  {items.length}
                </span>
              )}
            </button>
          </div>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="sm:hidden lg:hidden p-2.5 rounded-full transition-all duration-300 group hover:bg-gradient-to-br hover:from-rose-luxe/10 hover:to-rose-luxe/5 bg-white/80 backdrop-blur-sm border border-white/60 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-rose-luxe/40 justify-self-end col-start-3 relative z-10"
            aria-label="Open menu"
          >
            <div className="relative">
              <svg 
                className={`w-5 h-5 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg 
                className={`w-5 h-5 absolute top-0 left-0 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </button>
        </header>

        {/* Mobile Menu Dropdown (below navbar) */}
        <div className={`lg:hidden ${isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
          <div className="absolute left-0 right-0 top-full mt-3">
            <div className={`mx-auto max-w-7xl px-2 sm:px-4 md:px-8 lg:px-12 xl:px-16`}>
              <div className={`rounded-2xl sm:rounded-3xl border border-white/60 bg-gradient-to-br from-white via-pearl-white to-white/95 backdrop-blur-xl shadow-2xl overflow-hidden transform transition-all duration-500 ease-out ${isMobileMenuOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'}`}>
                <div className="p-5 relative">
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-luxe/3 via-transparent to-transparent pointer-events-none rounded-2xl"></div>
                  <nav className="flex flex-col space-y-2 relative z-10">
                    {navItems.map((item) => (
                      <div key={item.id} className="">
                        {item.hasDropdown ? (
                          <button
                            onClick={() => handleDropdownToggle(item.id)}
                            className={`py-3.5 px-4 text-base font-semibold transition-all duration-300 flex items-center justify-between w-full rounded-xl hover:bg-gradient-to-r hover:from-rose-luxe/10 hover:to-rose-luxe/5 border border-transparent hover:border-rose-luxe/20 ${
                              location.pathname === item.href ? 'text-obsidian' : 'text-platinum-grey hover:text-obsidian'
                            }`}
                          >
                            <span>{item.label.replace(' +', '')}</span>
                            <svg
                              className={`w-5 h-5 transition-all duration-300 ${activeDropdown === item.id ? 'rotate-180 scale-110' : 'rotate-0'} text-rose-luxe`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2.5"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                        ) : (
                          <Link
                            to={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`py-3.5 px-4 text-base font-semibold transition-all duration-300 rounded-xl hover:bg-gradient-to-r hover:from-rose-luxe/10 hover:to-rose-luxe/5 border border-transparent hover:border-rose-luxe/20 ${
                              location.pathname === item.href ? 'text-obsidian' : 'text-platinum-grey hover:text-obsidian'
                            }`}
                          >
                            {item.label}
                          </Link>
                        )}

                        {/* Mobile Dropdown */}
                        <div
                          className={`ml-3 pl-4 border-l-2 border-rose-luxe/30 overflow-hidden transition-all duration-500 ease-in-out ${
                            item.hasDropdown && activeDropdown === item.id ? 'max-h-80 mt-2 opacity-100' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="space-y-1.5 pr-2 py-1">
                            {item.id === 'shop' && item.hasDropdown && (
                              <>
                                <p className="px-3 text-xs font-semibold uppercase tracking-[0.3em] text-platinum-grey/80">Shop</p>
                                {shopPrimaryLinks.map((link, catIndex) => (
                                  <Link
                                    key={catIndex}
                                    to={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block py-2.5 px-3 text-sm font-medium text-platinum-grey hover:text-obsidian hover:bg-rose-luxe/5 rounded-lg transition-all duration-300 flex items-center justify-between"
                                  >
                                    <span>{link.label}</span>
                                    {link.comingSoon && (
                                      <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-rose-luxe bg-rose-luxe/10 px-2 py-0.5 rounded-full">
                                        Soon
                                      </span>
                                    )}
                                  </Link>
                                ))}
                                <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-[0.3em] text-platinum-grey/80">In General</p>
                                {shopGeneral.map((general) => (
                                  <Link
                                    key={general.label}
                                    to={general.to}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block py-2.5 px-3 text-sm font-medium text-platinum-grey hover:text-obsidian hover:bg-rose-luxe/5 rounded-lg transition-all duration-300"
                                  >
                                    {general.label}
                                  </Link>
                                ))}
                              </>
                            )}
                            {item.id === 'collections' && item.hasDropdown && (
                              collectionCategories.map((category) => (
                                <Link
                                  key={category.id}
                                  to={category.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="block py-2.5 px-3 text-sm font-medium text-platinum-grey hover:text-obsidian hover:bg-rose-luxe/5 rounded-lg transition-all duration-300 flex items-center justify-between"
                                >
                                  <span>{category.name}</span>
                                  {category.comingSoon && (
                                    <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-rose-luxe bg-rose-luxe/10 px-2 py-0.5 rounded-full">
                                      Soon
                                    </span>
                                  )}
                                </Link>
                              ))
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </nav>
                  <div className="mt-5 pt-5 border-t border-white/40 relative z-10">
                    <div className="flex gap-3">
                      <button 
                        onClick={() => setIsSearchOpen(true)} 
                        className="flex-1 py-3.5 rounded-xl border-2 border-obsidian/20 text-obsidian font-semibold hover:bg-gradient-to-r hover:from-obsidian hover:to-obsidian/90 hover:text-pearl-white hover:border-obsidian transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        Search
                      </button>
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); open(); }} 
                        className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-obsidian to-obsidian/90 hover:from-rose-luxe hover:to-rose-luxe/90 text-pearl-white font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                      >
                        Cart {items.length ? `(${items.length})` : ''}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsSearchOpen(false)} />
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="rounded-3xl border border-white/60 bg-gradient-to-br from-white via-pearl-white to-white/95 backdrop-blur-xl shadow-2xl overflow-hidden">
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-luxe/5 via-transparent to-transparent pointer-events-none"></div>
              <div className="flex items-center gap-3 px-5 py-4 relative z-10 border-b border-white/40">
                <svg className="w-5 h-5 text-rose-luxe" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2.5" fill="none" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, categories..."
                  className="flex-1 bg-transparent outline-none text-obsidian placeholder-platinum-grey font-medium text-[15px]"
                />
                <button onClick={() => setIsSearchOpen(false)} className="text-platinum-grey hover:text-rose-luxe transition-colors p-1.5 rounded-lg hover:bg-rose-luxe/10">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="max-h-80 overflow-auto border-t border-white/40">
                {searchQuery && searchResults.length === 0 && (
                  <div className="px-5 py-8 text-sm font-medium text-platinum-grey text-center relative z-10">No results found</div>
                )}
                {searchResults.map((p) => {
                  const sizes = Array.isArray(p.sizes) ? p.sizes : [];
                  const inStockSize = sizes.find(s => (s?.stock || 0) > 0) || null;
                  const priceSource = inStockSize?.price || p.price;
                  const { finalText, hasDiscount, baseText } = computeDisplayPrice(priceSource, p.discount);
                  return (
                  <Link 
                    key={p.id} 
                    to={`/product/${p.id}`} 
                    onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }} 
                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-gradient-to-r hover:from-rose-luxe/5 hover:to-rose-luxe/10 transition-all duration-300 relative z-10 group"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-white border border-white/60 shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-105">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-obsidian truncate group-hover:text-rose-luxe transition-colors">{p.title}</div>
                      <div className="text-xs text-platinum-grey truncate mt-0.5">{p.category}</div>
                    </div>
                    <div className="text-sm font-semibold text-golden-serum flex items-center gap-2">
                      <span>{finalText}</span>
                      {hasDiscount && <span className="text-[11px] text-platinum-grey line-through">{baseText}</span>}
                    </div>
                  </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Mobile Menu Panel (removed side drawer in favor of dropdown under navbar) */}
    </>
  );
};

export default Navbar;
