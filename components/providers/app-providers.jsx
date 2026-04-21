"use client";

import { BranchProvider } from "@/components/providers/branch-provider";
import { CartProvider } from "@/components/providers/cart-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { SessionProvider } from "@/components/providers/session-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <SessionProvider>
        <LanguageProvider>
          <BranchProvider>
            <CartProvider>{children}</CartProvider>
          </BranchProvider>
        </LanguageProvider>
      </SessionProvider>
    </ThemeProvider>
  );
}
