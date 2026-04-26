"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import { useSession } from "@/components/providers/session-provider";

export function SignupPageClient() {
  const { t } = useLanguage();
  const { signup } = useSession();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await signup({ name, email, password });
      router.push("/buyer");
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="pb-16">
      <div className="page-shell flex min-h-[70vh] items-center justify-center pt-6">
        <section className="surface-card w-full max-w-md p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.joinSimba}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">{t.createAccount}</h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.signupText}</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <input className="input-base" type="text" placeholder={t.fullName} value={name} onChange={(event) => setName(event.target.value)} />
            <input className="input-base" type="email" placeholder={t.emailAddress} value={email} onChange={(event) => setEmail(event.target.value)} />
            <input className="input-base" type="password" placeholder={t.password} value={password} onChange={(event) => setPassword(event.target.value)} />
            <button type="submit" className="action-button w-full">
              {t.signUp}
            </button>
            {error ? <p className="text-sm text-red-500">{error}</p> : null}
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
