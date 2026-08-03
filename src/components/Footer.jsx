import { scrollToHash } from '../utils/scroll.js';
import { LOGO_URL } from '../utils/constants.js';

const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: ['Pricing', 'Security'],
  },
  {
    heading: 'Company',
    links: ['About', 'Contact'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  },
];

const LINK_CLASS =
  'text-sm text-on-surface-variant hover:text-primary transition-colors';

export default function Footer() {
  // Placeholder links keep the original inert behavior (no navigation).
  const handlePlaceholderClick = (event) => {
    event.preventDefault();
    scrollToHash('#');
  };

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-16">
      <div className="max-w-[1200px] mx-auto px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-6">
              <img alt="AxisFlow Logo" className="h-8 w-auto" src={LOGO_URL} />
              <span className="font-headline-md text-headline-md text-on-surface">AxisFlow</span>
            </div>
            <p className="text-on-surface-variant text-sm">
              Providing precision wealth management tools for the modern digital era.
            </p>
          </div>

          <div className="flex flex-row justify-between gap-8 text-center">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="flex flex-col gap-4">
                <h5 className="font-label-sm text-on-surface">{column.heading}</h5>
                {column.links.map((label) => (
                  <a
                    key={label}
                    className={LINK_CLASS}
                    href="#"
                    onClick={handlePlaceholderClick}
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-on-surface-variant">
            © 2024 AxisFlow Technologies. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a className="text-on-surface-variant hover:text-primary" href="#" onClick={handlePlaceholderClick}>
              <span className="material-symbols-outlined text-lg">public</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary" href="#" onClick={handlePlaceholderClick}>
              <span className="material-symbols-outlined text-lg">alternate_email</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary" href="#" onClick={handlePlaceholderClick}>
              <span className="material-symbols-outlined text-lg">rss_feed</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
