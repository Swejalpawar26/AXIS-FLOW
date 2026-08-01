import Reveal from './Reveal.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useFocusCarousel } from '../hooks/useFocusCarousel.js';
import { SCREENSHOT_URLS } from '../utils/constants.js';

const ANALYTICS_ALT =
  'A clean, minimalist high-fidelity UI of a financial analytics dashboard showing dark-themed charts, investment portfolio performance, and elegant glassmorphic sidebar. The lighting is soft and professional, emphasizing high-end SaaS product design with a palette of forest green and deep slate.';

const MOBILE_ALT =
  'Close-up of a mobile financial app showing a detailed transaction list and AI-powered categorization system. The UI is clean, light-mode with subtle shadows, rounded cards, and vibrant icons representing different spending categories like dining, travel, and health.';

export default function ScreenshotsSection() {
  const { ref, active } = useReveal();
  useFocusCarousel(ref);

  return (
    <section className="py-24 bg-surface-container-high overflow-hidden" id="screens">
      <Reveal className="max-w-[1200px] mx-auto px-margin-desktop mb-12 text-center">
        <h2 className="font-display-lg text-display-lg-mobile text-on-surface mb-4">
          Designed for Focus
        </h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto">
          Every screen is meticulously crafted to surface the most important information while
          hiding the unnecessary clutter.
        </p>
      </Reveal>

      <div
        ref={ref}
        id="focus-carousel"
        className={`flex gap-8 overflow-x-auto pb-12 px-margin-desktop no-scrollbar snap-x reveal delay-100${
          active ? ' active' : ''
        }`}
      >
        <div className="snap-center shrink-0 w-[80%] md:w-[600px] aspect-video rounded-3xl overflow-hidden border border-outline-variant bg-on-surface shadow-2xl">
          <img
            alt="Dashboard Interface"
            className="w-full h-full object-cover"
            src={SCREENSHOT_URLS.dashboard}
          />
        </div>

        <div className="snap-center shrink-0 w-[80%] md:w-[600px] aspect-video rounded-3xl overflow-hidden border border-outline-variant bg-on-surface shadow-2xl">
          <div
            className="w-full h-full bg-cover"
            data-alt={ANALYTICS_ALT}
            style={{ backgroundImage: `url('${SCREENSHOT_URLS.analytics}')` }}
          ></div>
        </div>

        <div className="snap-center shrink-0 w-[80%] md:w-[600px] aspect-video rounded-3xl overflow-hidden border border-outline-variant bg-on-surface shadow-2xl">
          <div
            className="w-full h-full bg-cover"
            data-alt={MOBILE_ALT}
            style={{ backgroundImage: `url('${SCREENSHOT_URLS.mobile}')` }}
          ></div>
        </div>
      </div>
    </section>
  );
}
