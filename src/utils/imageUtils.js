// Image utility functions for production use

/**
 * Validates if a URL is a valid image URL
 * @param {string} url - The URL to validate
 * @returns {boolean} - True if valid image URL
 */
export const isValidImageUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  
  // Check for common image extensions
  const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg|bmp|ico)$/i;
  
  // Check for data URLs (base64 images)
  if (url.startsWith('data:image/')) return true;
  
  // Check for blob URLs
  if (url.startsWith('blob:')) return true;
  
  // Check for HTTP/HTTPS URLs with image extensions
  if (url.match(/^https?:\/\/.+/i) && imageExtensions.test(url)) return true;
  
  return false;
};

/**
 * Creates a fallback image URL
 * @param {string} text - Text to display in the fallback
 * @param {number} width - Image width
 * @param {number} height - Image height
 * @returns {string} - SVG data URL
 */
export const createFallbackImage = (text = 'No Image', width = 300, height = 300) => {
  const svg = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="#F3F4F6"/>
      <path d="M${width/2} ${height/4}C${width/2 - width/10} ${height/4} ${width/2 - width/5} ${height/4 + height/20} ${width/2 - width/5} ${height/2}C${width/2 - width/5} ${height/2 + height/10} ${width/2 - width/10} ${height/2 + height/5} ${width/2} ${height/2 + height/5}C${width/2 + width/10} ${height/2 + height/5} ${width/2 + width/5} ${height/2 + height/10} ${width/2 + width/5} ${height/2}C${width/2 + width/5} ${height/4 + height/20} ${width/2 + width/10} ${height/4} ${width/2} ${height/4}Z" fill="#9CA3AF"/>
      <path d="M${width/2} ${height/2 + height/4}L${width/2 - width/5} ${height/2}L${width/2 + width/5} ${height/2}L${width/2} ${height/2 + height/4}Z" fill="#9CA3AF"/>
      <text x="${width/2}" y="${height/2 + height/3}" text-anchor="middle" fill="#6B7280" font-family="Arial" font-size="14">${text}</text>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

/**
 * Optimizes image URL for different screen sizes
 * @param {string} url - Original image URL
 * @param {string} size - Size variant (thumbnail, medium, large)
 * @returns {string} - Optimized URL
 */
export const getOptimizedImageUrl = (url, size = 'medium') => {
  if (!isValidImageUrl(url)) return createFallbackImage();
  
  // For now, return the original URL
  // In production, you might want to integrate with services like:
  // - Cloudinary
  // - ImageKit
  // - AWS CloudFront
  // - Next.js Image Optimization
  
  return url;
};

/**
 * Preloads an image
 * @param {string} url - Image URL to preload
 * @returns {Promise} - Promise that resolves when image is loaded
 */
export const preloadImage = (url) => {
  return new Promise((resolve, reject) => {
    if (!isValidImageUrl(url)) {
      reject(new Error('Invalid image URL'));
      return;
    }
    
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = url;
  });
};

/**
 * Gets image dimensions
 * @param {string} url - Image URL
 * @returns {Promise<{width: number, height: number}>} - Image dimensions
 */
export const getImageDimensions = (url) => {
  return new Promise((resolve, reject) => {
    if (!isValidImageUrl(url)) {
      reject(new Error('Invalid image URL'));
      return;
    }
    
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = url;
  });
};
