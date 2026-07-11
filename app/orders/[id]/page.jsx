"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { formatPrice } from "@/lib/formatPrice";

export default function OrderConfirmationPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-8 text-center">
      <CheckCircle size={48} className="text-[#52FBF7] mb-6" />
      <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-4">Order confirmed</h1>
      <p className="text-white/50 text-sm mb-2 max-w-md">
        Thank you for your purchase. Your order has been recorded.
      </p>
      <p className="text-[10px] font-mono text-[#52FBF7] mb-10">Order ID: {id}</p>
      <div className="flex gap-4">
        <Link
          href="/account/orders"
          className="px-6 py-3 bg-[#52FBF7] text-black text-[10px] font-black uppercase tracking-widest rounded-xl"
        >
          View orders
        </Link>
        <Link
          href="/collection"
          className="px-6 py-3 border border-white/20 text-[10px] font-black uppercase tracking-widest rounded-xl"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
