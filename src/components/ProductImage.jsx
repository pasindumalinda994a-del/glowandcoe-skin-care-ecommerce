import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from './Image';

const ProductImage = ({ 
  product, 
  className = '', 
  showHover = true,
  aspectRatio = 'aspect-square',
  ...props 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isHoverLoaded, setIsHoverLoaded] = useState(false);
  const hasHover = Boolean(showHover && product?.hoverImage);
  const preloadRef = useRef(null);

  const mainSrc = useMemo(() => {
    if (!product) return null;
    return product.image || product.images?.[0] || null;
  }, [product]);

  const hoverSrc = useMemo(() => {
    if (!product) return null;
    return showHover ? (product.hoverImage || null) : null;
  }, [product, showHover]);

  const altText = product?.title || 'Product image';

  // Preload hover image once available
  useEffect(() => {
    if (!hasHover || !hoverSrc) return;
    if (preloadRef.current) return;
    const img = new window.Image();
    preloadRef.current = img;
    img.onload = () => setIsHoverLoaded(true);
    img.onerror = () => setIsHoverLoaded(false);
    img.src = hoverSrc;
  }, [hasHover, hoverSrc]);

  return (
    <div 
      className={`relative overflow-hidden ${aspectRatio} bg-silk-silver rounded-t-2xl group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!mainSrc ? (
        <div className="w-full h-full flex items-center justify-center bg-silk-silver">
          <div className="text-center text-platinum-grey">
            <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
            <p className="text-sm">No image available</p>
          </div>
        </div>
      ) : (
        <>
          {/* Base image */}
          <Image
            src={mainSrc}
            alt={altText}
            className="w-full h-full object-cover rounded-t-2xl select-none"
            lazy={true}
            decoding="async"
            loading="lazy"
            {...props}
          />

          {/* Hover image stacked above, cross-fade when hovered and preloaded */}
          {hasHover && hoverSrc && (
            <div
              className={`absolute inset-0 will-change-opacity transition-opacity duration-300 ease-out pointer-events-none ${
                isHovered && isHoverLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={hoverSrc}
                alt={altText}
                className="w-full h-full object-cover rounded-t-2xl select-none"
                lazy={true}
                decoding="async"
                loading="lazy"
                {...props}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductImage;
