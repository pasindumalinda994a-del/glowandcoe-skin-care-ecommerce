import React, { useState, useRef, useEffect } from 'react';
import { isValidImageUrl, createFallbackImage } from '../utils/imageUtils';

const Image = ({ 
  src, 
  alt, 
  className = '', 
  fallback = null,
  lazy = true,
  onLoad,
  onError,
  ...props 
}) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(!lazy);
  const imgRef = useRef(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!lazy || !imgRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, [lazy]);

  // Handle image load
  const handleLoad = (e) => {
    setIsLoading(false);
    setHasError(false);
    onLoad?.(e);
  };

  // Handle image error
  const handleError = (e) => {
    setIsLoading(false);
    setHasError(true);
    const fallbackImage = fallback || createFallbackImage(alt || 'Image not available');
    setImageSrc(fallbackImage);
    onError?.(e);
  };

  // Reset state when src changes
  useEffect(() => {
    if (src !== imageSrc) {
      // Validate the image URL
      if (src && isValidImageUrl(src)) {
        setImageSrc(src);
        setIsLoading(true);
        setHasError(false);
      } else {
        // Invalid URL, show fallback immediately
        const fallbackImage = fallback || createFallbackImage(alt || 'Invalid image URL');
        setImageSrc(fallbackImage);
        setIsLoading(false);
        setHasError(true);
      }
    }
  }, [src, fallback, alt]);

  return (
    <div ref={imgRef} className={`relative ${className}`}>
      {/* Loading skeleton */}
      {isLoading && isInView && (
        <div className="absolute inset-0 bg-silk-silver animate-pulse rounded-lg" />
      )}
      
      {/* Main image */}
      {isInView && (
        <img
          src={imageSrc}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={`transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          } ${className}`}
          {...props}
        />
      )}
      
      {/* Error state */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-silk-silver rounded-lg">
          <div className="text-center text-platinum-grey">
            <svg className="w-8 h-8 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
            <p className="text-xs">Image unavailable</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Image;
