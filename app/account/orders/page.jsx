"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/formatPrice";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((res) => {
        if (res.success) setOrders(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-16">
      <Link href="/account" className="text-[10px] font-black uppercase text-white/40 hover:text-[#52FBF7]">
        ← Account
      </Link>
      <h1 className="text-3xl font-black italic uppercase mt-8 mb-10">Orders</h1>

      {loading && (
        <p className="text-[10px] text-white/40 uppercase tracking-widest">Loading...</p>
      )}

      <div className="max-w-3xl space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6"
          >
            <div className="flex justify-between mb-4">
              <span className="text-[10px] font-mono text-[#52FBF7]">#{order._id?.slice(-8)}</span>
              <span className="text-[10px] uppercase font-bold text-white/40">{order.status}</span>
            </div>
            <p className="text-sm text-white/60 mb-2">
              {order.items?.length} item(s) · {formatPrice(order.total)}
            </p>
            <p className="text-[9px] text-white/30">
              {order.createdAt && new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {!loading && orders.length === 0 && (
        <p className="text-white/40 text-sm">No orders yet.</p>
      )}
    </div>
  );
}
