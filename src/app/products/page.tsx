import type { Metadata } from "next";
import { catalog, isExtrasProduct } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Products · RAMpeptides",
  description:
    "Premium cosmetic skin serums for hydration and rejuvenation.",
};

export default function ProductsPage() {
  const mainCatalog = catalog.filter((p) => !isExtrasProduct(p.slug));

  return (
    <>
      <section className="px-6 lg:px-10">
        <div className="max-w-7xl mx-auto pt-16 md:pt-24">
          <div className="rounded-xl overflow-hidden border border-[var(--border)] max-w-4xl mx-auto bg-black">
            <video
              src="/juvenis-8-360.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-10">
        <div className="max-w-7xl mx-auto py-16 md:py-24">
          <p className="uppercase tracking-[0.22em] text-[10px] text-[var(--muted)] mb-4">
            Catalog
          </p>
          <h1 className="font-display text-5xl md:text-7xl tracking-[-0.03em] mb-6">
            Shop.
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-[var(--muted)] leading-relaxed mb-16">
            Premium skincare and cosmetic topical serums formulated for daily rejuvenation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {mainCatalog.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
