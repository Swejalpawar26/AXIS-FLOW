import Reveal from './Reveal.jsx';

const SMALL_FEATURES = [
  {
    icon: 'shield',
    iconClass: 'text-primary',
    titleClass: 'text-on-surface',
    title: 'Privacy First',
    description: 'On-device encryption. We never see your data.',
    descriptionClass: 'text-on-surface-variant text-sm',
    cardClass: 'md:col-span-2 md:row-span-1 glass-card p-8 rounded-3xl delay-200',
  },
  {
    icon: 'speed',
    iconClass: 'text-primary',
    titleClass: 'text-on-surface',
    title: 'Lightning Fast',
    description: 'No loading screens. Native performance on every device.',
    descriptionClass: 'text-on-surface-variant text-sm',
    cardClass: 'md:col-span-2 md:row-span-1 glass-card p-8 rounded-3xl delay-300',
  },
  {
    icon: 'query_stats',
    iconClass: 'text-on-primary',
    titleClass: '',
    title: 'Deep Analytics',
    description: 'Professional-grade tools for retail investors.',
    descriptionClass: 'opacity-90 text-sm',
    cardClass: 'md:col-span-2 md:row-span-1 bg-primary text-white p-8 rounded-3xl delay-400',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24" id="features">
      <div className="max-w-[1200px] mx-auto px-margin-desktop">
        <Reveal className="mb-16">
          <h2 className="font-display-lg text-display-lg-mobile text-on-surface mb-2">
            Built for Performance
          </h2>
          <p className="text-on-surface-variant">Everything you need to master your personal economy.</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-6 grid-rows-2 gap-6 h-auto md:h-[600px]">
          <Reveal className="md:col-span-3 md:row-span-1 glass-card p-8 rounded-3xl flex flex-col justify-between overflow-hidden">
            <div>
              <span className="material-symbols-outlined text-primary mb-4">payments</span>
              <h4 className="font-headline-md text-headline-md text-on-surface mb-2">
                Smart Expense Tracking
              </h4>
              <p className="text-on-surface-variant">Advanced OCR and bank syncing that just works.</p>
            </div>
            <div className="mt-4 -mb-12 h-32 flex items-end gap-2 px-4">
              <div className="w-full bg-primary/20 h-[40%] rounded-t-lg"></div>
              <div className="w-full bg-primary/40 h-[60%] rounded-t-lg"></div>
              <div className="w-full bg-primary h-[90%] rounded-t-lg"></div>
              <div className="w-full bg-primary/30 h-[50%] rounded-t-lg"></div>
              <div className="w-full bg-primary/60 h-[75%] rounded-t-lg"></div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3 md:row-span-1 bg-on-surface text-white p-8 rounded-3xl delay-100 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-primary-fixed mb-4">auto_awesome</span>
              <h4 className="font-headline-md text-headline-md mb-2">AI Financial Insights</h4>
              <p className="opacity-70">
                Predictive analytics that forecast your net worth years into the future.
              </p>
            </div>
            <div className="flex items-center gap-2 mt-4 overflow-hidden whitespace-nowrap">
              <div className="px-3 py-1 border border-white/20 rounded-full text-[10px]">Tax optimization</div>
              <div className="px-3 py-1 border border-white/20 rounded-full text-[10px]">Subscription audit</div>
              <div className="px-3 py-1 border border-white/20 rounded-full text-[10px]">Saving goals</div>
            </div>
          </Reveal>

          {SMALL_FEATURES.map((feature) => (
            <Reveal key={feature.title} className={feature.cardClass}>
              <span className={`material-symbols-outlined ${feature.iconClass} mb-4`}>
                {feature.icon}
              </span>
              <h4
                className={`font-headline-md text-headline-md mb-2${
                  feature.titleClass ? ` ${feature.titleClass}` : ''
                }`}
              >
                {feature.title}
              </h4>
              <p className={feature.descriptionClass}>{feature.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
