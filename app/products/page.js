import { ProductsPageClient } from "@/components/products-page-client";

export const metadata = {
  title: "Products",
  description: "Browse Simba Store products with filters, sorting, and branch-aware availability.",
};

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  return (
    <ProductsPageClient
      initialFilters={{
        query: params?.query ?? "",
        category: params?.category ?? "all",
        sort: params?.sort ?? "featured",
        maxPrice: Number(params?.maxPrice ?? 250000),
        minRating: Number(params?.rating ?? 0),
      }}
    />
  );
}
