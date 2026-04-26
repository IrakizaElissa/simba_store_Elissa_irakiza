import { useLanguage } from "@/components/providers/language-provider";

export function QuantityControl({ quantity, onDecrease, onIncrease, disabled = false }) {
  const { t } = useLanguage();

  return (
    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" aria-label={t.quantity}>
      <button type="button" onClick={onDecrease} className="px-3 py-2 text-lg font-bold disabled:opacity-50" disabled={disabled}>
        -
      </button>
      <span className="min-w-12 px-3 py-2 text-center font-semibold">{quantity}</span>
      <button type="button" onClick={onIncrease} className="px-3 py-2 text-lg font-bold disabled:opacity-50" disabled={disabled}>
        +
      </button>
    </div>
  );
}
