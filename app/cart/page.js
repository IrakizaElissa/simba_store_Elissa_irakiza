import { CartPageClient } from "@/components/cart-page-client";

export const metadata = {
  title: "Cart",
  description: "View cart items, adjust quantities, and review totals in Simba Store.",
};

export default function CartPage() {
  return <CartPageClient />;
}
