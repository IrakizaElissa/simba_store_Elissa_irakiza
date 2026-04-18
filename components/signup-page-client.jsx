"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

export function SignupPageClient() {
  const { t } = useLanguage();

  return (
    <main className="pb-16">
      <div className="page-shell flex min-h-[70vh] items-center justify-center pt-6">
        <section className="surface-card w-full max-w-md p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.joinSimba}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">{t.createAccount}</h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.signupText}</p>

          <form className="mt-8 space-y-4">
            <input className="input-base" type="text" placeholder={t.fullName} />
            <input className="input-base" type="email" placeholder="Email address" />
            <input className="input-base" type="password" placeholder="Password" />
            <button type="button" className="action-button w-full">
              {t.signUp}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-300">
            {t.alreadyHaveAccount}{" "}
            <Link href="/login" className="font-semibold text-orange-500">
              {t.login}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
