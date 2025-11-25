import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function Copy({ children, animateOnScroll = true, delay = 0, repeat = true }) {
  const containerRef = useRef(null);
  const splitRef = useRef([]);
  const lines = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Respect user's reduced motion preference
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    splitRef.current = [];
    lines.current = [];

    const elements = container.hasAttribute('data-copy-wrapper')
      ? Array.from(container.children)
      : [container];

    // Split each element into lines and collect
    elements.forEach((el) => {
      const split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        lineClass: 'copy-line',
      });
      splitRef.current.push(split);

      split.lines.forEach((line) => {
        // Hint the browser for smoother transforms
        line.style.willChange = 'transform, opacity';
      });

      lines.current.push(...split.lines);
    });

    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set(lines.current, { yPercent: 120, opacity: 0 });

      const tl = gsap.timeline({ delay });
      const baseEase = 'power3.out';

      const animate = () => {
        tl.clear();
        tl.to(lines.current, {
          yPercent: 0,
          opacity: 1,
          duration: prefersReduced ? 0.01 : 1.15,
          ease: baseEase,
          stagger: { each: prefersReduced ? 0 : 0.06, from: 0 },
        });
      };

      if (animateOnScroll) {
        ScrollTrigger.create({
          trigger: container,
          start: 'top 80%', // Start animation when element is 80% down viewport
          end: 'bottom 20%', // End when element is leaving viewport
          once: false, // Allow animation to repeat on scroll up/down
          onEnter: () => {
            // Animate in when scrolling down
            animate();
          },
          onLeave: () => {
            // Reverse when scrolling past
            if (repeat) {
              gsap.to(lines.current, {
                yPercent: -120,
                opacity: 0,
                duration: prefersReduced ? 0.01 : 0.6,
                ease: 'power2.in',
                stagger: { each: prefersReduced ? 0 : 0.03, from: 'end' },
              });
            }
          },
          onEnterBack: () => {
            // Animate in when scrolling back up
            animate();
          },
          onLeaveBack: () => {
            // Reverse when scrolling back up past trigger
            if (repeat) {
              gsap.to(lines.current, {
                yPercent: 120,
                opacity: 0,
                duration: prefersReduced ? 0.01 : 0.6,
                ease: 'power2.in',
                stagger: { each: prefersReduced ? 0 : 0.03, from: 0 },
              });
            }
          },
          // markers: true, // Uncomment for debugging
          invalidateOnRefresh: true, // Recalculate on window resize
        });
      } else {
        animate();
      }
    }, container);

    return () => {
      ctx.revert();
      splitRef.current.forEach((split) => split && split.revert());
    };
  }, [animateOnScroll, delay, repeat]);

  if (React.Children.count(children) === 1) {
    return React.cloneElement(children, { ref: containerRef });
  }

  return (
    <div ref={containerRef} data-copy-wrapper="true">
      {children}
    </div>
  );
}



