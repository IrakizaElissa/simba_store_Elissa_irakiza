"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import { RatingStars } from "@/components/rating-stars";

export function ReviewModerationPanel({ reviews }) {
  const router = useRouter();
  const { t } = useLanguage();
  const [pendingId, setPendingId] = useState(null);
  const [error, setError] = useState(null);

  async function handleDelete(reviewId) {
    setPendingId(reviewId);
    setError(null);

    try {
      const response = await fetch(`/api/reviews/${reviewId}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? t.unableToDeleteReview);
      }
      router.refresh();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setPendingId(null);
    }
  }

  return (
    <section className="surface-card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.moderation}</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight">{t.reviewControl}</h2>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.removeInappropriateReviews}</p>

      {!reviews.length ? (
        <p className="mt-6 text-sm text-slate-500 dark:text-slate-300">{t.noReviewsYet}</p>
      ) : (
        <div className="mt-6 space-y-3">
          {reviews.map((review) => (
            <div key={review.id} className="secondary-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold">{review.user_name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{new Date(review.created_at).toLocaleString()}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                    {review.product
                      ? `${t.productListing}: ${review.product.name}`
                      : review.branch
                        ? `${t.branch}: ${review.branch.name}`
                        : t.general}
                  </p>
                </div>
                <RatingStars rating={review.rating} />
              </div>
              <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">{review.comment}</p>
              <button
                type="button"
                className="ghost-button mt-3 border-red-300 text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/30"
                onClick={() => handleDelete(review.id)}
                disabled={pendingId === review.id}
              >
                {pendingId === review.id ? t.deleting : t.deleteReview}
              </button>
            </div>
          ))}
        </div>
      )}

      {error ? <p className="mt-4 text-sm text-red-500">{error}</p> : null}
    </section>
  );
}
