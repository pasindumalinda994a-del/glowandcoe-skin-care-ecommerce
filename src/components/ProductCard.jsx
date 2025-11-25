import React from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { computeDisplayPrice } from '../utils/price';

const ProductCard = ({ product }) => {
  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const inStockSize = sizes.find(s => (s?.stock || 0) > 0) || null;
  const priceSource = inStockSize?.price || product.price;
  const { finalText, hasDiscount, baseText } = computeDisplayPrice(priceSource, product.discount);
  const isOutOfStock = sizes.length > 0 && !inStockSize;
  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative bg-white rounded-3xl flex flex-col overflow-hidden border border-silk-silver/60 hover:border-silk-silver hover:shadow-2xl hover:shadow-black/5 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image Container with Overlay */}
      <div className="relative overflow-hidden bg-gradient-to-br from-silk-silver/30 to-silk-silver/10">
        <ProductImage 
          product={product}
          showHover={true}
          className="rounded-t-3xl"
        />
        
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Top badges - Modern floating design */}
      <div className="absolute top-5 left-5 z-20">
        <button 
          className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm shadow-lg border border-white/80 flex items-center justify-center text-platinum-grey hover:text-rose-luxe hover:bg-white hover:scale-110 transition-all duration-300 group/btn"
          onClick={(e) => {
            e.preventDefault();
            // Handle wishlist toggle
          }}
        >
          <svg className="w-5 h-5 transition-transform duration-300 group-hover/btn:scale-110" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Discount Badge - Premium Design */}
      {product.discount && !isOutOfStock && (
        <div className="absolute top-5 right-5 z-20">
          <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-gradient-to-r from-golden-serum to-amber-700 text-pearl-white shadow-lg shadow-golden-serum/30">
            {product.discount}
          </span>
        </div>
      )}

      {/* Out of Stock Badge */}
      {isOutOfStock && (
        <div className="absolute top-5 right-5 z-20">
          <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/30">
            Out of stock
          </span>
        </div>
      )}

      {/* Content - Enhanced spacing and typography */}
      <div className="flex flex-col flex-1 pt-7 pb-6 px-5 bg-white text-center">
        {/* Product Title - Centered */}
        <h3 className="text-lg font-subheading font-semibold text-obsidian mb-2 leading-tight line-clamp-2 group-hover:text-rose-luxe/90 transition-colors duration-300 text-center">
          {product.title}
        </h3>
        
        {/* Tagline/Subtitle */}
        {(product.subtitle || product.tagline) && (
          <p className="text-sm sm:text-base text-platinum-grey/80 font-medium mb-4 italic font-subheading">
            {product.subtitle || product.tagline}
          </p>
        )}
        
        {/* Price Section - Modern larger size */}
        <div className="mt-auto flex items-center justify-center gap-3 flex-wrap">
          <p className="text-2xl font-bold text-golden-serum tracking-tight">{finalText}</p>
          {hasDiscount && (
            <span className="text-base text-platinum-grey line-through opacity-70">{baseText}</span>
          )}
        </div>
      </div>

      {/* Subtle bottom accent on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-luxe via-golden-serum to-rose-luxe opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </Link>
  );
};

export default ProductCard;

