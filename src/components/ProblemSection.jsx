import Reveal from './Reveal.jsx';

const PROBLEMS = [
  {
    icon: 'visibility_off',
    iconClass: 'bg-error-container text-error',
    title: 'Noticeable expenses',
    description:
      'Stop wondering where your money went. Every rupee is tracked and categorized automatically.',
    delay: '',
  },
  {
    icon: 'layers_clear',
    iconClass: 'bg-tertiary-container text-on-tertiary-container',
    title: 'Overwhelming budgets',
    description:
      'Forget complex spreadsheets. Our intuitive visual budgeter adapts to your lifestyle in real-time.',
    delay: 'delay-100',
  },
  {
    icon: 'sentiment_dissatisfied',
    iconClass: 'bg-secondary-fixed text-on-secondary-fixed',
    title: 'Financial stress',
    description:
      'Remove the anxiety of the unknown. Get clear projections of your future wealth and peace of mind.',
    delay: 'delay-200',
  },
];

export default function ProblemSection() {
  return (
    <section className="py-24 bg-surface-container-lowest">
      <div className="max-w-[1200px] mx-auto px-margin-desktop">
        <Reveal className="text-center mb-16">
          <h2 className="font-headline-md text-display-lg-mobile md:text-headline-md mb-4 text-on-surface">
            Money shouldn&apos;t feel confusing
          </h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">
            Traditional banking apps make it hard to see the big picture. We solved that.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROBLEMS.map((problem) => (
            <Reveal
              key={problem.title}
              className={`p-8 bg-surface rounded-3xl border border-outline-variant/30 hover:border-primary/50 transition-all group${problem.delay ? ` ${problem.delay}` : ''}`}
            >
              <div
                className={`w-14 h-14 ${problem.iconClass} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <span className="material-symbols-outlined text-3xl">{problem.icon}</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3 text-on-surface">
                {problem.title}
              </h3>
              <p className="text-on-surface-variant">{problem.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
