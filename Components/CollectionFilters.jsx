"use client";

import { CATEGORIES, SORT_OPTIONS } from "@/lib/constants";

export default function CollectionFilters({
  category,
  setCategory,
  sort,
  setSort,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
}) {
  return (
    <div className="flex flex-wrap gap-4 items-end px-4 mb-8 pb-6 border-b border-white/10">
      <div>
        <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block mb-2">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-[#0A0A0A] border border-white/10 text-[10px] font-bold uppercase px-3 py-2 rounded-lg text-white"
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block mb-2">
          Sort
        </label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-[#0A0A0A] border border-white/10 text-[10px] font-bold uppercase px-3 py-2 rounded-lg text-white"
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block mb-2">
          Min ₹
        </label>
        <input
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="w-24 bg-[#0A0A0A] border border-white/10 text-[10px] px-3 py-2 rounded-lg text-white"
          placeholder="0"
        />
      </div>
      <div>
        <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block mb-2">
          Max ₹
        </label>
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="w-24 bg-[#0A0A0A] border border-white/10 text-[10px] px-3 py-2 rounded-lg text-white"
          placeholder="20000"
        />
      </div>
    </div>
  );
}
