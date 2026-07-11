export function slugify(name) {
  return String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Map sidebar / display names to catalog brand slugs */
export function normalizeBrandFilter(brand) {
  if (!brand || brand.toLowerCase() === "all") return "all";
  const key = brand.toLowerCase().trim();
  const aliases = {
    nike: "nike",
    adidas: "adidas",
    puma: "puma",
    asics: "asics",
    oakley: "oakley",
    "new balance": "newbalance",
    newbalance: "newbalance",
    "under armour": "underarmour",
    underarmour: "underarmour",
  };
  return aliases[key] || key.replace(/\s+/g, "");
}

export const DEFAULT_PRODUCT_IMAGE = "/shoes/nike-1.png";

/** next/image requires leading / or absolute http(s) URL */
export function normalizeImageSrc(src) {
  if (!src || typeof src !== "string") return DEFAULT_PRODUCT_IMAGE;
  const trimmed = src.trim();
  if (!trimmed) return DEFAULT_PRODUCT_IMAGE;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  if (trimmed.startsWith("/")) return trimmed;
  if (trimmed.startsWith("public/")) return `/${trimmed.slice(7)}`;
  return `/${trimmed.replace(/^\.\//, "")}`;
}

const IMAGE_POOL = [
  "/shoes/nike-1.png",
  "/shoes/nike-2.png",
  "/shoes/nike-3.png",
  "/shoes/nike-4.png",
  "/shoes/nike-5.png",
  "/shoes/nike-6.png",
  "/shoes/adidas1.png",
  "/shoes/adidas2.png",
  "/shoes/adidas3.png",
  "/shoes/adidas4.png",
  "/shoes/adidas5.png",
  "/shoes/adidas6.png",
];

const CATEGORIES_CYCLE = ["running", "lifestyle", "basketball"];

export function enrichProduct(shoe) {
  const legacyId = shoe.legacyId ?? (Number(shoe.id) || null);
  const hasAsset = legacyId != null && legacyId <= 12;
  const poolIndex =
    legacyId != null
      ? (legacyId - 1) % IMAGE_POOL.length
      : Math.abs(slugify(shoe.name).length) % IMAGE_POOL.length;

  return {
    ...shoe,
    id: String(shoe.id ?? shoe._id ?? legacyId ?? shoe.slug),
    slug: shoe.slug || slugify(shoe.name),
    brand: normalizeBrandFilter(shoe.brand) === "all" ? shoe.brand : normalizeBrandFilter(shoe.brand),
    image: normalizeImageSrc(
      hasAsset && shoe.image ? shoe.image : shoe.image || IMAGE_POOL[poolIndex]
    ),
    images: (shoe.images?.length ? shoe.images : [shoe.image || IMAGE_POOL[poolIndex]]).map(
      normalizeImageSrc
    ),
    category: shoe.category || CATEGORIES_CYCLE[(poolIndex) % 3],
    sizes: shoe.sizes?.length ? shoe.sizes : ["7", "8", "9", "10", "11", "12"],
    colors: shoe.colors?.length ? shoe.colors : ["Onyx", "Glacier", "Signal"],
    stock: shoe.stock ?? 24,
    description:
      shoe.description ||
      `Engineered for ${shoe.brand} performance. Adaptive cushioning, breathable upper, and street-ready design for the AETHERLAB catalog.`,
    rating: shoe.rating ?? 4.5,
    reviewCount: shoe.reviewCount ?? 12,
    fitNote: shoe.fitNote || "Runs true to size. Half size up for wide feet.",
  };
}

export function getLineKey(item) {
  const id = item.id || item._id;
  return `${id}-${item.size || "default"}-${item.color || "default"}`;
}

export function filterAndSortProducts(products, { brand, category, search, minPrice, maxPrice, sort }) {
  let list = [...products];
  const brandSlug = normalizeBrandFilter(brand);

  if (brandSlug !== "all") {
    list = list.filter(
      (p) => normalizeBrandFilter(p.brand) === brandSlug
    );
  }

  if (category && category !== "all") {
    list = list.filter((p) => p.category === category);
  }

  if (search?.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.slug?.toLowerCase().includes(q)
    );
  }

  if (minPrice != null && minPrice !== "") {
    list = list.filter((p) => p.price >= Number(minPrice));
  }

  if (maxPrice != null && maxPrice !== "") {
    list = list.filter((p) => p.price <= Number(maxPrice));
  }

  switch (sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "name":
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      list.sort((a, b) => {
        const aId = Number(a.legacyId ?? a.id) || 0;
        const bId = Number(b.legacyId ?? b.id) || 0;
        return aId - bId;
      });
  }

  return list;
}
