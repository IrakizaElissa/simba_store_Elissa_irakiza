"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import { StarRatingInput } from "@/components/star-rating-input";

function getReviewTargets(completedOrders) {
  const targets = [];

  completedOrders.forEach((order) => {
    order.items.forEach((item) => {
      targets.push({
        key: `${order.id}:product:${item.product_id}`,
        type: "product",
        orderId: order.id,
        productId: item.product_id,
        branchId: order.branch.id,
        label: `${item.product?.name ?? `Product #${item.product_id}`} (Order ${order.id})`,
      });
    });

    targets.push({
      key: `${order.id}:branch:${order.branch.id}`,
      type: "branch",
      orderId: order.id,
      productId: null,
      branchId: order.branch.id,
      label: `${order.branch.name} service (Order ${order.id})`,
    });
  });

  return targets;
}

export function BuyerReviewCenter({ orders }) {
  const router = useRouter();
  const { t } = useLanguage();
  const completedOrders = useMemo(() => orders.filter((order) => order.status === "completed"), [orders]);
  const reviewTargets = useMemo(() => getReviewTargets(completedOrders), [completedOrders]);
  const [selectedKey, setSelectedKey] = useState(reviewTargets[0]?.key ?? null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const selectedTarget = reviewTargets.find((target) => target.key === selectedKey) ?? null;

  async function handleSubmit(event) {
    event.preventDefault();

    if (!selectedTarget) {
      setError(t.selectOrderItemBeforeSubmitting);
      return;
    }

    if (comment.trim().length < 3) {
      setError(t.writeAtLeastThreeCharacters);
      return;
    }

    setSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: selectedTarget.orderId,
          productId: selectedTarget.productId,
          branchId: selectedTarget.branchId,
          rating,
          comment: comment.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? t.unableToSubmitReview);
      }

      setComment("");
      setRating(5);
      setMessage(t.reviewSubmittedSuccessfully);
      router.refresh();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="surface-card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.customerExperience}</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight">{t.writeReview}</h2>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.reviewsUnlockCompleted}</p>

      {!reviewTargets.length ? (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-300">
          {t.noCompletedOrdersYet}
        </p>
      ) : (
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <p className="text-sm font-semibold">{t.completedOrderItems}</p>
            <div className="grid gap-2">
              {reviewTargets.map((target) => (
                <div key={target.key} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-950/50">
                  <p className="text-sm text-slate-700 dark:text-slate-200">{target.label}</p>
                  <button type="button" className="ghost-button" onClick={() => setSelectedKey(target.key)}>
                    {t.writeReview}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">{t.reviewTarget}</label>
            <select className="input-base" value={selectedKey ?? ""} onChange={(event) => setSelectedKey(event.target.value)}>
              {reviewTargets.map((target) => (
                <option key={target.key} value={target.key}>
                  {target.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">{t.ratingLabel}</p>
            <StarRatingInput value={rating} onChange={setRating} disabled={submitting} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">{t.comment}</label>
            <textarea
              className="input-base min-h-[120px]"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder={t.shareExperience}
              maxLength={600}
            />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-300">{comment.trim().length}/600 characters</p>
          </div>

          <button type="submit" className="action-button" disabled={submitting}>
            {submitting ? t.submitting : t.submitReview}
          </button>
          {message ? <p className="text-sm text-emerald-600 dark:text-emerald-400">{message}</p> : null}
          {error ? <p className="text-sm text-red-500">{error}</p> : null}
        </form>
      )}
    </section>
  );
}
