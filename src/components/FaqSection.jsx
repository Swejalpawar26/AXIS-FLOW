import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';

const FAQS = [
  {
    question: 'Is my bank data really secure?',
    answer:
      'Yes. We use Plaid for secure connections and 256-bit AES encryption. More importantly, our unique architecture keeps the actual decrypted data on your local device only.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'AxisFlow is free for basic expense tracking. Pro accounts with AI Insights and full portfolio sync start at \u20B9750/month.',
  },
  {
    question: 'Can I export my data?',
    answer:
      'Absolutely. You can export all your transaction history and budgets to CSV or JSON formats at any time.',
  },
];

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    if (open && contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [open]);

  return (
    <Reveal className="border border-outline-variant/30 rounded-2xl overflow-hidden">
      <button
        type="button"
        className="w-full p-6 text-left flex justify-between items-center bg-surface hover:bg-surface-container-low transition-colors"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="font-label-sm">{question}</span>
        <span
          className="material-symbols-outlined transition-transform"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          expand_more
        </span>
      </button>
      <div
        ref={contentRef}
        className="px-6 overflow-hidden transition-all duration-300 ease-in-out"
        style={{ height: `${height}px`, opacity: open ? 1 : 0 }}
      >
        <p className="py-4 text-sm text-on-surface-variant">{answer}</p>
      </div>
    </Reveal>
  );
}

export default function FaqSection() {
  return (
    <section className="py-24 bg-surface-container-lowest" id="faq">
      <div className="max-w-[800px] mx-auto px-margin-desktop">
        <Reveal className="text-center mb-12">
          <h2 className="font-headline-md text-headline-md text-on-surface">Common Questions</h2>
        </Reveal>
        <div className="space-y-4">
          {FAQS.map((faq) => (
            <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
