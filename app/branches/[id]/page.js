import { notFound } from "next/navigation";
import { ReviewsSection } from "@/components/reviews-section";
import { RatingStars } from "@/components/rating-stars";
import { getBranches } from "@/lib/branches";
import { getBranchRatingSummary, getReviews } from "@/lib/server/store";

function getBranchOrNull(branchId) {
  return getBranches().find((branch) => branch.id === branchId) ?? null;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const branch = getBranchOrNull(id);

  if (!branch) {
    return { title: "Branch not found" };
  }

  return {
    title: `${branch.name} Reviews`,
    description: `Customer experiences and ratings for ${branch.name}.`,
  };
}

export default async function BranchPage({ params }) {
  const { id } = await params;
  const branch = getBranchOrNull(id);

  if (!branch) {
    notFound();
  }

  const reviews = getReviews({ branchId: branch.id });
  const ratingSummary = getBranchRatingSummary(branch.id);

  return (
    <main className="pb-16">
      <div className="page-shell space-y-6 pt-6">
        <section className="surface-card p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Branch profile</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">{branch.name}</h1>
          <p className="mt-3 text-slate-500 dark:text-slate-300">{branch.location}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <RatingStars rating={ratingSummary.average} />
            <span className="text-sm text-slate-500 dark:text-slate-300">
              {ratingSummary.average.toFixed(1)} average rating ({ratingSummary.count} reviews)
            </span>
          </div>
        </section>

        <ReviewsSection reviews={reviews} />
      </div>
    </main>
  );
}
