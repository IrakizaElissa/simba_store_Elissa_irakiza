import Link from "next/link";
import { BadgePercent, ShieldCheck, Sparkles, Truck } from "lucide-react";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#082f49,#1d4ed8_42%,#38bdf8_70%,#fdba74)] text-white shadow-2xl">
      <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.28),transparent_38%)]" />
      <div className="absolute -left-20 top-24 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute right-0 top-12 h-64 w-64 rounded-full bg-orange-300/20 blur-3xl" />

      <div className="grid gap-6 p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">
            <Sparkles className="h-4 w-4" />
            Modern Simba landing page
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Shop a faster, brighter Simba Store with a flowing marketplace feel.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100/90 sm:text-lg">
            Explore curated deals, discover fresh essentials, and move from browsing to checkout with a storefront that feels smoother, bolder, and more alive.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="action-button">
              Shop products
            </Link>
            <Link href="/signup" className="ghost-button border-white/20 bg-white/10 text-white hover:border-white/30 hover:bg-white/15 hover:text-white">
              Create account
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-sm text-sky-100">Fast discovery</p>
              <p className="mt-2 text-2xl font-black">789+</p>
              <p className="text-sm text-slate-100/80">real catalog items</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-sm text-sky-100">Built for mobile</p>
              <p className="mt-2 text-2xl font-black">Smooth</p>
              <p className="text-sm text-slate-100/80">responsive shopping flow</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <p className="text-sm text-sky-100">Checkout ready</p>
              <p className="mt-2 text-2xl font-black">MTN</p>
              <p className="text-sm text-slate-100/80">Mobile Money supported</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 grid gap-4">
          <div className="rounded-[1.75rem] border border-white/15 bg-slate-950/25 p-6 shadow-xl backdrop-blur">
            <BadgePercent className="h-6 w-6 text-orange-200" />
            <h2 className="mt-4 text-2xl font-black tracking-tight">Deals worth opening first</h2>
            <p className="mt-2 text-sm leading-6 text-slate-100/80">
              Daily savings, lightning-style promotions, and clear pricing in RWF.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur">
              <Truck className="h-6 w-6 text-sky-100" />
              <p className="mt-3 text-lg font-bold">Fast delivery</p>
              <p className="mt-1 text-sm text-slate-100/80">Built for quick shopping and checkout.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur">
              <ShieldCheck className="h-6 w-6 text-emerald-200" />
              <p className="mt-3 text-lg font-bold">Trusted layout</p>
              <p className="mt-1 text-sm text-slate-100/80">Strong card hierarchy, filters, and reviews.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="wave-divider text-slate-100 dark:text-slate-950">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="h-20 w-full">
          <path
            fill="currentColor"
            d="M0,96L48,101.3C96,107,192,117,288,112C384,107,480,85,576,69.3C672,53,768,43,864,58.7C960,75,1056,117,1152,128C1248,139,1344,117,1392,106.7L1440,96L1440,160L1392,160C1344,160,1248,160,1152,160C1056,160,960,160,864,160C768,160,672,160,576,160C480,160,384,160,288,160C192,160,96,160,48,160L0,160Z"
          />
        </svg>
      </div>
    </section>
  );
}
