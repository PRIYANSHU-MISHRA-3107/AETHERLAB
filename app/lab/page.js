"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Footprints,
  ArrowDown,
  ShieldCheck,
  Truck,
  RefreshCcw,
  Sparkles,
} from "lucide-react";
import ProductImage from "@/Components/ProductImage";

const LabPage = () => {
  const stats = [
    { label: "Premium_Brands", value: "7+", detail: "Nike, Adidas, Puma, ASICS & more" },
    { label: "Styles_In_Stock", value: "42+", detail: "Running, lifestyle & basketball" },
    { label: "Customer_Trust", value: "10K+", detail: "Orders fulfilled across India" },
  ];

  const featuredShoes = [
    { src: "/shoes/nike-1.png", name: "Nike Air Max", brand: "Running" },
    { src: "/shoes/adidas1.png", name: "Adidas Ultraboost", brand: "Performance" },
    { src: "/shoes/nike-4.png", name: "Lifestyle Drop", brand: "Street" },
  ];

  const brandLogos = [
    { src: "/logo/Nike.png", alt: "Nike" },
    { src: "/logo/Adidas.png", alt: "Adidas" },
    { src: "/logo/puma.png", alt: "Puma" },
    { src: "/logo/New_Balance.png", alt: "New Balance" },
    { src: "/logo/ASICS.png", alt: "ASICS" },
  ];

  const promises = [
    { icon: ShieldCheck, title: "Authentic pairs", text: "Sourced from trusted brand partners." },
    { icon: Truck, title: "Fast shipping", text: "Flat-rate delivery across India." },
    { icon: RefreshCcw, title: "Easy returns", text: "14-day returns on unworn pairs." },
  ];

  return (
    <div className="bg-[#050505] text-white selection:bg-[#52FBF7] selection:text-black">
      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center px-8 md:px-20 relative overflow-hidden">
        <div className="absolute top-20 right-10 md:right-20 opacity-[0.07] pointer-events-none">
          <Footprints size={400} strokeWidth={1} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl relative z-10"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-12 h-[1px] bg-[#52FBF7]" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#52FBF7]">
              About AETHERLAB
            </span>
          </div>

          <h1 className="text-[10vw] md:text-[7vw] font-black italic uppercase leading-[0.85] tracking-tighter mb-12">
            Built for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#52FBF7]">
              Every Stride
            </span>
          </h1>

          <p className="text-xl md:text-2xl font-medium text-white/60 leading-relaxed max-w-2xl mb-10">
            AETHERLAB is a premium sneaker destination — curated performance and lifestyle
            footwear from the world&apos;s leading brands, with sizing guidance and checkout built
            for how you actually shop.
          </p>

          <Link
            href="/collection"
            className="inline-flex items-center gap-3 bg-[#52FBF7] text-black px-8 py-4 rounded-full text-[11px] font-black uppercase tracking-[0.2em] hover:opacity-90 transition-opacity"
          >
            <Sparkles size={16} />
            Shop the collection
          </Link>
        </motion.div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce opacity-20">
          <span className="text-[8px] font-black uppercase tracking-widest">Scroll to explore</span>
          <ArrowDown size={16} />
        </div>
      </section>

      {/* Stats */}
      <section className="py-32 border-y border-white/5 bg-[#080808]">
        <div className="px-8 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-16">
          {stats.map((stat, i) => (
            <div key={i} className="group">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#52FBF7] mb-6">
                {stat.label}
              </p>
              <h2 className="text-7xl font-black italic tracking-tighter mb-4 group-hover:scale-105 transition-transform duration-500">
                {stat.value}
              </h2>
              <p className="text-sm text-white/30 font-medium">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shoe showcase — replaces external facility image */}
      <section className="py-40 px-8 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-[#0A0A0A] border border-white/10">
                <ProductImage
                  src={featuredShoes[0].src}
                  alt={featuredShoes[0].name}
                  fill
                  className="p-6"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-[10px] font-mono text-[#52FBF7] uppercase tracking-widest">
                    Featured drop
                  </p>
                  <p className="text-lg font-black italic uppercase tracking-tighter mt-1">
                    {featuredShoes[0].name}
                  </p>
                </div>
              </div>
              {featuredShoes.slice(1).map((shoe) => (
                <div
                  key={shoe.name}
                  className="relative aspect-square rounded-2xl overflow-hidden bg-[#0A0A0A] border border-white/10 group hover:border-[#52FBF7]/30 transition-colors"
                >
                  <ProductImage src={shoe.src} alt={shoe.name} fill className="p-4" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-[8px] font-mono text-[#52FBF7] uppercase">{shoe.brand}</p>
                    <p className="text-[10px] font-black uppercase truncate">{shoe.name}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              {brandLogos.map((logo) => (
                <div
                  key={logo.alt}
                  className="h-12 w-20 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/10 px-2"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-6 w-full object-contain opacity-50 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="text-4xl font-black italic uppercase tracking-tighter mb-6">
                Why shop with us
              </h3>
              <p className="text-white/40 leading-relaxed text-lg">
                We bring together running, court, and street-ready silhouettes in one place —
                with clear sizing, real stock counts, and a checkout flow designed for sneaker
                buyers, not generic retail.
              </p>
            </div>

            <div className="space-y-8">
              {promises.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-5">
                  <div className="w-12 h-12 rounded-xl bg-[#52FBF7]/10 border border-[#52FBF7]/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-[#52FBF7]" size={22} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest mb-2">{title}</h4>
                    <p className="text-sm text-white/40 leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/collection"
              className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-[#52FBF7] border-b border-[#52FBF7] pb-1 hover:opacity-80"
            >
              Browse all brands →
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-40 border-t border-white/5 bg-[#0A0A0A]">
        <div className="px-8 md:px-20 text-center mb-20">
          <h2 className="text-5xl font-black italic uppercase tracking-tighter">
            What we stand for
          </h2>
          <p className="text-white/20 mt-4 text-sm font-mono uppercase tracking-[0.3em]">
            Fit · Performance · Style
          </p>
        </div>

        <div className="px-8 md:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: "Curated catalog", role: "Only proven silhouettes", id: "01" },
            { name: "True-to-size guides", role: "Size help on every PDP", id: "02" },
            { name: "Secure checkout", role: "Clerk + order tracking", id: "03" },
            { name: "Dedicated support", role: "Help via Contact page", id: "04" },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative p-8 bg-white/[0.02] border border-white/5 rounded-3xl hover:border-[#52FBF7]/30 transition-all"
            >
              <span className="absolute top-6 right-6 text-[10px] font-mono text-white/10 group-hover:text-[#52FBF7] transition-colors">
                {item.id}
              </span>
              <div className="w-16 h-16 rounded-full bg-[#52FBF7]/10 border border-[#52FBF7]/20 mb-6 flex items-center justify-center">
                <Footprints size={24} className="text-[#52FBF7]" />
              </div>
              <h4 className="text-lg font-black uppercase italic tracking-tighter mb-2">
                {item.name}
              </h4>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LabPage;
