import { useState } from 'react';
import Reveal from './Reveal.jsx';
import ReviewCard from './ReviewCard.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { useReviews } from '../hooks/useReviews.js';

const TESTIMONIALS = [
  {
    name: 'Alex Rivera',
    role: 'Product Designer',
    rating: 4,
    text: 'Finally a finance app that doesn\u2019t look like it was built in 2005. The AI insights alone saved me \u20B9400 in the first month.',
    delay: '',
  },
  {
    name: 'Sarah Chen',
    role: 'Tech Lead at Linear',
    rating: 5,
    text: 'The privacy aspects are what won me over. Knowing my bank data stays on my device is game-changing in today\u2019s world.',
    delay: 'delay-100',
  },
  {
    name: 'Marcus Thorne',
    role: 'Angel Investor',
    rating: 5,
    text: 'AxisFlow turned my complex portfolio into a clear visual story. I actually enjoy checking my finances now.',
    delay: 'delay-200',
  },
];

const STATUS_TONE_CLASSES = {
  error: 'text-red-600',
  success: 'text-emerald-600',
  neutral: 'text-on-surface-variant',
};

export default function ReviewsSection() {
  const { reviews: dbReviews, addReview, refresh, error } = useReviews();
  const formReveal = useReveal();

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState('5');
  const [text, setText] = useState('');
  const [status, setStatus] = useState(null); // { message, tone }
  const [submitting, setSubmitting] = useState(false);

  const toggleForm = () => setShowForm((open) => !open);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name.trim() || !text.trim()) {
      setStatus({
        message: 'Please enter your name and review before submitting.',
        tone: 'error',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ message: 'Saving your review...', tone: 'neutral' });

    try {
      await addReview({ name: name.trim(), rating: Number(rating), text: text.trim() });
      setName('');
      setRating('5');
      setText('');
      setShowForm(false);
      setStatus({ message: 'Your review has been saved successfully.', tone: 'success' });
      await refresh();
    } catch (submitError) {
      setStatus({
        message: submitError.message || 'Something went wrong while saving the review.',
        tone: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-24" id="reviews">
      <div className="max-w-[1200px] mx-auto px-margin-desktop">
        <Reveal className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h2 className="font-display-lg text-display-lg-mobile text-on-surface mb-2">
              Loved by Modern Investors
            </h2>
            <p className="text-on-surface-variant">Over 10+ users have simplified their wealth.</p>
          </div>
          <button
            className="bg-surface-container-highest text-on-surface px-5 py-3 rounded-full font-label-sm hover:bg-surface-container transition-all"
            onClick={toggleForm}
          >
            Add your review
          </button>
        </Reveal>

        <div
          ref={formReveal.ref}
          className={`mb-8 rounded-3xl border border-outline-variant bg-surface p-6 reveal${
            formReveal.active ? ' active' : ''
          }${showForm ? '' : ' hidden'}`}
        >
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <input
                className="w-full rounded-2xl border border-outline-variant bg-background px-4 py-3 text-sm outline-none"
                placeholder="Your name"
                required
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <select
                className="w-full rounded-2xl border border-outline-variant bg-background px-4 py-3 text-sm outline-none"
                value={rating}
                onChange={(event) => setRating(event.target.value)}
              >
                <option value="5">5 stars</option>
                <option value="4">4 stars</option>
                <option value="3">3 stars</option>
                <option value="2">2 stars</option>
                <option value="1">1 star</option>
              </select>
            </div>
            <textarea
              className="w-full min-h-28 rounded-2xl border border-outline-variant bg-background px-4 py-3 text-sm outline-none"
              placeholder="Tell us what you like about AxisFlow"
              required
              value={text}
              onChange={(event) => setText(event.target.value)}
            ></textarea>
            <p
              className={`text-sm ${status ? STATUS_TONE_CLASSES[status.tone] : ''}${
                status ? '' : ' hidden'
              }`}
            >
              {status?.message}
            </p>
            <div className="flex justify-end">
              <button
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary"
                type="submit"
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit review'}
              </button>
            </div>
          </form>
        </div>

        {error && (
          <p className="mb-8 text-sm text-red-600">
            Unable to load reviews right now. Please try again later.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <ReviewCard
              key={testimonial.name}
              name={testimonial.name}
              rating={testimonial.rating}
              text={testimonial.text}
              subtitle={testimonial.role}
              className={testimonial.delay}
            />
          ))}
          {dbReviews.map((review) => (
            <ReviewCard
              key={`db-${review.id}`}
              name={review.name}
              rating={review.rating}
              text={review.text}
              subtitle="Verified customer"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
