import Reveal from './Reveal.jsx';
import StarRating from './StarRating.jsx';

export default function ReviewCard({ name, rating, text, subtitle, className = '' }) {
  return (
    <Reveal
      className={`glass-card p-8 rounded-3xl border-primary/30 bg-primary/5${
        className ? ` ${className}` : ''
      }`}
    >
      <StarRating rating={rating} />
      <p className="font-body-md text-on-surface mb-8">“{text}”</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-surface-container-highest"></div>
        <div>
          <p className="font-label-sm text-on-surface">{name}</p>
          <p className="text-xs text-on-surface-variant">{subtitle}</p>
        </div>
      </div>
    </Reveal>
  );
}
