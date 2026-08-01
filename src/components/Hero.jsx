import Reveal from './Reveal.jsx';
import PhoneMockup from './PhoneMockup.jsx';
import { APK_PATH } from '../utils/constants.js';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <Reveal className="z-10">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6 leading-tight">
            Understand Your Money. <span className="text-primary">Without the Noise.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-lg">
            Experience a wealth management interface designed for clarity. No cluttered
            dashboards, no confusing charts—just the insights you need to grow your
            financial future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={APK_PATH}
              download
              className="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-sm text-label-sm shadow-xl hover:translate-y-[-2px] transition-all text-center"
            >
              Download the App
            </a>
          </div>
        </Reveal>

        <Reveal className="relative flex justify-center items-center lg:justify-end delay-200">
          <PhoneMockup />

          {/* Floating Decorative Cards */}
          <div className="absolute -left-12 top-20 floating">
            <div className="glass-card p-4 rounded-2xl flex items-center gap-3 w-48">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-sm">trending_up</span>
              </div>
              <div>
                <p className="text-[10px] text-on-surface-variant">Savings Rate</p>
                <p className="text-sm font-bold">+24%</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-8 bottom-32 floating" style={{ animationDelay: '1.5s' }}>
            <div className="glass-card p-4 rounded-2xl flex flex-col gap-2 w-52">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold">AI INSIGHT</span>
                <span className="material-symbols-outlined text-xs text-primary">auto_awesome</span>
              </div>
              <p className="text-[11px] leading-tight text-on-surface-variant">
                “You could save ₹240 monthly by switching utilities...”
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Background Blur */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 -left-24 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full"></div>
    </section>
  );
}
