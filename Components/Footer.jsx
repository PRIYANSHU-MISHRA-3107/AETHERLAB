"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Send, ArrowUp } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [newsStatus, setNewsStatus] = useState("");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNewsStatus("...");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setNewsStatus(data.success ? "Subscribed!" : data.error || "Error");
      if (data.success) setEmail("");
    } catch {
      setNewsStatus("Could not subscribe");
    }
  };

  return (
    <footer className="relative bg-black text-white pt-24 pb-12 px-8 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-600 mb-6">
            Join the Lab
          </h3>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-8">
            Get early access to <br />future drops.
          </h2>
          <form onSubmit={handleNewsletter} className="relative max-w-md">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-orange-600 transition-colors font-medium text-sm pr-12"
            />
            <button
              type="submit"
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:text-orange-600 transition-colors"
              aria-label="Subscribe"
            >
              <Send size={18} />
            </button>
            {newsStatus && (
              <p className="text-[10px] mt-2 text-orange-500 uppercase font-bold">{newsStatus}</p>
            )}
          </form>
        </div>

        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-4">
            <p className="text-[10px] font-black uppercase tracking-widest opacity-30">Shop</p>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-tighter text-gray-400">
              <li><Link href="/collection" className="hover:text-white">All Products</Link></li>
              <li><Link href="/collection?category=running" className="hover:text-white">Running</Link></li>
              <li><Link href="/collection?category=lifestyle" className="hover:text-white">Lifestyle</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-[10px] font-black uppercase tracking-widest opacity-30">Company</p>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-tighter text-gray-400">
              <li><Link href="/lab" className="hover:text-white">About</Link></li>
              <li><Link href="/technical" className="hover:text-white">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
              <li><Link href="/shipping" className="hover:text-white">Shipping</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 pt-12">
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-[22vw] font-black uppercase leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent pointer-events-none select-none"
        >
          AETHER
        </motion.h1>

        <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-8">
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-30">
            © 2026 Aether Athletics. Engineering Movement.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest group text-gray-400 hover:text-white transition-colors"
          >
            Top
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-orange-600">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
