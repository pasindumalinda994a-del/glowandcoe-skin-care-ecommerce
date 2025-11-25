import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from './Footer';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const FooterAnimation = ({ children }) => {
  const frontLayerRef = useRef(null);
  const footerRef = useRef(null);
  const spacerRef = useRef(null);

  useEffect(() => {
    const frontLayer = frontLayerRef.current;
    const footer = footerRef.current;
    const spacer = spacerRef.current;

    if (!frontLayer || !footer || !spacer) return;

    // Set initial positions
    gsap.set(footer, { 
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 1,
      y: 0,  // Footer is visible from the start
      x: 0,  // Ensure no horizontal movement
      scale: 1,  // Ensure no scaling
      opacity: 1  // Ensure full opacity
    });

    gsap.set(frontLayer, {
      position: 'relative',
      zIndex: 1,
      backgroundColor: '#FAFAFA',
      y: 0,
      opacity: 1,
      background: 'linear-gradient(180deg, #FAFAFA 0%, #F7F7F7 50%, #FAFAFA 100%)'
    });

    // Create the scroll trigger animation
    const scrollTrigger = ScrollTrigger.create({
      trigger: spacer,
      start: "top bottom",
      end: "bottom bottom",
      scrub: 1.5,
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Get the actual footer height for precise animation
        // This ensures the front layer moves exactly the height of the footer
        // No over-scrolling, stops exactly when footer is fully revealed
        const footerHeight = footer.offsetHeight;
        
        // For 16:9 aspect ratio, ensure we have a reasonable minimum height
        const minFooterHeight = window.innerWidth * (9/16); // Calculate 16:9 height based on width
        const actualFooterHeight = Math.max(footerHeight, minFooterHeight);
        
        // Ensure we have a valid footer height
        if (actualFooterHeight > 0) {
          // Kill any existing animations on front layer to prevent conflicts
          gsap.killTweensOf(frontLayer);
          
          // Calculate the exact movement using the 16:9 calculated height
          const movement = progress * -actualFooterHeight;
          
          // Animate ONLY the front layer up by exactly the footer height
          // Progress goes from 0 to 1, so movement goes from 0 to -footerHeight
          gsap.set(frontLayer, {
            y: movement
          });

          // Footer stays completely static - NO animation needed
          // It's already positioned correctly in the background layer
        }
      }
    });

    // Handle window resize to recalculate footer height
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup function
    return () => {
      scrollTrigger.kill();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="scroll-container">
      {/* Footer - STATIC background layer, NO animation */}
      <div ref={footerRef} className="footer-layer">
        <Footer />
      </div>

      {/* Front Layer - ANIMATED layer that moves up */}
      <div ref={frontLayerRef} className="front-layer">
        {children}
      </div>

      {/* Spacer to trigger the animation - this creates the scroll area */}
      <div ref={spacerRef} className="h-screen bg-obsidian"></div>
    </div>
  );
};

export default FooterAnimation;
