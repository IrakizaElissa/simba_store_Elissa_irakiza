"use client";

import { Star } from "lucide-react";

export function StarRatingInput({ value, onChange, disabled = false }) {
  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3, 4, 5].map((rating) => (
        <button
          key={rating}
          type="button"
          onClick={() => onChange(rating)}
          disabled={disabled}
          className="rounded-md p-1 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
          aria-label={`Rate ${rating} star${rating > 1 ? "s" : ""}`}
        >
          <Star
            className={`h-5 w-5 ${
              value >= rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
            }`}
          />
        </button>
      ))}
      <span className="text-sm text-slate-500 dark:text-slate-300">{value}/5</span>
    </div>
  );
}
