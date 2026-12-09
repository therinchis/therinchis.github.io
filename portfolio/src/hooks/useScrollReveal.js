import { useEffect } from 'react';

/**
 * Modern Web Guidance compliant hook for smooth scroll animations.
 * If the browser doesn't natively support CSS Scroll-Driven Animations:
 * @supports ((animation-timeline: view()) and (animation-range: entry))
 * this hook employs an IntersectionObserver fallback with graceful degradation.
 */
export function useScrollReveal() {
  useEffect(() => {
    // Check if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // If native scroll-driven view() is supported, CSS handles it directly on compositor
    const supportsNativeScrollTimeline =
      window.CSS &&
      window.CSS.supports &&
      window.CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    if (supportsNativeScrollTimeline) {
      return;
    }

    // Fallback: IntersectionObserver for older or unsupported browsers
    const elements = document.querySelectorAll('.scroll-reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.12,
      }
    );

    elements.forEach((el) => {
      // Set initial styles for fallback browsers
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
