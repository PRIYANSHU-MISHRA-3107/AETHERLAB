import { DBCONNECTION } from "@/lib/dbConnection";
import Product from "@/Models/Product";
import { shoesData } from "@/data/catalogSeedData";
import { enrichProduct } from "@/lib/productHelpers";
import { invalidateCatalogCache } from "@/lib/getProducts";

export async function POST() {
  try {
    await DBCONNECTION();

    const existing = await Product.countDocuments();
    if (existing > 0) {
      return Response.json({
        success: true,
        message: "Catalog already seeded",
        count: existing,
      });
    }

    const docs = shoesData.map((shoe) => {
      const enriched = enrichProduct(shoe);
      return {
        name: enriched.name,
        slug: enriched.slug,
        brand: enriched.brand,
        price: enriched.price,
        image: enriched.image,
        images: enriched.images,
        description: enriched.description,
        category: enriched.category,
        sizes: enriched.sizes,
        colors: enriched.colors,
        stock: enriched.stock,
        rating: enriched.rating,
        reviewCount: enriched.reviewCount,
        fitNote: enriched.fitNote,
        legacyId: shoe.id,
      };
    });

    await Product.insertMany(docs);
    invalidateCatalogCache();

    return Response.json({
      success: true,
      message: "Seeded catalog",
      count: docs.length,
    });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
