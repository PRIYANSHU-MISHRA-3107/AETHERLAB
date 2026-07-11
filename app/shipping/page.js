import Link from "next/link";
import { SHIPPING_FLAT } from "@/lib/constants";
import { formatPrice } from "@/lib/formatPrice";

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-16 max-w-3xl mx-auto">
      <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-8">
        Shipping & Returns
      </h1>
      <div className="space-y-4 text-white/70 text-sm leading-relaxed">
        <p>Standard shipping: {formatPrice(SHIPPING_FLAT)} flat rate across India.</p>
        <p>Orders ship within 2–4 business days. Tracking shared by email when available.</p>
        <p>Returns accepted within 14 days for unworn items in original packaging.</p>
      </div>
      <Link href="/" className="inline-block mt-10 text-[10px] font-black uppercase text-[#52FBF7]">
        ← Home
      </Link>
    </div>
  );
}
