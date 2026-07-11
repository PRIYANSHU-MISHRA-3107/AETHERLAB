"use client";

import { Star } from "lucide-react";

export default function ProductReviews({ rating = 4.5, reviewCount = 12 }) {
  return (
    <div className="border border-white/10 rounded-xl p-6 bg-white/[0.02]">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={14}
              className={i <= Math.round(rating) ? "text-[#52FBF7] fill-[#52FBF7]" : "text-white/20"}
            />
          ))}
        </div>
        <span className="text-sm font-black">{rating}</span>
        <span className="text-[10px] text-white/40 uppercase tracking-widest">
          ({reviewCount} reviews)
        </span>
      </div>
      <div className="space-y-4 text-sm text-white/60">
        <p>
          <span className="text-white font-bold">Alex K.</span> — Perfect daily trainer. True to size.
        </p>
        <p>
          <span className="text-white font-bold">Maya R.</span> — Great cushioning for long runs.
        </p>
        <p>
          <span className="text-white font-bold">Jordan T.</span> — Clean design, fast shipping.
        </p>
      </div>
    </div>
  );
}
