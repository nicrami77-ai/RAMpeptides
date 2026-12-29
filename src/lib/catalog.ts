export type Product = {
  slug: string;
  name: string;
  strength: string;
  category: "Peptide" | "Topical" | "Solution" | "Accessory";
  form: "Vial" | "Topical" | "Bottle" | "Case" | "Accessory";
  priceUsd: number;
  tagline: string;
  description: string;
  blend?: { name: string; amount: string }[];
  /** Optional laboratory handling notes for multi-vial kits. Research use only. */
  labProtocol?: {
    title: string;
    steps: string[];
    notice?: string;
  };
  image: string;
  /** How the product photo fills the 4:5 frame. Default cover. Use contain for wide multi-vial kit shots. */
  imageFit?: "cover" | "contain";
  specs: {
    purity: string;
    form: string;
    storage: string;
    notice: string;
    /** Optional override for the blurb under the Specifications heading. */
    intro?: string;
  };
  coaUrl?: string;
  verificationKey?: string;
  comingSoon?: boolean;
  outOfStock?: boolean;
  stockStatus?: string;
  hideFromCatalog?: boolean;
  options?: { label: string; slug: string }[];
};

const NOTICE = "This cosmetic product is intended for topical use only.";

export const FULL_RESEARCH_DISCLAIMER =
  "This product is a cosmetic topical serum formulated for skincare applications. It is not intended to diagnose, treat, cure, or prevent any disease. For external use only. Avoid contact with eyes. If irritation occurs, discontinue use and consult a professional.";

export const catalog: Product[] = [
  {
    slug: "juvenis-8",
    name: "Juvenis-8",
    strength: "30mL",
    category: "Topical",
    form: "Topical",
    priceUsd: 60,
    tagline: "Premium topical cosmetic skin serum. Hydration, firming, and rejuvenation.",
    description:
      "Juvenis-8 is a premium topical cosmetic skin serum formulated with Niacinamide, Hyaluronic Acid, SNAP-8, Matrixyl, and GHK-Cu. It promotes skin firming, collagen rebuilding, and hydration to improve uneven tone and texture. Supplied in a 30mL dropper bottle. For external cosmetic use only.",
    image: "/products/juvenis-8.jpg",
    specs: {
      purity: "Cosmetic Grade Serum",
      form: "Topical Serum (30mL)",
      storage: "Store upright at room temperature, shielded from direct sunlight.",
      notice: "For external use only.",
      intro: "A premium topical blend designed for daily skincare routines."
    },
  }
];

export const EXTRAS_SLUGS = [] as const;

export function isExtrasProduct(slug: string): boolean {
  return false;
}

export const CATALOG_GROUPS = [
  {
    id: "skincare",
    title: "Premium Skincare",
    blurb: "Our flagship topical formulations for hydration and rejuvenation.",
    slugs: ["juvenis-8"],
  }
];

export function getCatalogGroups(products: Product[] = catalog) {
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const used = new Set<string>();
  const groups = CATALOG_GROUPS.map((g) => {
    const items = g.slugs
      .map((slug) => bySlug.get(slug))
      .filter((p): p is Product => Boolean(p));
    items.forEach((p) => used.add(p.slug));
    return { ...g, products: items };
  }).filter((g) => g.products.length > 0);
  return groups;
}

export function getProduct(slug: string): Product | undefined {
  return catalog.find((p) => p.slug === slug);
}
