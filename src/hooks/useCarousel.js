import { useEffect, useState } from 'react';

// Auto-advancing index used by the phone slideshow (replaces the original
// setInterval carousel in the hero).
export function useCarousel(count, intervalMs = 3000) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, intervalMs);
    return () => clearInterval(intervalId);
  }, [count, intervalMs]);

  return index;
}
