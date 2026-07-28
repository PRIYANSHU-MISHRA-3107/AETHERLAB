import { DBCONNECTION } from "@/lib/dbConnection";
import Product from "@/Models/Product";
import { shoesData } from "@/data/catalogSeedData";
import { enrichProduct, filterAndSortProducts } from "@/lib/productHelpers";

let catalogCache = null;
let catalogCacheAt = 0;
const CACHE_TTL_MS = 60_000;

function normalizeDbProduct(doc) {
  const obj = doc.toObject ? doc.toObject() : doc;
  return enrichProduct({
    ...obj,
    id: obj.legacyId?.toString() || obj._id?.toString(),
    _id: obj._id?.toString(),
    legacyId: obj.legacyId,
  });
}

export function getStaticProducts() {
  return shoesData.map(enrichProduct);
}

/** Merge DB catalog with static seed data (DB wins on same slug) */
function mergeCatalog(dbProducts, staticProducts) {
  const bySlug = new Map();
  for (const p of staticProducts) {
    if (p.slug) bySlug.set(p.slug, p);
  }
  for (const p of dbProducts) {
    if (p.slug) bySlug.set(p.slug, p);
  }
  return Array.from(bySlug.values());
}

async function loadFullCatalog() {
  const now = Date.now();
  if (catalogCache && now - catalogCacheAt < CACHE_TTL_MS) {
    return catalogCache;
  }

  const staticProducts = getStaticProducts();

  try {
    await DBCONNECTION();
    const docs = await Product.find()
      .lean()
      .maxTimeMS(8000)
      .exec();

    const dbProducts = docs.map(normalizeDbProduct);
    catalogCache = mergeCatalog(dbProducts, staticProducts);
  } catch (err) {
    console.warn("[catalog] Mongo unavailable, using static data:", err.message);
    catalogCache = staticProducts;
  }

  catalogCacheAt = now;
  return catalogCache;
}

export function invalidateCatalogCache() {
  catalogCache = null;
  catalogCacheAt = 0;
}

export async function getProducts(filters = {}) {
  const catalog = await loadFullCatalog();
  return filterAndSortProducts(catalog, filters);
}

export async function getProductBySlug(slug) {
  const catalog = await loadFullCatalog();
  return catalog.find((p) => p.slug === slug) || null;
}
