"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";

export function ProductGallery({ product }) {
  const gallery = [product.image, ...product.gallery];
  const [activeImage, setActiveImage] = useState(gallery[0]);
  const { t } = useLanguage();

  return (
    <div className="grid gap-4">
      <div className="overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-950">
        <img src={activeImage} alt={product.name} className="h-[420px] w-full object-cover" />
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-300">{t.tapImageToInspect}</p>
      <div className="grid grid-cols-4 gap-3">
        {gallery.slice(0, 4).map((image, index) => (
          <button
            key={`${product.id}-${index}`}
            type="button"
            onClick={() => setActiveImage(image)}
            className={`overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-950 ${activeImage === image ? "ring-2 ring-orange-500" : ""}`}
            aria-label={`${t.choosePhoto} ${index + 1}`}
          >
            <img src={image} alt={`${product.name} view ${index + 1}`} className="h-24 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
