export default function StarRating({ rating }) {
  return (
    <div className="flex gap-1 mb-6 text-primary">
      {[0, 1, 2, 3, 4].map((index) => {
        const filled = index < Number(rating);
        return (
          <span
            key={index}
            className="material-symbols-outlined text-[18px]"
            style={{ fontVariationSettings: `'FILL' ${filled ? 1 : 0}` }}
          >
            star
          </span>
        );
      })}
    </div>
  );
}
