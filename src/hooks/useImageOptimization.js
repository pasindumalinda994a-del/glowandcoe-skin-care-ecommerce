import { useState, useEffect, useCallback } from 'react';
import { preloadImage, getImageDimensions, getOptimizedImageUrl } from '../utils/imageUtils';

/**
 * Custom hook for image optimization and preloading
 * @param {string} src - Image source URL
 * @param {Object} options - Optimization options
 * @returns {Object} - Image state and methods
 */
export const useImageOptimization = (src, options = {}) => {
  const {
    preload = false,
    size = 'medium',
    priority = false
  } = options;

  const [imageState, setImageState] = useState({
    src: null,
    isLoading: true,
    hasError: false,
    dimensions: null,
    isPreloaded: false
  });

  const loadImage = useCallback(async (imageSrc) => {
    if (!imageSrc) return;

    try {
      setImageState(prev => ({ ...prev, isLoading: true, hasError: false }));

      // Get optimized URL
      const optimizedSrc = getOptimizedImageUrl(imageSrc, size);
      
      // Preload image if requested
      if (preload || priority) {
        const img = await preloadImage(optimizedSrc);
        
        // Get dimensions
        const dimensions = await getImageDimensions(optimizedSrc);
        
        setImageState(prev => ({
          ...prev,
          src: optimizedSrc,
          isLoading: false,
          hasError: false,
          dimensions,
          isPreloaded: true
        }));
      } else {
        setImageState(prev => ({
          ...prev,
          src: optimizedSrc,
          isLoading: false,
          hasError: false
        }));
      }
    } catch (error) {
      console.error('Image loading error:', error);
      setImageState(prev => ({
        ...prev,
        isLoading: false,
        hasError: true
      }));
    }
  }, [preload, priority, size]);

  useEffect(() => {
    loadImage(src);
  }, [src, loadImage]);

  return {
    ...imageState,
    reload: () => loadImage(src)
  };
};

/**
 * Hook for managing multiple images (like product galleries)
 * @param {Array} images - Array of image URLs
 * @param {Object} options - Optimization options
 * @returns {Object} - Images state and methods
 */
export const useImageGallery = (images = [], options = {}) => {
  const [galleryState, setGalleryState] = useState({
    images: [],
    loadedImages: new Set(),
    currentIndex: 0,
    isLoading: true
  });

  const loadGallery = useCallback(async (imageUrls) => {
    if (!imageUrls || imageUrls.length === 0) {
      setGalleryState(prev => ({ ...prev, isLoading: false }));
      return;
    }

    setGalleryState(prev => ({ ...prev, isLoading: true }));

    try {
      const loadedImages = new Set();
      
      // Load first image immediately
      if (imageUrls[0]) {
        await preloadImage(imageUrls[0]);
        loadedImages.add(0);
      }

      setGalleryState(prev => ({
        ...prev,
        images: imageUrls,
        loadedImages,
        isLoading: false
      }));

      // Preload remaining images in background
      imageUrls.slice(1).forEach(async (url, index) => {
        try {
          await preloadImage(url);
          setGalleryState(prev => ({
            ...prev,
            loadedImages: new Set([...prev.loadedImages, index + 1])
          }));
        } catch (error) {
          console.error(`Failed to preload image ${index + 1}:`, error);
        }
      });
    } catch (error) {
      console.error('Gallery loading error:', error);
      setGalleryState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  useEffect(() => {
    loadGallery(images);
  }, [images, loadGallery]);

  const setCurrentIndex = useCallback((index) => {
    setGalleryState(prev => ({ ...prev, currentIndex: index }));
  }, []);

  return {
    ...galleryState,
    setCurrentIndex,
    reload: () => loadGallery(images)
  };
};
