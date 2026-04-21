"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useBranch } from "@/components/providers/branch-provider";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartsByBranch, setCartsByBranch] = useState({});
  const { branchId } = useBranch();

  useEffect(() => {
    const savedCart = window.localStorage.getItem("simba-cart");
    if (savedCart) {
      setCartsByBranch(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("simba-cart", JSON.stringify(cartsByBranch));
  }, [cartsByBranch]);

  const cart = cartsByBranch[branchId] ?? {};

  const addToCart = (product, quantity = 1) => {
    setCartsByBranch((currentCarts) => {
      const targetBranchId = product.selectedBranchId ?? branchId;
      const currentBranchCart = { ...(currentCarts[targetBranchId] ?? {}) };
      const existing = currentBranchCart[product.id];

      currentBranchCart[product.id] = {
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          description: product.description,
          unit: product.unit,
          selectedBranchId: product.selectedBranchId,
          availableInSelectedBranch: product.availableInSelectedBranch,
        },
        quantity: (existing?.quantity ?? 0) + quantity,
      };

      return {
        ...currentCarts,
        [targetBranchId]: currentBranchCart,
      };
    });
  };

  const updateQuantity = (productId, quantity) => {
    setCartsByBranch((currentCarts) => {
      const nextBranchCart = { ...(currentCarts[branchId] ?? {}) };

      if (quantity <= 0) {
        delete nextBranchCart[productId];
      } else if (nextBranchCart[productId]) {
        nextBranchCart[productId] = {
          ...nextBranchCart[productId],
          quantity,
        };
      }

      return {
        ...currentCarts,
        [branchId]: nextBranchCart,
      };
    });
  };

  const removeFromCart = (productId) => {
    setCartsByBranch((currentCarts) => {
      const nextBranchCart = { ...(currentCarts[branchId] ?? {}) };
      delete nextBranchCart[productId];

      return {
        ...currentCarts,
        [branchId]: nextBranchCart,
      };
    });
  };

  const clearCart = () => {
    setCartsByBranch((currentCarts) => ({
      ...currentCarts,
      [branchId]: {},
    }));
  };

  const items = useMemo(() => Object.values(cart), [cart]);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = useMemo(
    () => ({ cart, branchId, items, itemCount, subtotal, addToCart, updateQuantity, removeFromCart, clearCart }),
    [cart, branchId, items, itemCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
