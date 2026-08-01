import Reveal from './Reveal.jsx';

export default function FinalCta() {
  return (
    <section className="py-24">
      <div className="max-w-[1200px] mx-auto px-margin-desktop">
        <Reveal className="bg-on-surface rounded-[40px] p-12 md:p-24 text-center relative overflow-hidden">
          {/* Decorative Circle */}
          <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]"></div>
          <div className="relative z-10">
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-8">
              Ready to Understand Your Money?
            </h2>
            <p className="text-white/70 max-w-xl mx-auto mb-12 text-lg">
              Join 10,000+ users mastering their personal economy with AxisFlow. Available on iOS,
              Android, and Desktop.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button className="bg-primary text-on-primary px-10 py-5 rounded-2xl font-label-sm text-label-sm hover:scale-105 active:scale-95 transition-all shadow-2xl">
                Download AxisFlow
              </button>
              <button className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-label-sm text-label-sm hover:bg-white/20 transition-all">
                Request Enterprise Access
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
