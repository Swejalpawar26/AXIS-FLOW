import { useEffect, useRef, useState } from 'react';
import { scrollToHash } from '../utils/scroll.js';
import { LOGO_URL } from '../utils/constants.js';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#screens', label: 'Screenshots' },
  { href: '#how', label: 'How it Works' },
  { href: '#support', label: 'Support' },
  { href: '#faq', label: 'FAQ' },
  { href: '#reviews', label: 'Reviews' },
];

const LINK_CLASS =
  'font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors';

const MOBILE_LINK_CLASS =
  'block px-6 py-3 text-label-sm text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    scrollToHash(href);
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onDocumentClick = (event) => {
      const isOutside =
        !menuRef.current?.contains(event.target) &&
        !buttonRef.current?.contains(event.target);
      if (isOutside) setMenuOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 shadow-sm transition-all duration-300 h-16">
      <div className="max-w-[1200px] mx-auto px-margin-desktop h-full flex justify-between items-center">
        <div className="flex items-center gap-2">
          <a
            href="#home"
            className="flex items-center gap-2"
            onClick={(event) => handleNavClick(event, '#home')}
          >
            <img alt="AxisFlow Logo" className="h-8 w-auto" src={LOGO_URL} />
            <span className="font-headline-md text-headline-md tracking-tighter text-on-surface">
              AxisFlow
            </span>
          </a>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className={LINK_CLASS}
              href={link.href}
              onClick={(event) => handleNavClick(event, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="relative flex items-center gap-4">
          <button
            ref={buttonRef}
            id="mobile-menu-button"
            className="md:hidden text-on-surface"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>

          <div
            ref={menuRef}
            id="mobile-menu"
            className={`absolute right-0 top-full mt-3 w-[220px] rounded-3xl border border-outline-variant bg-surface/95 backdrop-blur-xl shadow-2xl py-4 md:hidden${
              menuOpen ? '' : ' hidden'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                className={MOBILE_LINK_CLASS}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
