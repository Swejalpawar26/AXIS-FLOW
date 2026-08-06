import { useEffect, useMemo, useRef, useState } from 'react';
import { fetchReviews, insertReview } from './lib/supabase';
import slide1 from '../assets/slide1.jpeg';
import slide2 from '../assets/slide2.jpeg';
import slide3 from '../assets/slide3.jpeg';
import slide4 from '../assets/slide4.jpeg';

const heroSlides = [slide1, slide2, slide3, slide4];

const defaultReviews = [];

function StarRating({ rating, size = 'text-[18px]', filledClassName = 'text-emerald-500', emptyClassName = 'text-outline-variant' }) {
  return Array.from({ length: 5 }, (_, index) => {
    const filled = index < Number(rating || 0);
    return (
      <span
        key={`star-${rating}-${index}`}
        className={`material-symbols-outlined ${size} ${filled ? filledClassName : emptyClassName}`}
        style={{ fontVariationSettings: `FILL ${filled ? 1 : 0}`, fontWeight: filled ? 700 : 400 }}
      >
        star
      </span>
    );
  });
}

function ReviewCard({ review }) {
  return (
    <div className="reveal active glass-card p-8 rounded-3xl border-primary/30 bg-primary/5">
      <div className="flex gap-1 mb-6">{StarRating({ rating: review.rating, filledClassName: 'text-emerald-500', emptyClassName: 'text-outline-variant' })}</div>
      <p className="font-body-md text-on-surface mb-8">"{review.text}"</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-surface-container-highest" />
        <div>
          <p className="font-label-sm text-on-surface">{review.name}</p>
          <p className="text-xs text-on-surface-variant">Verified customer</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [reviews, setReviews] = useState(defaultReviews);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusTone, setStatusTone] = useState('neutral');
  const [formState, setFormState] = useState({ name: '', rating: 5, text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    observerRef.current = observer;
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3600);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const nextReviews = await fetchReviews();
        if (nextReviews?.length) {
          setReviews(nextReviews);
        }
      } catch (error) {
        setStatusMessage(error.message || 'Unable to load reviews right now. Please try again later.');
        setStatusTone('error');
      }
    };

    loadReviews();
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#features', label: 'Features' },
    { href: '#screens', label: 'Screenshots' },
    { href: '#how', label: 'How it Works' },
    { href: '#support', label: 'Support' },
    { href: '#faq', label: 'FAQ' },
    { href: '#reviews', label: 'Reviews' },
  ];

  const faqItems = useMemo(
    () => [
      {
        question: 'Is my bank data really secure?',
        answer:
          'Yes. We use Plaid for secure connections and 256-bit AES encryption. More importantly, our unique architecture keeps the actual decrypted data on your local device only.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'AxisFlow is free for basic expense tracking. Pro accounts with AI Insights and full portfolio sync start at ₹750/month.',
      },
      {
        question: 'Can I export my data?',
        answer:
          'Absolutely. You can export all your transaction history and budgets to CSV or JSON formats at any time.',
      },
    ],
    []
  );

  const handleReviewSubmit = async (event) => {
    event.preventDefault();

    if (!formState.name.trim() || !formState.text.trim()) {
      setStatusTone('error');
      setStatusMessage('Please enter your name and review before submitting.');
      return;
    }

    setIsSubmitting(true);
    setStatusTone('neutral');
    setStatusMessage('Saving your review...');

    try {
      const newReview = await insertReview({
        name: formState.name.trim(),
        rating: Number(formState.rating),
        text: formState.text.trim(),
      });

      const refreshedReviews = await fetchReviews();
      const nextReviews = refreshedReviews.length
        ? [newReview, ...refreshedReviews.filter((item) => item.id !== newReview.id)].slice(0, 3)
        : [newReview];

      setReviews(nextReviews);
      setShowForm(false);
      setFormState({ name: '', rating: 5, text: '' });
      setStatusTone('success');
      setStatusMessage('Your review has been saved successfully.');
    } catch (error) {
      setStatusTone('error');
      setStatusMessage(error.message || 'Something went wrong while saving the review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 shadow-sm transition-all duration-300 h-16">
        <div className="max-w-[1200px] mx-auto px-margin-desktop h-full flex justify-between items-center">
          <div className="flex items-center gap-2">
            <a href="#home" className="flex items-center gap-2">
              <img
                alt="AxisFlow Logo"
                className="h-8 w-auto"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVs_SuLc1vnxmnqpQYDNMOG68dcvRRy_3ez4iQ-2gJKQiAWYcpCpFZGYYR4LsMb8cydcjqZ4i5UjW6_B5kczbkmur_lQ6PjasImn_FHm4SpwD9yHvDX8wSf800fvD3r3FzeqF9NwAJ_sCSd4P8OVnmGqoHXbZB16Vtusjoh-bs573-1bjiTwW-JZGxhWs4wyfNz7g5bbzz42AN3E11aOGKqzQyoFb5yZ-o0j7c4dTavGjlZ43cCS4PX0qoLI5eXZcc_Yg1746zseE"
              />
              <span className="font-headline-md text-headline-md tracking-tighter text-on-surface">AxisFlow</span>
            </a>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="relative flex items-center gap-4">
            <button
              type="button"
              className="md:hidden text-on-surface"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div
              id="mobile-menu"
              className={`${mobileMenuOpen ? 'block' : 'hidden'} absolute right-0 top-full mt-3 w-[220px] rounded-3xl border border-outline-variant bg-surface/95 backdrop-blur-xl shadow-2xl py-4 md:hidden`}
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  className="block px-6 py-3 text-label-sm text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 reveal active">
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6 leading-tight">
              Understand Your Money. <span className="text-primary">Without the Noise.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-lg">
              Experience a wealth management interface designed for clarity. No cluttered dashboards, no confusing charts—just the insights you need to grow your financial future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="assets/axisflow-v2.apk"
                download
                className="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-sm text-label-sm shadow-xl hover:translate-y-[-2px] transition-all text-center"
              >
                Download the App
              </a>
            </div>
          </div>
          <div className="relative flex justify-center items-center lg:justify-end reveal active delay-200">
            <div className="phone-screen">
              {heroSlides.map((slide, index) => (
                <div key={slide} className={`phone-slide ${index === slideIndex ? 'active' : ''}`}>
                  <img alt={`AxisFlow slide ${index + 1}`} src={slide} />
                </div>
              ))}
            </div>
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
                  "You could save ₹240 monthly by switching utilities..."
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 -left-24 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full" />
      </section>

      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-[1200px] mx-auto px-margin-desktop">
          <div className="text-center mb-16 reveal">
            <h2 className="font-headline-md text-display-lg-mobile md:text-headline-md mb-4 text-on-surface">Money shouldn't feel confusing</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto">
              Traditional banking apps make it hard to see the big picture. We solved that.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="reveal p-8 bg-surface rounded-3xl border border-outline-variant/30 hover:border-primary/50 transition-all group">
              <div className="w-14 h-14 bg-error-container text-error rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">visibility_off</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3 text-on-surface">Noticeable expenses</h3>
              <p className="text-on-surface-variant">Stop wondering where your money went. Every rupee is tracked and categorized automatically.</p>
            </div>
            <div className="reveal delay-100 p-8 bg-surface rounded-3xl border border-outline-variant/30 hover:border-primary/50 transition-all group">
              <div className="w-14 h-14 bg-tertiary-container text-on-tertiary-container rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">layers_clear</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3 text-on-surface">Overwhelming budgets</h3>
              <p className="text-on-surface-variant">Forget complex spreadsheets. Our intuitive visual budgeter adapts to your lifestyle in real-time.</p>
            </div>
            <div className="reveal delay-200 p-8 bg-surface rounded-3xl border border-outline-variant/30 hover:border-primary/50 transition-all group">
              <div className="w-14 h-14 bg-secondary-fixed text-on-secondary-fixed rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">sentiment_dissatisfied</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3 text-on-surface">Financial stress</h3>
              <p className="text-on-surface-variant">Remove the anxiety of the unknown. Get clear projections of your future wealth and peace of mind.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24" id="features">
        <div className="max-w-[1200px] mx-auto px-margin-desktop">
          <div className="mb-16 reveal">
            <h2 className="font-display-lg text-display-lg-mobile text-on-surface mb-2">Built for Performance</h2>
            <p className="text-on-surface-variant">Everything you need to master your personal economy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-6 grid-rows-2 gap-6 h-auto md:h-[600px]">
            <div className="md:col-span-3 md:row-span-1 glass-card p-8 rounded-3xl reveal flex flex-col justify-between overflow-hidden">
              <div>
                <span className="material-symbols-outlined text-primary mb-4">payments</span>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-2">Smart Expense Tracking</h4>
                <p className="text-on-surface-variant">Advanced OCR and bank syncing that just works.</p>
              </div>
              <div className="mt-4 -mb-12 h-32 flex items-end gap-2 px-4">
                <div className="w-full bg-primary/20 h-[40%] rounded-t-lg" />
                <div className="w-full bg-primary/40 h-[60%] rounded-t-lg" />
                <div className="w-full bg-primary h-[90%] rounded-t-lg" />
                <div className="w-full bg-primary/30 h-[50%] rounded-t-lg" />
                <div className="w-full bg-primary/60 h-[75%] rounded-t-lg" />
              </div>
            </div>
            <div className="md:col-span-3 md:row-span-1 bg-on-surface text-white p-8 rounded-3xl reveal delay-100 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-primary-fixed mb-4">auto_awesome</span>
                <h4 className="font-headline-md text-headline-md mb-2">AI Financial Insights</h4>
                <p className="opacity-70">Predictive analytics that forecast your net worth years into the future.</p>
              </div>
              <div className="flex items-center gap-2 mt-4 overflow-hidden whitespace-nowrap">
                <div className="px-3 py-1 border border-white/20 rounded-full text-[10px]">Tax optimization</div>
                <div className="px-3 py-1 border border-white/20 rounded-full text-[10px]">Subscription audit</div>
                <div className="px-3 py-1 border border-white/20 rounded-full text-[10px]">Saving goals</div>
              </div>
            </div>
            <div className="md:col-span-2 md:row-span-1 glass-card p-8 rounded-3xl reveal delay-200">
              <span className="material-symbols-outlined text-primary mb-4">shield</span>
              <h4 className="font-headline-md text-headline-md text-on-surface mb-2">Privacy First</h4>
              <p className="text-on-surface-variant text-sm">On-device encryption. We never see your data.</p>
            </div>
            <div className="md:col-span-2 md:row-span-1 glass-card p-8 rounded-3xl reveal delay-300">
              <span className="material-symbols-outlined text-primary mb-4">speed</span>
              <h4 className="font-headline-md text-headline-md text-on-surface mb-2">Lightning Fast</h4>
              <p className="text-on-surface-variant text-sm">No loading screens. Native performance on every device.</p>
            </div>
            <div className="md:col-span-2 md:row-span-1 bg-primary text-white p-8 rounded-3xl reveal delay-400">
              <span className="material-symbols-outlined text-on-primary mb-4">query_stats</span>
              <h4 className="font-headline-md text-headline-md mb-2">Deep Analytics</h4>
              <p className="opacity-90 text-sm">Professional-grade tools for retail investors.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface-container-high overflow-hidden" id="screens">
        <div className="max-w-[1200px] mx-auto px-margin-desktop mb-12 text-center reveal">
          <h2 className="font-display-lg text-display-lg-mobile text-on-surface mb-4">Designed for Focus</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">Every screen is meticulously crafted to surface the most important information while hiding the unnecessary clutter.</p>
        </div>
        <div id="focus-carousel" className="flex gap-8 overflow-x-auto pb-12 px-margin-desktop no-scrollbar snap-x reveal delay-100">
          <div className="snap-center shrink-0 w-[80%] md:w-[600px] aspect-video rounded-3xl overflow-hidden border border-outline-variant bg-on-surface shadow-2xl">
            <img alt="Dashboard Interface" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJI35t5yoo0JAkAxSV1MeFNXB23GMtfwWYhHtbGLJ0vbqgmPvoAGMvow_uZ41EHn21uBP7T7exgRp-sAjPOhWazy6B4c3KoySmeiiPnjMXFNG6vHoRz0CKnqkByYQ9cKwmHs-G6rUadVR1ImScpUQqD2OYGbfjt2k4ntKBua4WNHbbYsmCl6XVlvBVUzlieQtO3qeI2O3RZ9hf49IdamoOUFjrKp--NDcVikeOE5ra5rw8fo12xTgMosE3Du8skZMaJt5OZWH49kY" />
          </div>
          <div className="snap-center shrink-0 w-[80%] md:w-[600px] aspect-video rounded-3xl overflow-hidden border border-outline-variant bg-on-surface shadow-2xl">
            <div className="w-full h-full bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBzKA3QMHVnEsSIA5EnKaSnwj1U3JbOfegEURSyJR7b0W-Q-Yx3yGOC8nb6Dt4zKfJn3UUw6-1BHVQBy-d2XZXs22d_r6QJOdl0RoPyxahhBrsUewPS_WaHDSvKftAOi4DAz7zYQyU6dGB4aVIqDR1AkA5F45H8QiHqT2IU01IgXtQ8HjdFdEV-lyABzdDmjNWIZcVDI211Q-5MOsaG1ioIbiVez-d_Hum1A7920iSn7AgTlkHhL5gImVRd4MsWh1l7dBNaRx4k8JE')" }} />
          </div>
          <div className="snap-center shrink-0 w-[80%] md:w-[600px] aspect-video rounded-3xl overflow-hidden border border-outline-variant bg-on-surface shadow-2xl">
            <div className="w-full h-full bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8lf6aV0Vl9N2QgQiD6W7SsdLnwVN8opAJBOwe1KqwE3KNrxrcWiA_D_fftW4aMEmHWOvRpvAiWZjnCUt20oGnWrXRzaoG9izxr1B7Pj5JCiYLaYT3y4MIvaGCA2nIKxT0j9rdZWcJubniRLYScNBb9pQCaQ1U8Gur6Ngk1oGs72Gj0ohhafpG6x20f2DX13duSL5eRkV4Otp77rNUU82bPXfgzgy3lH2puQrvV1lIfVpVIo95BmFzEpfu0HYqWKbUsKcsct_JsC4')" }} />
          </div>
        </div>
      </section>

      <section className="py-24" id="how">
        <div className="max-w-[1200px] mx-auto px-margin-desktop">
          <div className="text-center mb-20 reveal">
            <h2 className="font-display-lg text-display-lg-mobile text-on-surface mb-4">Simple by Design</h2>
            <p className="text-on-surface-variant">From setup to strategy in under 5 minutes.</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-outline-variant/30 -translate-y-1/2" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { step: '1', title: 'Connect', text: 'Securely link your accounts with privacy first storage.' },
                { step: '2', title: 'Categorize', text: 'AI automatically sorts years of data in seconds.' },
                { step: '3', title: 'Analyze', text: 'Identify hidden patterns and "leaky" subscriptions.' },
                { step: '4', title: 'Grow', text: 'Make data-backed decisions with absolute confidence.' },
              ].map((item, index) => (
                <div key={item.step} className="relative z-10 text-center reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                  <div className={`w-16 h-16 ${item.step === '4' ? 'bg-primary' : 'bg-surface-container-highest'} rounded-full border-4 border-background flex items-center justify-center mx-auto mb-6 shadow-md`}>
                    {item.step === '4' ? (
                      <span className="material-symbols-outlined text-white">check</span>
                    ) : (
                      <span className="font-headline-md text-primary">{item.step}</span>
                    )}
                  </div>
                  <h4 className="font-headline-md text-headline-md text-on-surface mb-2">{item.title}</h4>
                  <p className="text-sm text-on-surface-variant">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface-container-low">
        <div className="max-w-[1000px] mx-auto px-margin-desktop">
          <div className="text-center mb-12 reveal">
            <h2 className="font-headline-md text-headline-md text-on-surface">The AxisFlow Advantage</h2>
          </div>
          <div className="space-y-6 reveal">
            <div className="hidden md:block overflow-hidden rounded-3xl border border-outline-variant bg-surface">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-surface-container-highest">
                    <th className="p-6 text-left font-label-sm text-on-surface-variant border-b border-outline-variant/30">FEATURE</th>
                    <th className="p-6 text-center font-label-sm text-on-surface-variant border-b border-outline-variant/30">OTHER APPS</th>
                    <th className="p-6 text-center font-label-sm text-primary border-b border-outline-variant/30">AXISFLOW</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-on-surface">
                  <tr>
                    <td className="p-6 border-b border-outline-variant/20 font-medium">Privacy</td>
                    <td className="p-6 border-b border-outline-variant/20 text-center text-on-surface-variant/50">Data sold for ads</td>
                    <td className="p-6 border-b border-outline-variant/20 text-center font-bold text-primary">Private by default</td>
                  </tr>
                  <tr>
                    <td className="p-6 border-b border-outline-variant/20 font-medium">Smart help</td>
                    <td className="p-6 border-b border-outline-variant/20 text-center text-on-surface-variant/50">Basic notes</td>
                    <td className="p-6 border-b border-outline-variant/20 text-center font-bold text-primary">Smart tips</td>
                  </tr>
                  <tr>
                    <td className="p-6 border-b border-outline-variant/20 font-medium">App speed</td>
                    <td className="p-6 border-b border-outline-variant/20 text-center text-on-surface-variant/50">Slow app pages</td>
                    <td className="p-6 border-b border-outline-variant/20 text-center font-bold text-primary">Fast and smooth</td>
                  </tr>
                  <tr>
                    <td className="p-6 font-medium">Help</td>
                    <td className="p-6 text-center text-on-surface-variant/50">Basic chat help</td>
                    <td className="p-6 text-center font-bold text-primary">Personal support</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="grid gap-4 md:hidden">
              {[
                ['Privacy & Tracking', 'Data sold for ads', 'Private by default'],
                ['AI Intelligence', 'Basic labels', 'Smart tips'],
                ['Interface Speed', 'Laggy web-view', 'Fast and smooth'],
                ['Support', 'Generic chat bots', 'Personal support'],
              ].map(([feature, other, axis]) => (
                <div key={feature} className="rounded-3xl border border-outline-variant bg-surface p-6">
                  <div className="mb-4">
                    <p className="text-label-xs uppercase tracking-[0.24em] text-on-surface-variant mb-2">Feature</p>
                    <p className="font-semibold text-on-surface">{feature}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-red-50 p-4">
                      <p className="text-label-xs uppercase tracking-[0.24em] text-red-600 mb-2">Other Apps</p>
                      <div className="flex items-center gap-2 text-red-600 font-semibold">
                        <span className="material-symbols-outlined">close</span>
                        <span>{other}</span>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-emerald-50 p-4">
                      <p className="text-label-xs uppercase tracking-[0.24em] text-primary mb-2">AxisFlow</p>
                      <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                        <span className="material-symbols-outlined">check_circle</span>
                        <span>{axis}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24" id="reviews">
        <div className="max-w-[1200px] mx-auto px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 reveal">
            <div>
              <h2 className="font-display-lg text-display-lg-mobile text-on-surface mb-2">Loved by Modern Investors</h2>
              <p className="text-on-surface-variant">Over 10+ users have simplified their wealth.</p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="bg-surface-container-highest text-on-surface px-5 py-3 rounded-full font-label-sm hover:bg-surface-container transition-all"
            >
              Add your review
            </button>
          </div>

          {showForm && (
            <div className="mb-8 rounded-3xl border border-outline-variant bg-surface p-6 reveal active">
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    value={formState.name}
                    onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full rounded-2xl border border-outline-variant bg-background px-4 py-3 text-sm outline-none"
                    placeholder="Your name"
                    required
                    type="text"
                  />
                  <div className="rounded-2xl border border-outline-variant bg-background px-4 py-3">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.24em] text-on-surface-variant">
                      Rating
                    </label>
                    <div className="flex items-center gap-2">
                      {Array.from({ length: 5 }, (_, index) => {
                        const rating = index + 1;
                        const active = rating <= formState.rating;
                        return (
                          <button
                            key={`rating-${rating}`}
                            type="button"
                            aria-label={`Set rating to ${rating} star${rating > 1 ? 's' : ''}`}
                            onClick={() => setFormState((prev) => ({ ...prev, rating }))}
                            className="transition-transform hover:scale-110"
                          >
                            <span
                              className={`material-symbols-outlined text-2xl ${active ? 'text-emerald-500' : 'text-outline-variant'}`}
                              style={{ fontVariationSettings: `FILL ${active ? 1 : 0}`, fontWeight: active ? 700 : 400 }}
                            >
                              star
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <textarea
                  value={formState.text}
                  onChange={(e) => setFormState((prev) => ({ ...prev, text: e.target.value }))}
                  className="w-full min-h-28 rounded-2xl border border-outline-variant bg-background px-4 py-3 text-sm outline-none"
                  placeholder="Tell us what you like about AxisFlow"
                  required
                />
                {statusMessage && (
                  <p className={`text-sm ${statusTone === 'error' ? 'text-red-600' : statusTone === 'success' ? 'text-emerald-600' : 'text-on-surface-variant'}`}>
                    {statusMessage}
                  </p>
                )}
                <div className="flex justify-end">
                  <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit review'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {reviews.length === 0 && (
            <div className="mb-6 rounded-2xl border border-dashed border-outline-variant bg-surface-container-lowest px-5 py-4 text-sm text-on-surface-variant">
              You&apos;re the first one to write a review.
            </div>
          )}

          <div id="testimonials-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(showAllReviews ? reviews : reviews.slice(0, 3)).map((review) => (
              <ReviewCard key={review.id ?? review.name} review={review} />
            ))}
          </div>

          {reviews.length > 3 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className="rounded-full bg-surface-container-highest px-5 py-3 text-sm font-medium text-on-surface hover:bg-surface-container transition-all"
              >
                {showAllReviews ? 'Show less' : 'View more'}
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-surface-container-lowest" id="support">
        <div className="max-w-[1200px] mx-auto px-margin-desktop">
          <div className="rounded-[32px] border border-outline-variant bg-surface p-8 md:p-10 reveal">
            <div className="flex flex-col lg:flex-row justify-between gap-6 items-start lg:items-center">
              <div className="max-w-2xl">
                <p className="text-label-xs uppercase tracking-[0.24em] text-primary mb-3">Quick support</p>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3">Need help fast?</h3>
                <p className="text-on-surface-variant">Email us directly and we will get back to you with simple answers soon.</p>
              </div>
              <a href="mailto:axisflow.support@gmail.com?subject=AxisFlow%20Support" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-on-primary font-label-sm hover:scale-105 transition-all">Contact support</a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface-container-lowest" id="faq">
        <div className="max-w-[800px] mx-auto px-margin-desktop">
          <div className="text-center mb-12 reveal">
            <h2 className="font-headline-md text-headline-md text-on-surface">Common Questions</h2>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <div key={item.question} className="reveal border border-outline-variant/30 rounded-2xl overflow-hidden">
                  <button
                    className="w-full p-6 text-left flex justify-between items-center bg-surface hover:bg-surface-container-low transition-colors"
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  >
                    <span className="font-label-sm">{item.question}</span>
                    <span className={`material-symbols-outlined transition-transform ${isOpen ? 'rotate-180' : ''}`}>expand_more</span>
                  </button>
                  <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="py-4 text-sm text-on-surface-variant">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-margin-desktop">
          <div className="bg-on-surface rounded-[40px] p-12 md:p-24 text-center relative overflow-hidden reveal">
            <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" />
            <div className="relative z-10">
              <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-8">Ready to Understand Your Money?</h2>
              <p className="text-white/70 max-w-xl mx-auto mb-12 text-lg">Join 10,000+ users mastering their personal economy with AxisFlow. Available on iOS, Android, and Desktop.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button className="bg-primary text-on-primary px-10 py-5 rounded-2xl font-label-sm text-label-sm hover:scale-105 active:scale-95 transition-all shadow-2xl">Download AxisFlow</button>
                <a
                  href="mailto:axisflow.support@gmail.com?subject=Request%20a%20Test%20App"
                  className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-label-sm text-label-sm hover:bg-white/20 transition-all text-center"
                >
                  Request Test App
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-surface-container-low border-t border-outline-variant py-16">
        <div className="max-w-[1200px] mx-auto px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                <img alt="AxisFlow Logo" className="h-8 w-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVs_SuLc1vnxmnqpQYDNMOG68dcvRRy_3ez4iQ-2gJKQiAWYcpCpFZGYYR4LsMb8cydcjqZ4i5UjW6_B5kczbkmur_lQ6PjasImn_FHm4SpwD9yHvDX8wSf800fvD3r3FzeqF9NwAJ_sCSd4P8OVnmGqoHXbZB16Vtusjoh-bs573-1bjiTwW-JZGxhWs4wyfNz7g5bbzz42AN3E11aOGKqzQyoFb5yZ-o0j7c4dTavGjlZ43cCS4PX0qoLI5eXZcc_Yg1746zseE" />
                <span className="font-headline-md text-headline-md text-on-surface">AxisFlow</span>
              </div>
              <p className="text-on-surface-variant text-sm">Providing precision wealth management tools for the modern digital era.</p>
            </div>
            <div className="flex flex-row justify-between gap-8 text-center">
              <div className="flex flex-col gap-4">
                <h5 className="font-label-sm text-on-surface">Product</h5>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Pricing</a>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Security</a>
              </div>
              <div className="flex flex-col gap-4">
                <h5 className="font-label-sm text-on-surface">Company</h5>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">About</a>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Contact</a>
              </div>
              <div className="flex flex-col gap-4">
                <h5 className="font-label-sm text-on-surface">Legal</h5>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
                <a className="text-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Cookie Policy</a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-on-surface-variant">© 2024 AxisFlow Technologies. All rights reserved.</p>
            <div className="flex gap-6">
              <a className="text-on-surface-variant hover:text-primary" href="#"><span className="material-symbols-outlined text-lg">public</span></a>
              <a className="text-on-surface-variant hover:text-primary" href="#"><span className="material-symbols-outlined text-lg">alternate_email</span></a>
              <a className="text-on-surface-variant hover:text-primary" href="#"><span className="material-symbols-outlined text-lg">rss_feed</span></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
