"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useCart } from "@/Context/CartContext";
import { formatPrice } from "@/lib/formatPrice";
import { SHIPPING_FLAT, TAX_RATE } from "@/lib/constants";
import ProductImage from "@/Components/ProductImage";

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useUser();
  const { cart, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    phone: "",
  });

  const shipping = cart.length ? SHIPPING_FLAT : 0;
  const tax = Math.round(totalPrice * TAX_RATE);
  const total = totalPrice + shipping + tax;

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart.length) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item.id,
            slug: item.slug,
            name: item.name,
            brand: item.brand,
            image: item.image,
            price: item.price,
            quantity: item.quantity,
            size: item.size,
            color: item.color,
          })),
          shippingAddress: form,
          subtotal: totalPrice,
          shipping,
          tax,
          total,
          userEmail: user?.primaryEmailAddress?.emailAddress,
          paymentMethod: "card",
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Checkout failed");

      clearCart();
      router.push(`/orders/${data.data._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center gap-4">
        <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Cart is empty</p>
        <Link href="/collection" className="text-[#52FBF7] text-[10px] font-black uppercase">
          Shop collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-16">
      <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-10">Checkout</h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#52FBF7] mb-4">
            Shipping
          </h2>
          {["fullName", "line1", "line2", "city", "state", "postalCode", "phone"].map((field) => (
            <input
              key={field}
              name={field}
              required={field !== "line2"}
              value={form[field]}
              onChange={handleChange}
              placeholder={field.replace(/([A-Z])/g, " $1")}
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-lg px-4 py-3 text-sm capitalize"
            />
          ))}
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#52FBF7] text-black font-black text-[11px] uppercase tracking-[0.3em] rounded-xl disabled:opacity-50"
          >
            {loading ? "Processing..." : `Place order — ${formatPrice(total)}`}
          </button>
          <p className="text-[8px] text-white/30 text-center uppercase tracking-widest">
            Demo checkout — no live payment. Connect Stripe in production.
          </p>
        </form>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Order summary</h2>
          {cart.map((item) => (
            <div key={item.lineKey} className="flex gap-4">
              <div className="relative w-16 h-16 bg-white/5 rounded-lg overflow-hidden flex-shrink-0">
                <ProductImage src={item.image} alt={item.name} fill />
              </div>
              <div className="flex-1 text-sm">
                <p className="font-black uppercase">{item.name}</p>
                <p className="text-white/40 text-[10px]">
                  Size {item.size} · {item.color} · Qty {item.quantity}
                </p>
                <p className="text-[#52FBF7] font-bold">{formatPrice(item.price * item.quantity)}</p>
              </div>
            </div>
          ))}
          <div className="border-t border-white/10 pt-4 space-y-2 text-[10px] font-black uppercase tracking-widest">
            <div className="flex justify-between text-white/50">
              <span>Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-white/50">
              <span>Shipping</span>
              <span>{formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-white/50">
              <span>GST (18%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between text-[#52FBF7] text-base">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
