"use client";

import React, { useState, useEffect, Suspense, useCallback, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import SideNavbar from "./components/SideNavbar";
import ShoeList from "./components/ShoeList";
import CollectionFilters from "@/Components/CollectionFilters";
import { sidenavbarData } from "@/data/catalogSeedData";

function brandLabel(brandSlug) {
  const found = sidenavbarData.find((b) => b.brand === brandSlug);
  return found?.name || brandSlug;
}

function CollectionContent() {
  const searchParams = useSearchParams();
  const [sellectBrand, setsellectBrand] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 24;

  const filterKey = useMemo(
    () => `${sellectBrand}|${category}|${sort}|${minPrice}|${maxPrice}`,
    [sellectBrand, category, sort, minPrice, maxPrice]
  );
  const prevFilterKey = useRef(filterKey);

  const handleBrandChange = (brand) => {
    setPage(1);
    setsellectBrand(brand);
  };

  const handleCategoryChange = (value) => {
    setPage(1);
    setCategory(value);
  };

  const handleSortChange = (value) => {
    setPage(1);
    setSort(value);
  };

  const handleMinPriceChange = (value) => {
    setPage(1);
    setMinPrice(value);
  };

  const handleMaxPriceChange = (value) => {
    setPage(1);
    setMaxPrice(value);
  };

  const fetchProducts = useCallback(
    (signal, pageToLoad) => {
      setLoading(true);
      setError("");
      const params = new URLSearchParams({
        brand: sellectBrand,
        category,
        sort,
        page: String(pageToLoad),
        limit: String(limit),
      });
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);

      return fetch(`/api/products?${params}`, { signal })
        .then((r) => r.json())
        .then((res) => {
          if (res.success) {
            setProducts(res.data);
            setTotal(res.total);
          } else {
            setError(res.error || "Failed to load products");
          }
        })
        .catch((err) => {
          if (err.name !== "AbortError") {
            setError("Could not load catalog. Check your connection.");
          }
        })
        .finally(() => setLoading(false));
    },
    [sellectBrand, category, sort, minPrice, maxPrice, limit]
  );

  useEffect(() => {
    const controller = new AbortController();
    let pageToLoad = page;

    if (prevFilterKey.current !== filterKey) {
      prevFilterKey.current = filterKey;
      pageToLoad = 1;
    }

    fetchProducts(controller.signal, pageToLoad);
    return () => controller.abort();
  }, [filterKey, page, fetchProducts]);

  const totalPages = Math.ceil(total / limit) || 1;

  return (
    <div className="flex bg-[#050505] min-h-screen text-white overflow-x-hidden">
      <SideNavbar setsellectBrand={handleBrandChange} />

      <main className="flex-1 ml-[calc(80px+28vh)] w-full relative">
        <div className="max-w-[1600px] mx-auto">
          <CollectionFilters
            category={category}
            setCategory={handleCategoryChange}
            sort={sort}
            setSort={handleSortChange}
            minPrice={minPrice}
            setMinPrice={handleMinPriceChange}
            maxPrice={maxPrice}
            setMaxPrice={handleMaxPriceChange}
          />
          {loading ? (
            <p className="text-center py-20 text-[10px] font-black uppercase tracking-widest text-white/30 animate-pulse">
              Loading archive...
            </p>
          ) : error ? (
            <p className="text-center py-20 text-sm text-red-400">{error}</p>
          ) : (
            <>
              <ShoeList
                sellectBrand={brandLabel(sellectBrand)}
                products={products}
                total={total}
                page={page}
                totalPages={totalPages}
              />
              {totalPages > 1 && (
                <div className="flex justify-center gap-4 py-12">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-4 py-2 text-[10px] font-black uppercase border border-white/20 rounded-lg disabled:opacity-30"
                  >
                    Prev
                  </button>
                  <span className="text-[10px] font-mono text-white/40 self-center">
                    Page {page} of {totalPages} · {total} products
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-4 py-2 text-[10px] font-black uppercase border border-white/20 rounded-lg disabled:opacity-30"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050505]" />}>
      <CollectionContent />
    </Suspense>
  );
}
