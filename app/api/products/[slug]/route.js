import { DBCONNECTION } from "@/lib/dbConnection";
import Product from "@/Models/Product";
import { getProductBySlug, invalidateCatalogCache } from "@/lib/getProducts";

export async function GET(_req, { params }) {
  try {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
      return Response.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    return Response.json({ success: true, data: product });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(_req, { params }) {
  try {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product?._id) {
      return Response.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    await DBCONNECTION();
    const result = await Product.deleteOne({ _id: product._id });

    if (result.deletedCount === 0) {
      return Response.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    invalidateCatalogCache();
    return Response.json({ success: true, message: "Product deleted" });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
