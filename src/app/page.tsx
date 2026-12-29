import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 lg:px-10 pt-10 md:pt-16 pb-10">
        <div className="relative max-w-7xl mx-auto rounded-xl overflow-hidden border border-[var(--border)] text-white bg-black">
          <div className="absolute inset-0 z-0">
            <video
              src="/timeless-clocks-bg.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="relative z-10 py-24 md:py-32 flex flex-col items-center text-center">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-[-0.03em] leading-[0.95] drop-shadow-md">
              Timeless
              <br />
              Skincare.
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-lg text-white/90 leading-relaxed drop-shadow px-6">
              Premium topical serums for hydration, firming, and rejuvenation.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-5">
              <Link
                href="/products/juvenis-8"
                className="bg-white text-black uppercase tracking-[0.18em] text-xs font-semibold px-7 py-3.5 rounded-full hover:bg-white/90 transition-colors"
              >
                Shop Juvenis-8
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-t border-[var(--border)] px-6 lg:px-10">
        <div className="max-w-7xl mx-auto py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-10">
          {[
            {
              n: "01",
              h: "Premium Ingredients",
              p: "Formulated with Niacinamide, Hyaluronic Acid, SNAP-8, and Matrixyl to restore youthful texture.",
            },
            {
              n: "02",
              h: "Deep Hydration",
              p: "A moisture-locking formula that provides all-day hydration for a radiant glow.",
            },
            {
              n: "03",
              h: "Firming Action",
              p: "Advanced cosmetic peptides work to visibly firm and smooth fine lines.",
            },
            {
              n: "04",
              h: "Simple Routine",
              p: "A single, elegant serum designed to replace complex multi-step skincare routines.",
            },
          ].map((v) => (
            <div key={v.n}>
              <p className="uppercase tracking-[0.28em] text-[10px] text-[var(--muted)] mb-4">
                {v.n}
              </p>
              <h3 className="font-display text-2xl md:text-3xl tracking-tight mb-3">
                {v.h}
              </h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {v.p}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Video Loop */}
      <section className="px-6 lg:px-10 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-xl overflow-hidden border border-[var(--border)] max-w-4xl mx-auto bg-[#dcdcd8]">
            <video
              src="/juvenis-8-application.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Featured catalog */}
      <section className="border-t border-[var(--border)] px-6 lg:px-10">
        <div className="max-w-7xl mx-auto py-20 md:py-28 text-center flex flex-col items-center">
          <p className="uppercase tracking-[0.22em] text-[10px] text-[var(--muted)] mb-3">
            Flagship
          </p>
          <h2 className="font-display text-4xl md:text-5xl tracking-[-0.03em] mb-10">
            Juvenis-8 Serum.
          </h2>
          <Link
            href="/products"
            className="inline-block bg-[var(--foreground)] text-[var(--background)] uppercase tracking-[0.18em] text-xs font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-opacity"
          >
            View Shop
          </Link>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[var(--border)] px-6 lg:px-10">
        <div className="max-w-3xl mx-auto py-24 md:py-32 text-center">
          <h2 className="font-display text-4xl md:text-5xl tracking-[-0.03em] mb-6">
            Questions?
          </h2>
          <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed mb-10">
            Reach out directly for skincare routine advice and product questions.
          </p>
          <div className="mt-8 max-w-md mx-auto">
            <Link
              href="/contact"
              className="inline-block bg-[var(--foreground)] text-[var(--background)] uppercase tracking-[0.18em] text-xs font-semibold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
