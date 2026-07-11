"use client";

import React from "react";
import Link from "next/link";
import { Plus, Target, HardDrive, Share2, Activity, Heart } from "lucide-react";
import { useWishlist } from "@/Context/WishlistContext";
import { useRouter } from "next/navigation";
import ProductImage from "@/Components/ProductImage";
import { formatPrice } from "@/lib/formatPrice";

const ShoeList = ({ sellectBrand, products = [], total, page, totalPages }) => {
  const router = useRouter();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleQuickAdd = (e, shoe) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/products/${shoe.slug}`);
  };

  return (
    <div className="w-full bg-[#050505] p-4 md:p-10">
      <div className="mb-10 flex justify-between items-end border-b border-white/10 pb-6 px-4">
        <div>
          <p className="text-[10px] font-mono text-[#52FBF7] mb-2 uppercase tracking-[0.5em]">Terminal_V.04</p>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">
            {sellectBrand} <span className="text-white/20">Archive</span>
          </h1>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
            Showing {products.length} of {total ?? products.length}
            {totalPages > 1 ? ` · page ${page}/${totalPages}` : ""}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((shoe, index) => (
          <Link
            key={shoe.id || shoe.slug}
            href={`/products/${shoe.slug}`}
            className="group relative bg-[#0A0A0A] border border-white/5 p-4 transition-all duration-500 hover:border-[#52FBF7]/30"
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#52FBF7]/40 group-hover:bg-[#52FBF7] transition-colors animate-pulse" />
                <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Slot_0{index + 1}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  toggleWishlist(shoe);
                }}
                className="text-white/10 hover:text-[#52FBF7] transition-colors"
              >
                <Heart size={12} className={isInWishlist(shoe) ? "fill-[#52FBF7] text-[#52FBF7]" : ""} />
              </button>
            </div>

            <div className="relative aspect-square bg-[#0D0D0D] border border-white/5 flex items-center justify-center overflow-hidden">
              <div className="absolute top-4 left-4 opacity-10 group-hover:opacity-40 transition-opacity">
                <Target size={14} className="text-white" />
              </div>
              <ProductImage src={shoe.image} alt={shoe.name} fill className="p-4 z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#52FBF7]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-black italic uppercase tracking-tighter text-white leading-none">
                    {shoe.name}
                  </h3>
                  <p className="text-[9px] font-bold text-white/20 uppercase mt-2 tracking-[0.2em]">
                    {shoe.brand} · {shoe.category}
                  </p>
                </div>
                <span className="text-lg font-black italic text-[#52FBF7] tracking-tighter">
                  {formatPrice(shoe.price)}
                </span>
              </div>

              <div className="flex items-center gap-4 py-3 border-y border-white/5">
                <div className="flex items-center gap-2">
                  <Activity size={10} className="text-white/20" />
                  <span className="text-[7px] font-mono text-white/40 uppercase">{shoe.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <HardDrive size={10} className="text-white/20" />
                  <span className="text-[7px] font-mono text-white/40 uppercase">Stock: {shoe.stock}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => handleQuickAdd(e, shoe)}
                className="w-full h-12 bg-white/5 border border-white/10 flex items-center justify-center gap-3 transition-all opacity-40 group-hover:opacity-100 group-hover:bg-[#52FBF7] group-hover:text-black"
              >
                <Plus size={18} strokeWidth={3} />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Select size</span>
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShoeList;
