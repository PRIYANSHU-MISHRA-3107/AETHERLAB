import { DBCONNECTION } from "@/lib/DbConnection";
import Contact from "@/Models/Contact";

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return Response.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    await DBCONNECTION();
    await Contact.create({ name: name.trim(), email: email.trim(), message: message.trim() });

    return Response.json({ success: true, message: "Message received" });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
