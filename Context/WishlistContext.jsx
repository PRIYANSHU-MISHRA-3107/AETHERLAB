"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { useUser } from "@clerk/nextjs";
import { readJsonStorage, writeJsonStorage } from "@/lib/storage";
import { normalizeImageSrc } from "@/lib/productHelpers";

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { user, isSignedIn } = useUser();
  const [wishlist, setWishlist] = useState([]);
  const lastKeyRef = useRef("");

  const storageKey =
    isSignedIn && user?.id ? `wishlist_${user.id}` : "wishlist_guest";

  useEffect(() => {
    if (lastKeyRef.current === storageKey) return;
    lastKeyRef.current = storageKey;
    setWishlist(readJsonStorage(storageKey, []));
  }, [storageKey]);

  useEffect(() => {
    if (!lastKeyRef.current) return;
    writeJsonStorage(storageKey, wishlist);
  }, [wishlist, storageKey]);

  const toggleWishlist = (product) => {
    const id = product.id || product._id || product.slug;
    setWishlist((prev) => {
      const exists = prev.some(
        (p) => p.id === id || p.slug === product.slug
      );
      if (exists) {
        return prev.filter((p) => p.id !== id && p.slug !== product.slug);
      }
      return [
        ...prev,
        {
          id,
          slug: product.slug,
          name: product.name,
          image: normalizeImageSrc(product.image),
          price: product.price,
          brand: product.brand,
        },
      ];
    });
  };

  const isInWishlist = (product) => {
    const id = product.id || product.slug;
    return wishlist.some((p) => p.id === id || p.slug === product.slug);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, isInWishlist, wishlistCount: wishlist.length }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within WishlistProvider");
  }
  return ctx;
};
