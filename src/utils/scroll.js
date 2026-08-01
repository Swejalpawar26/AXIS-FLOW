// Smooth scrolling for in-page anchor links (replaces the original
// document.querySelectorAll('a[href^="#"]') handler).

export function scrollToHash(hash) {
  if (!hash || hash.length < 2) return;
  const element = document.querySelector(hash);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
