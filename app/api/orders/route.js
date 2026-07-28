import { auth } from "@clerk/nextjs/server";
import { DBCONNECTION } from "@/lib/dbConnection";
import Order from "@/Models/Order";
import Product from "@/Models/Product";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return Response.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    await DBCONNECTION();
    const orders = await Order.find({ userId }).sort({ createdAt: -1 }).lean();

    return Response.json({ success: true, data: orders });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return Response.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { items, shippingAddress, subtotal, shipping, tax, total, userEmail } = body;

    if (!items?.length) {
      return Response.json(
        { success: false, error: "Cart is empty" },
        { status: 400 }
      );
    }

    await DBCONNECTION();

    try {
      for (const item of items) {
        const product = await Product.findOne({
          $or: [{ legacyId: Number(item.id) }, { slug: item.slug }],
        });
        if (product && product.stock < item.quantity) {
          return Response.json(
            { success: false, error: `Insufficient stock for ${item.name}` },
            { status: 400 }
          );
        }
        if (product) {
          product.stock = Math.max(0, product.stock - item.quantity);
          await product.save();
        }
      }
    } catch {
      // Stock update optional when DB empty
    }

    const order = await Order.create({
      userId,
      userEmail,
      items,
      subtotal,
      shipping,
      tax,
      total,
      shippingAddress,
      status: "paid",
      paymentMethod: body.paymentMethod || "card",
    });

    return Response.json({ success: true, data: order });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
