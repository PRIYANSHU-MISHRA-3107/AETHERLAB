import { DBCONNECTION } from "@/lib/DbConnection";
import Newsletter from "@/Models/Newsletter";

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, error: "Valid email required" },
        { status: 400 }
      );
    }

    await DBCONNECTION();
    await Newsletter.create({ email: email.trim().toLowerCase() });

    return Response.json({ success: true, message: "Subscribed" });
  } catch (error) {
    if (error.code === 11000) {
      return Response.json({ success: true, message: "Already subscribed" });
    }
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
