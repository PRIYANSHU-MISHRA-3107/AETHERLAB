"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar({ className = "" }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
    else router.push("/search");
  };

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search shoes..."
        className="w-full md:w-48 bg-white/5 border border-white/10 rounded-full py-2 pl-9 pr-4 text-[10px] font-bold uppercase tracking-widest text-white placeholder:text-white/30 outline-none focus:border-[#52FBF7]/50"
        aria-label="Search products"
      />
    </form>
  );
}
