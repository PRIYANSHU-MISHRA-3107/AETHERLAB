"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/Context/CartContext";
import { formatPrice } from "@/lib/formatPrice";
import ProductImage from "@/Components/ProductImage";

const CartDrawer = ({ isOpen, onClose }) => {
  const router = useRouter();
  const { cart, removeItem, addToCart, decreaseQuantity, isSignedIn, promptSignIn } = useCart();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (!isSignedIn) {
      promptSignIn?.();
      return;
    }
    onClose();
    router.push("/checkout");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] cursor-pointer"
            role="presentation"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full md:w-[450px] bg-[#0A0A0A] border-l border-white/5 z-[101] flex flex-col shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-black/20">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-[#52FBF7]" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Cart</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Your bag is empty.</p>
                  <Link
                    href="/collection"
                    onClick={onClose}
                    className="text-[#52FBF7] text-[10px] font-black uppercase border-b border-[#52FBF7]"
                  >
                    Shop collection
                  </Link>
                </div>
              ) : (
                <div className="space-y-8">
                  {cart.map((item) => (
                    <motion.div layout key={item.lineKey} className="flex gap-6 group">
                      <div className="relative w-24 h-24 bg-white/5 rounded-2xl flex-shrink-0 overflow-hidden border border-white/5">
                        <ProductImage src={item.image} alt={item.name} fill className="p-2" />
                      </div>
                      <div className="flex-1 py-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-black italic uppercase tracking-tighter">{item.name}</h4>
                            <button
                              type="button"
                              onClick={() => removeItem(item.lineKey)}
                              className="text-white/20 hover:text-red-500 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest mt-1">
                            Size {item.size} · {item.color}
                          </p>
                        </div>
                        <div className="flex justify-between items-end">
                          <div className="flex items-center border border-white/10 rounded-lg bg-black/40">
                            <button
                              type="button"
                              onClick={() => decreaseQuantity(item.lineKey)}
                              className="px-3 py-1 text-xs hover:text-[#52FBF7]"
                            >
                              -
                            </button>
                            <span className="px-3 py-1 text-[10px] font-mono border-x border-white/10">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => addToCart(item, { size: item.size, color: item.color })}
                              className="px-3 py-1 text-xs hover:text-[#52FBF7]"
                            >
                              +
                            </button>
                          </div>
                          <p className="text-sm font-black text-[#52FBF7]">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-white/5 bg-black/40 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/40">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/20">
                    <span>Shipping</span>
                    <span>At checkout</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-6 bg-white text-black rounded-2xl flex items-center justify-center gap-4 group transition-all hover:bg-[#52FBF7]"
                >
                  <span className="text-[11px] font-black uppercase tracking-[0.3em]">Checkout</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
