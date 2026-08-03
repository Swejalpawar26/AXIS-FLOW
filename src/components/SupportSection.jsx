import Reveal from './Reveal.jsx';

export default function SupportSection() {
  return (
    <section className="py-20 bg-surface-container-lowest" id="support">
      <div className="max-w-[1200px] mx-auto px-margin-desktop">
        <Reveal className="rounded-[32px] border border-outline-variant bg-surface p-8 md:p-10">
          <div className="flex flex-col lg:flex-row justify-between gap-6 items-start lg:items-center">
            <div className="max-w-2xl">
              <p className="text-label-xs uppercase tracking-[0.24em] text-primary mb-3">
                Quick support
              </p>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-3">
                Need help fast?
              </h3>
              <p className="text-on-surface-variant">
                Email us directly and we will get back to you with simple answers soon.
              </p>
            </div>
            <a
              href="mailto:chinmaykolte09@gmail.com?subject=AxisFlow%20Support"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-on-primary font-label-sm hover:scale-105 transition-all"
            >
              Contact support
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
