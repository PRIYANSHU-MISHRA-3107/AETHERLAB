"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { useUser, useClerk } from "@clerk/nextjs";
import { getLineKey } from "@/lib/productHelpers";
import { readJsonStorage, writeJsonStorage } from "@/lib/storage";

const CartContext = createContext(null);

function cartStorageKey(isSignedIn, userId) {
  return isSignedIn && userId ? `cart_${userId}` : "guest_cart";
}

export const CartProvider = ({ children }) => {
  const { user, isSignedIn } = useUser();
  const { openSignIn } = useClerk();
  const [cart, setCart] = useState([]);
  const hydratedRef = useRef(false);
  const lastKeyRef = useRef("");

  // Load cart when auth / user changes
  useEffect(() => {
    const key = cartStorageKey(isSignedIn, user?.id);
    if (lastKeyRef.current === key && hydratedRef.current) return;
    lastKeyRef.current = key;

    let items = readJsonStorage(key, []);

    if (isSignedIn && user?.id) {
      const guest = readJsonStorage("guest_cart", []);
      if (guest.length && items.length === 0) {
        items = guest;
        writeJsonStorage(key, guest);
        writeJsonStorage("guest_cart", []);
      }
    }

    setCart(items);
    hydratedRef.current = true;
  }, [isSignedIn, user?.id]);

  // Persist cart after hydration
  useEffect(() => {
    if (!hydratedRef.current) return;
    const key = cartStorageKey(isSignedIn, user?.id);
    writeJsonStorage(key, cart);
  }, [cart, isSignedIn, user?.id]);

  const promptSignIn = useCallback(() => {
    openSignIn?.({ redirectUrl: window.location.pathname });
  }, [openSignIn]);

  const addToCart = (product, options = {}) => {
    const size = options.size || product.size;
    const color = options.color || product.color;

    if (!size) {
      return { ok: false, error: "Select a size" };
    }

    const line = {
      ...product,
      size,
      color: color || "Onyx",
      quantity: options.quantity || 1,
      lineKey: getLineKey({ ...product, size, color: color || "Onyx" }),
    };

    setCart((prev) => {
      const exists = prev.find((item) => item.lineKey === line.lineKey);
      if (exists) {
        return prev.map((item) =>
          item.lineKey === line.lineKey
            ? { ...item, quantity: (item.quantity || 1) + (options.quantity || 1) }
            : item
        );
      }
      return [...prev, line];
    });

    return { ok: true };
  };

  const removeItem = (lineKey) => {
    setCart((prev) => prev.filter((item) => item.lineKey !== lineKey));
  };

  const decreaseQuantity = (lineKey) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.lineKey === lineKey
            ? { ...item, quantity: Math.max((item.quantity || 1) - 1, 0) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const totalPrice = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeItem,
        decreaseQuantity,
        clearCart,
        totalPrice,
        cartCount,
        isSignedIn,
        promptSignIn,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
};
