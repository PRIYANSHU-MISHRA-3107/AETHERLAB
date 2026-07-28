import { DBCONNECTION } from "@/lib/dbConnection";
import Product from "@/Models/Product";
import { getProducts, invalidateCatalogCache } from "@/lib/getProducts";
import {
  enrichProduct,
  slugify,
  normalizeBrandFilter,
  normalizeImageSrc,
} from "@/lib/productHelpers";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const filters = {
      brand: searchParams.get("brand") || "all",
      category: searchParams.get("category") || "all",
      search: searchParams.get("search") || "",
      minPrice: searchParams.get("minPrice"),
      maxPrice: searchParams.get("maxPrice"),
      sort: searchParams.get("sort") || "newest",
    };

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit")) || 12));
    const all = await getProducts(filters);
    const start = (page - 1) * limit;
    const data = all.slice(start, start + limit);

    return Response.json({
      success: true,
      data,
      total: all.length,
      page,
      limit,
    });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await DBCONNECTION();
    const body = await req.json();

    if (!body.name?.trim()) {
      return Response.json(
        { success: false, error: "Product name is required" },
        { status: 400 }
      );
    }
    if (!body.brand?.trim()) {
      return Response.json(
        { success: false, error: "Brand is required (e.g. nike, adidas)" },
        { status: 400 }
      );
    }
    if (body.price == null || Number.isNaN(Number(body.price))) {
      return Response.json(
        { success: false, error: "Valid price is required" },
        { status: 400 }
      );
    }

    const enriched = enrichProduct({
      ...body,
      brand: normalizeBrandFilter(body.brand || ""),
    });

    let slug = enriched.slug || slugify(enriched.name);
    const existing = await Product.findOne({ slug }).lean();
    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }

    const created = await Product.create({
      name: enriched.name,
      slug,
      brand: enriched.brand,
      price: enriched.price,
      image: normalizeImageSrc(body.image || enriched.image),
      images: (enriched.images || []).map(normalizeImageSrc),
      description: enriched.description,
      category: enriched.category,
      sizes: enriched.sizes,
      colors: enriched.colors,
      stock: enriched.stock,
      rating: enriched.rating,
      reviewCount: enriched.reviewCount,
      fitNote: enriched.fitNote,
      legacyId: body.id ? Number(body.id) : undefined,
    });

    invalidateCatalogCache();

    return Response.json({ success: true, data: created });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
