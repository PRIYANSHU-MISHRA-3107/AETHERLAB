"use client";

import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Package, Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/Context/WishlistContext";

export default function AccountPage() {
  const { wishlistCount } = useWishlist();

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-16">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-3xl font-black italic uppercase tracking-tighter">Account</h1>
          <UserButton afterSignOutUrl="/" />
        </div>

        <nav className="space-y-4">
          <Link
            href="/account/orders"
            className="flex items-center gap-4 p-6 bg-[#0A0A0A] border border-white/10 rounded-xl hover:border-[#52FBF7]/30"
          >
            <Package className="text-[#52FBF7]" />
            <span className="font-black uppercase text-[11px] tracking-widest">Order history</span>
          </Link>
          <Link
            href="/collection"
            className="flex items-center gap-4 p-6 bg-[#0A0A0A] border border-white/10 rounded-xl hover:border-[#52FBF7]/30"
          >
            <ShoppingBag className="text-[#52FBF7]" />
            <span className="font-black uppercase text-[11px] tracking-widest">Continue shopping</span>
          </Link>
          <div className="flex items-center gap-4 p-6 bg-[#0A0A0A] border border-white/10 rounded-xl">
            <Heart className="text-[#52FBF7]" />
            <span className="font-black uppercase text-[11px] tracking-widest">
              Wishlist ({wishlistCount} items)
            </span>
          </div>
        </nav>
      </div>
    </div>
  );
}
