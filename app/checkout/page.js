import { CheckoutPageClient } from "@/components/checkout-page-client";
import { requireRole } from "@/lib/server/authorization";

export const metadata = {
  title: "Checkout",
  description: "Pay for Simba Store orders with MTN Mobile Money.",
};

export default async function CheckoutPage() {
  await requireRole(["buyer"]);
  return <CheckoutPageClient />;
}
