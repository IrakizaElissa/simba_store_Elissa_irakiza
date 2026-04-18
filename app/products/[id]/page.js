import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductGallery } from "@/components/product-gallery";
import { RatingStars } from "@/components/rating-stars";
import { ReviewsSection } from "@/components/reviews-section";
import { formatCurrency, getProductById, getRelatedProducts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <main className="pb-16">
      <div className="page-shell space-y-6 pt-6">
        <section className="surface-card grid gap-6 p-6 lg:grid-cols-[1.05fr_0.95fr]">
          <ProductGallery product={product} />

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="pill">{product.category}</span>
              <span className="pill bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {product.inStock ? "In stock" : "Out of stock"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{product.name}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <RatingStars rating={product.rating} />
              <span className="text-sm text-slate-500 dark:text-slate-300">
                {product.rating.toFixed(1)} average rating
              </span>
            </div>

            <p className="mt-6 text-4xl font-black text-orange-500">{formatCurrency(product.price)}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">Unit: {product.unit}</p>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
              {product.description}
            </p>

            <div className="mt-8 grid gap-4 rounded-2xl bg-slate-50 p-5 dark:bg-slate-950/60">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-300">Delivery</span>
                <span className="font-semibold">Same day in Kigali</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-300">Store</span>
                <span className="font-semibold">Simba Store</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-300">Product ID</span>
                <span className="font-semibold">#{product.id}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <AddToCartButton product={product} />
              <a href="/cart" className="ghost-button">
                Go to cart
              </a>
            </div>
          </div>
        </section>

        <ReviewsSection reviews={product.reviews} />

        <section className="surface-card p-6">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">More to explore</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">Related products</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
