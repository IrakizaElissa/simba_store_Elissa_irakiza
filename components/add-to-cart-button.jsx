"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { QuantityControl } from "@/components/quantity-control";
import { useCart } from "@/components/providers/cart-provider";
import { useLanguage } from "@/components/providers/language-provider";

export function AddToCartButton({ product, compact = false }) {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [justAdded, setJustAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className={`flex ${compact ? "flex-col" : "flex-wrap"} gap-3`}>
      <QuantityControl
        quantity={quantity}
        onDecrease={() => setQuantity((value) => Math.max(1, value - 1))}
        onIncrease={() => setQuantity((value) => value + 1)}
        disabled={!product.availableInSelectedBranch}
      />
      <button
        type="button"
        onClick={handleAddToCart}
        className={`action-button ${compact ? "w-full" : ""}`}
        disabled={!product.availableInSelectedBranch}
      >
        <ShoppingCart className="mr-2 h-4 w-4" />
        {product.availableInSelectedBranch ? (justAdded ? `${t.addedToCartMessage} (${quantity})` : `${t.addToCart} (${quantity})`) : t.branchAvailabilityHint}
      </button>
    </div>
  );
}
