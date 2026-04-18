"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";

export function AddToCartButton({ product, compact = false }) {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className={`action-button ${compact ? "w-full" : ""}`}
      disabled={!product.inStock}
    >
      <ShoppingCart className="mr-2 h-4 w-4" />
      {product.inStock ? (justAdded ? t.added : t.addToCart) : t.unavailable}
    </button>
  );
}
