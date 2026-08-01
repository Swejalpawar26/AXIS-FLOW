import Reveal from './Reveal.jsx';

const STEPS = [
  {
    number: 1,
    title: 'Connect',
    description: 'Securely link your accounts with privacy first storage.',
    circleClass: 'bg-surface-container-highest',
    contentClass: 'text-primary',
    icon: null,
    delay: '',
  },
  {
    number: 2,
    title: 'Categorize',
    description: 'AI automatically sorts years of data in seconds.',
    circleClass: 'bg-surface-container-highest',
    contentClass: 'text-primary',
    icon: null,
    delay: 'delay-100',
  },
  {
    number: 3,
    title: 'Analyze',
    description: 'Identify hidden patterns and “leaky” subscriptions.',
    circleClass: 'bg-surface-container-highest',
    contentClass: 'text-primary',
    icon: null,
    delay: 'delay-200',
  },
  {
    number: 4,
    title: 'Grow',
    description: 'Make data-backed decisions with absolute confidence.',
    circleClass: 'bg-primary',
    contentClass: '',
    icon: 'check',
    delay: 'delay-300',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24" id="how">
      <div className="max-w-[1200px] mx-auto px-margin-desktop">
        <Reveal className="text-center mb-20">
          <h2 className="font-display-lg text-display-lg-mobile text-on-surface mb-4">
            Simple by Design
          </h2>
          <p className="text-on-surface-variant">From setup to strategy in under 5 minutes.</p>
        </Reveal>

        <div className="relative">
          {/* Timeline Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant/30 -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {STEPS.map((step) => (
              <Reveal
                key={step.title}
                className={`relative z-10 text-center${step.delay ? ` ${step.delay}` : ''}`}
              >
                <div
                  className={`w-16 h-16 ${step.circleClass} rounded-full border-4 border-background flex items-center justify-center mx-auto mb-6 shadow-md`}
                >
                  {step.icon ? (
                    <span className="material-symbols-outlined text-white">{step.icon}</span>
                  ) : (
                    <span className={`font-headline-md ${step.contentClass}`}>{step.number}</span>
                  )}
                </div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-2">
                  {step.title}
                </h4>
                <p className="text-sm text-on-surface-variant">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
