"use client";

import { useCart } from "@/components/providers/cart-provider";

export function CartIndicator() {
  const { itemCount } = useCart();
  return <span>Cart ({itemCount})</span>;
}
