"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Heart, Ruler } from "lucide-react";
import ProductImage from "@/Components/ProductImage";
import ProductReviews from "@/Components/ProductReviews";
import SizeGuide from "@/Components/SizeGuide";
import { useCart } from "@/Context/CartContext";
import { useWishlist } from "@/Context/WishlistContext";
import { formatPrice } from "@/lib/formatPrice";

export default function ProductPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [error, setError] = useState("");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then((res) => {
        if (res.success) {
          setProduct(res.data);
          setColor(res.data.colors?.[0] || "Onyx");
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAdd = () => {
    if (!size) {
      setError("Please select a size");
      return;
    }
    const result = addToCart(product, { size, color });
    if (result?.ok) {
      setError("");
      router.push("/cart");
    } else {
      setError(result?.error || "Could not add to cart");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white/40 text-[10px] font-black uppercase tracking-widest">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-4 text-white">
        <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Product not found</p>
        <Link href="/collection" className="text-[#52FBF7] text-[10px] font-black uppercase">
          Back to catalog
        </Link>
      </div>
    );
  }

  const inStock = (product.stock ?? 0) > 0;

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-16">
      <Link
        href="/collection"
        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-[#52FBF7] mb-10"
      >
        <ArrowLeft size={14} /> Back to catalog
      </Link>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="relative aspect-square bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden">
          <ProductImage src={product.image} alt={product.name} fill className="p-8" priority />
        </div>

        <div className="space-y-6">
          <p className="text-[10px] font-mono text-[#52FBF7] uppercase tracking-[0.4em]">{product.brand}</p>
          <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">{product.name}</h1>
          <p className="text-2xl font-black text-[#52FBF7]">{formatPrice(product.price)}</p>
          <p className="text-sm text-white/60 leading-relaxed">{product.description}</p>
          <p className="text-[10px] text-white/40 uppercase tracking-widest">{product.fitNote}</p>

          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-black uppercase tracking-widest">Size (US)</span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="flex items-center gap-1 text-[10px] text-[#52FBF7] uppercase font-bold"
              >
                <Ruler size={12} /> Size guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(product.sizes || []).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-w-[48px] py-2 px-3 text-[10px] font-black border rounded-lg transition-colors ${
                    size === s
                      ? "bg-[#52FBF7] text-black border-[#52FBF7]"
                      : "border-white/20 hover:border-[#52FBF7]/50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-black uppercase tracking-widest block mb-3">Color</span>
            <div className="flex flex-wrap gap-2">
              {(product.colors || []).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`py-2 px-4 text-[10px] font-black border rounded-lg ${
                    color === c
                      ? "bg-white text-black border-white"
                      : "border-white/20 hover:border-white/50"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={handleAdd}
              disabled={!inStock}
              className="flex-1 py-4 bg-[#52FBF7] text-black font-black text-[11px] uppercase tracking-[0.3em] rounded-xl hover:opacity-90 disabled:opacity-40"
            >
              {inStock ? "Add to cart" : "Out of stock"}
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="p-4 border border-white/20 rounded-xl hover:border-[#52FBF7]"
              aria-label="Toggle wishlist"
            >
              <Heart
                size={20}
                className={isInWishlist(product) ? "fill-[#52FBF7] text-[#52FBF7]" : ""}
              />
            </button>
          </div>

          <p className="text-[9px] text-white/30 uppercase">
            {inStock ? `${product.stock} units in stock` : "Notify when restocked — coming soon"}
          </p>

          <ProductReviews rating={product.rating} reviewCount={product.reviewCount} />
        </div>
      </div>

      <SizeGuide open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
}
