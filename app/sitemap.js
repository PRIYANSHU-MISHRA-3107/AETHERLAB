import { getStaticProducts } from "@/lib/getProducts";

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const products = getStaticProducts();

  const routes = [
    "",
    "/collection",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/shipping",
    "/search",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const productRoutes = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...routes, ...productRoutes];
}
