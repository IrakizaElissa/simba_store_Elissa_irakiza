import Link from "next/link";
import { getCategoryAccent } from "@/lib/products";

export function CategoryGrid({ categories }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/products?category=${encodeURIComponent(category.name)}`}
          className={`group rounded-3xl border p-5 transition hover:-translate-y-1 hover:shadow-lg ${getCategoryAccent(
            category.slug
          )}`}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em]">Department</p>
          <h3 className="mt-4 text-2xl font-black tracking-tight">{category.name}</h3>
          <p className="mt-2 text-sm opacity-80">{category.count} products</p>
          <span className="mt-6 inline-flex text-sm font-semibold">Browse category</span>
        </Link>
      ))}
    </div>
  );
}
