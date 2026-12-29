import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About · RAMpeptides",
  description:
    "Premium topical cosmetic serums designed for hydration, firming, and rejuvenation.",
};

export default function AboutPage() {
  return (
    <>
      <section className="px-6 lg:px-10">
      <div className="max-w-3xl mx-auto py-20 md:py-28">
        <p className="uppercase tracking-[0.22em] text-[10px] text-[var(--muted)] mb-4">
          About
        </p>
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.02]">
          Beauty starts with self-care.
        </h1>
        <p className="mt-8 text-base md:text-lg text-[var(--muted)] leading-relaxed">
          RAMpeptides formulates premium, small-batch cosmetic serums designed to help you look and feel your best. We believe that effective skincare shouldn't be complicated.
        </p>

        <div className="mt-16 space-y-12">
          <div>
            <p className="uppercase tracking-[0.22em] text-[10px] text-[var(--muted)] mb-3">
              Our philosophy
            </p>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-5">
              Targeted. Effective. Premium.
            </h2>
            <p className="text-base text-[var(--muted)] leading-relaxed">
              We focus on doing one thing exceptionally well: creating targeted topical formulations using clinically studied cosmetic ingredients like Niacinamide, Hyaluronic Acid, and advanced firming peptides (SNAP-8 and Matrixyl).
            </p>
            <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
              Instead of overwhelming you with a massive catalog of single-ingredient drops, we blend the most effective components into elegant, all-in-one daily serums.
            </p>
          </div>

          <div>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-5">
              Why a small catalog.
            </h2>
            <p className="text-base text-[var(--muted)] leading-relaxed">
              Most skincare brands carry dozens of products to force you into complex, multi-step routines. We take the opposite approach. Our catalog is intentionally limited to our flagship formulations, replacing the clutter in your bathroom cabinet with a single, powerful daily driver.
            </p>
          </div>

          <div>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-5">
              Transparent pricing.
            </h2>
            <p className="text-base text-[var(--muted)] leading-relaxed">
              Premium skincare doesn't have to mean aggressive markups. Our prices are listed openly, reflecting the high-grade raw ingredients and careful formulation process.
            </p>
          </div>

          <div className="border-t border-[var(--border)] pt-12">
            <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-5">
              Loving yourself starts today.
            </h2>
            <p className="text-base text-[var(--muted)] leading-relaxed">
              Our formulations are designed to bring out your natural glow. The serum your face longs for, and the love you deserve.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-block text-sm underline underline-offset-4 hover:text-[var(--muted)]"
            >
              Shop the catalog →
            </Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
