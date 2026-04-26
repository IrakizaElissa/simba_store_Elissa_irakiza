"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100">
      <Languages className="h-4 w-4" />
      <span className="text-sm font-medium">{t.language}</span>
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        className="bg-transparent text-sm outline-none"
        suppressHydrationWarning
      >
        <option value="en" className="text-slate-950">
          English
        </option>
        <option value="fr" className="text-slate-950">
          Francais
        </option>
        <option value="rw" className="text-slate-950">
          Kinyarwanda
        </option>
      </select>
    </label>
  );
}
