"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";

export function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("query") ?? "");
  const { t } = useLanguage();

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

    if (query.trim()) {
      params.set("query", query.trim());
    } else {
      params.delete("query");
    }

    router.push(`/products?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full items-center gap-2 rounded-2xl bg-white p-2 shadow-lg">
      <Search className="ml-2 h-5 w-5 text-slate-400" />
      <input
        className="h-10 flex-1 bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
        placeholder={t.searchPlaceholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button type="submit" className="action-button px-5 py-2.5">
        {t.search}
      </button>
    </form>
  );
}
