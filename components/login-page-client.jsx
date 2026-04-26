"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import { useSession } from "@/components/providers/session-provider";

export function LoginPageClient() {
  const { t } = useLanguage();
  const { login } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("buyer@simba.rw");
  const [password, setPassword] = useState("buyer123");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const user = await login({ email, password });
      router.push(searchParams.get("redirect") ?? getRoleHome(user.role));
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="pb-16">
      <div className="page-shell flex min-h-[70vh] items-center justify-center pt-6">
        <section className="surface-card w-full max-w-md p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.account}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">{t.signIn}</h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.welcomeBack}</p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-300">
            {t.demoUsers}: owner/admin/rep/buyer at `simba.rw` {t.withPasswords} `owner123`, `admin123`, `rep123`, `buyer123`.
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <input className="input-base" type="email" placeholder={t.emailAddress} value={email} onChange={(event) => setEmail(event.target.value)} />
            <input className="input-base" type="password" placeholder={t.password} value={password} onChange={(event) => setPassword(event.target.value)} />
            <button type="submit" className="action-button w-full">
              {t.login}
            </button>
            {error ? <p className="text-sm text-red-500">{error}</p> : null}
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-300">
            {t.newCustomer}{" "}
            <Link href="/signup" className="font-semibold text-orange-500">
              {t.createAccount}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

function getRoleHome(role) {
  if (role === "owner") return "/owner";
  if (role === "admin") return "/admin";
  if (role === "representative") return "/representative";
  return "/buyer";
}
