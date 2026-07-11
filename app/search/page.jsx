"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ProductImage from "@/Components/ProductImage";
import { formatPrice } from "@/lib/formatPrice";

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams({ search: q });
    fetch(`/api/products?${params}`)
      .then((r) => r.json())
      .then((res) => {
        if (res.success) setProducts(res.data);
      })
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-16">
      <Link href="/collection" className="text-[10px] font-black uppercase text-white/40 hover:text-[#52FBF7]">
        ← Collection
      </Link>
      <h1 className="text-3xl font-black italic uppercase mt-8 mb-2">
        Search {q ? `"${q}"` : ""}
      </h1>
      <p className="text-[10px] text-white/40 uppercase tracking-widest mb-10">
        {loading ? "Searching..." : `${products.length} results`}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl">
        {products.map((shoe) => (
          <Link
            key={shoe.id || shoe.slug}
            href={`/products/${shoe.slug}`}
            className="bg-[#0A0A0A] border border-white/5 p-4 hover:border-[#52FBF7]/30 transition-colors"
          >
            <div className="relative aspect-square mb-4">
              <ProductImage src={shoe.image} alt={shoe.name} fill />
            </div>
            <h3 className="font-black uppercase text-sm">{shoe.name}</h3>
            <p className="text-[#52FBF7] font-black mt-2">{formatPrice(shoe.price)}</p>
          </Link>
        ))}
      </div>

      {!loading && products.length === 0 && (
        <p className="text-white/40 text-sm">No products match your search.</p>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050505]" />}>
      <SearchResults />
    </Suspense>
  );
}
