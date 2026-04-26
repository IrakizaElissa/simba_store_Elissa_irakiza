import { Star } from "lucide-react";

export function RatingStars({ rating, showValue = true }) {
  const numericRating = Number(rating);
  const safeRating = Number.isFinite(numericRating) ? numericRating : 0;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={`h-4 w-4 ${
            safeRating >= value ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
          }`}
        />
      ))}
      {showValue ? <span className="ml-2 text-sm text-slate-500 dark:text-slate-300">{safeRating.toFixed(1)}</span> : null}
    </div>
  );
}
