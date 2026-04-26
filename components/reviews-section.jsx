"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { RatingStars } from "@/components/rating-stars";

export function ReviewsSection({ reviews }) {
  const { t } = useLanguage();

  if (!reviews.length) {
    return (
      <section className="surface-card p-6">
        <div className="mb-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.reviewsTitle}</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">{t.customerReviewsHeading}</h2>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-300">{t.noReviewsYet} {t.beFirstBuyer}</p>
      </section>
    );
  }

  return (
    <section className="surface-card p-6">
      <div className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.reviewsTitle}</p>
        <h2 className="mt-2 text-3xl font-black tracking-tight">{t.customerReviewsHeading}</h2>
      </div>

      <div className="space-y-4">
        {reviews.map((review, index) => (
          <article key={review.id ?? `${review.author}-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold">{review.user_name ?? review.author}</p>
                {review.created_at ? (
                  <p className="text-sm text-slate-500 dark:text-slate-300">{new Date(review.created_at).toLocaleDateString()}</p>
                ) : review.title ? (
                  <p className="text-sm text-slate-500 dark:text-slate-300">{review.title}</p>
                ) : null}
              </div>
              <RatingStars rating={review.rating} />
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{review.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
