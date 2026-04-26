"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Smartphone } from "lucide-react";
import { useBranch } from "@/components/providers/branch-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { useCart } from "@/components/providers/cart-provider";
import { formatCurrency } from "@/lib/products";

export function CheckoutPageClient() {
  const router = useRouter();
  const { items, subtotal, clearCart, branchId } = useCart();
  const { selectedBranch } = useBranch();
  const { t } = useLanguage();
  const [paymentType, setPaymentType] = useState("deposit");
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const total = subtotal + (items.length ? 2500 : 0);
  const depositAmount = useMemo(() => Math.ceil(total * 0.2), [total]);

  const handleCheckout = async () => {
    if (!items.length) {
      setMessage(t.emptyCheckout);
      return;
    }

    if (!customerName.trim()) {
      setMessage(t.fullNameRequired);
      return;
    }

    if (!phoneNumber.trim()) {
      setMessage(t.phoneRequired);
      return;
    }

    if (!/^(\+?250|0)7\d{8}$/.test(phoneNumber.trim())) {
      setMessage(t.validPhoneRequired);
      return;
    }

    setSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          branchId,
          customerName,
          phoneNumber,
          paymentType,
          items: items.map(({ product, quantity }) => ({
            productId: product.id,
            quantity,
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? t.unableToPlaceOrder);
      }

      clearCart();
      router.push("/buyer");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="pb-16">
      <div className="page-shell pt-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <section className="surface-card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.checkout}</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight">{t.mobileMoneyCheckout}</h1>
            <p className="mt-3 text-slate-500 dark:text-slate-300">
              {t.momoOnly} {t.activeOrdersExpire}
            </p>
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100">
              <p className="font-semibold">{t.checkoutReady}</p>
              <p className="mt-1">{t.choosePaymentPath}</p>
            </div>

            <form className="mt-8 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold">{t.fullName}</label>
                <input className="input-base" type="text" placeholder={t.fullName} value={customerName} onChange={(event) => setCustomerName(event.target.value)} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">{t.phoneNumber}</label>
                <input className="input-base" type="tel" placeholder="07XXXXXXXX" value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">{t.selectedBranch}</label>
                <div className="secondary-card p-4">
                  <p className="font-bold">{selectedBranch.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-300">{selectedBranch.location}</p>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">{t.paymentMethod}</label>
                <div className="flex items-center gap-3 rounded-2xl border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900 dark:bg-yellow-950/30">
                  <Smartphone className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                  <div>
                    <p className="font-bold">MTN Mobile Money</p>
                    <p className="text-sm text-slate-500 dark:text-slate-300">{t.rwandaMomo}</p>
                  </div>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">{t.paymentOption}</label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button type="button" className={`secondary-card p-4 text-left ${paymentType === "deposit" ? "ring-2 ring-orange-500" : ""}`} onClick={() => setPaymentType("deposit")}>
                    <p className="font-bold">{t.depositOption}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{formatCurrency(depositAmount)} now</p>
                  </button>
                  <button type="button" className={`secondary-card p-4 text-left ${paymentType === "full" ? "ring-2 ring-orange-500" : ""}`} onClick={() => setPaymentType("full")}>
                    <p className="font-bold">{t.fullPayment}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{formatCurrency(total)} now</p>
                  </button>
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-300">{t.supportDeposit}</p>
              </div>
              <button type="button" className="action-button w-full" onClick={handleCheckout} disabled={submitting || !items.length}>
                {submitting ? t.processing : t.confirmPayment}
              </button>
              {message ? <p className="text-sm text-red-500">{message}</p> : null}
            </form>
          </section>

          <aside className="surface-card h-fit p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.orderReview}</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">{t.summary}</h2>
            <div className="mt-6 space-y-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/60">
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-300">x{quantity}</p>
                  </div>
                  <p className="font-bold">{formatCurrency(product.price * quantity)}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3 text-sm text-slate-500 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span>{t.subtotal}</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>{t.delivery}</span>
                <span>{formatCurrency(items.length ? 2500 : 0)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>{t.depositDueNow}</span>
                <span>{formatCurrency(depositAmount)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-950 dark:border-slate-800 dark:text-white">
                <span>{t.total}</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
