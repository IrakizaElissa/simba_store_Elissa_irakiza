export function ProductGallery({ product }) {
  const gallery = [product.image, ...product.gallery];

  return (
    <div className="grid gap-4">
      <div className="overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-950">
        <img src={gallery[0]} alt={product.name} className="h-[420px] w-full object-cover" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {gallery.slice(0, 4).map((image, index) => (
          <div key={`${product.id}-${index}`} className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-950">
            <img src={image} alt={`${product.name} view ${index + 1}`} className="h-24 w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
