import { useEffect } from 'react';

// Auto-scrolling horizontal carousel (replaces the original focus-carousel
// logic): scrolls one card every `intervalMs`, pauses on hover/touch, and
// wraps back to the start.
export function useFocusCarousel(ref, { intervalMs = 3500, cardGap = 32 } = {}) {
  useEffect(() => {
    const carousel = ref.current;
    if (!carousel) return undefined;

    const card = carousel.querySelector('[class*="w-[80%]"]');
    if (!card) return undefined;

    const cardWidth = card.offsetWidth + cardGap;
    let intervalId = null;

    const start = () => {
      if (intervalId) return;
      intervalId = setInterval(() => {
        carousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
        if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth - 10) {
          carousel.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }, intervalMs);
    };

    const stop = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    carousel.addEventListener('touchstart', stop, { passive: true });
    carousel.addEventListener('touchend', start);
    start();

    return () => {
      stop();
      carousel.removeEventListener('mouseenter', stop);
      carousel.removeEventListener('mouseleave', start);
      carousel.removeEventListener('touchstart', stop);
      carousel.removeEventListener('touchend', start);
    };
  }, [ref, intervalMs, cardGap]);
}
