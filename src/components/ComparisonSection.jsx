import Reveal from './Reveal.jsx';

const TABLE_ROWS = [
  { feature: 'Privacy', other: 'Data sold for ads', axisflow: 'Private by default' },
  { feature: 'Smart help', other: 'Basic notes', axisflow: 'Smart tips' },
  { feature: 'App speed', other: 'Slow app pages', axisflow: 'Fast and smooth' },
  { feature: 'Help', other: 'Basic chat help', axisflow: 'Personal support' },
];

const MOBILE_CARDS = [
  { feature: 'Privacy & Tracking', other: 'Data sold for ads', axisflow: 'Private by default' },
  { feature: 'AI Intelligence', other: 'Basic labels', axisflow: 'Smart tips' },
  { feature: 'Interface Speed', other: 'Laggy web-view', axisflow: 'Fast and smooth' },
  { feature: 'Support', other: 'Generic chat bots', axisflow: 'Personal support' },
];

const CELL_CLASS = 'p-6 border-b border-outline-variant/20';

export default function ComparisonSection() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-[1000px] mx-auto px-margin-desktop">
        <Reveal className="text-center mb-12">
          <h2 className="font-headline-md text-headline-md text-on-surface">The AxisFlow Advantage</h2>
        </Reveal>

        <div className="space-y-6">
          {/* Desktop table */}
          <Reveal className="hidden md:block overflow-hidden rounded-3xl border border-outline-variant bg-surface">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-surface-container-highest">
                  <th className="p-6 text-left font-label-sm text-on-surface-variant border-b border-outline-variant/30">
                    FEATURE
                  </th>
                  <th className="p-6 text-center font-label-sm text-on-surface-variant border-b border-outline-variant/30">
                    OTHER APPS
                  </th>
                  <th className="p-6 text-center font-label-sm text-primary border-b border-outline-variant/30">
                    AXISFLOW
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm text-on-surface">
                {TABLE_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className={`${CELL_CLASS} font-medium`}>{row.feature}</td>
                    <td className={`${CELL_CLASS} text-center text-on-surface-variant/50`}>
                      {row.other}
                    </td>
                    <td className={`${CELL_CLASS} text-center font-bold text-primary`}>
                      {row.axisflow}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          {/* Mobile cards */}
          <div className="grid gap-4 md:hidden">
            {MOBILE_CARDS.map((card) => (
              <Reveal key={card.feature} className="rounded-3xl border border-outline-variant bg-surface p-6">
                <div className="mb-4">
                  <p className="text-label-xs uppercase tracking-[0.24em] text-on-surface-variant mb-2">
                    Feature
                  </p>
                  <p className="font-semibold text-on-surface">{card.feature}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-red-50 p-4">
                    <p className="text-label-xs uppercase tracking-[0.24em] text-red-600 mb-2">
                      Other Apps
                    </p>
                    <div className="flex items-center gap-2 text-red-600 font-semibold">
                      <span className="material-symbols-outlined">close</span>
                      <span>{card.other}</span>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 p-4">
                    <p className="text-label-xs uppercase tracking-[0.24em] text-primary mb-2">
                      AxisFlow
                    </p>
                    <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                      <span className="material-symbols-outlined">check_circle</span>
                      <span>{card.axisflow}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
