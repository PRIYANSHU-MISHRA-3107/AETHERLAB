"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import ProductImage from "@/Components/ProductImage";

const Showcase = () => {
  const targetRef = useRef(null);
  
  // Track scroll progress of this specific section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  // Parallax and Scale effects based on scroll
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [0, 1, 0]);
  const xText = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section 
      ref={targetRef}
      className="relative h-[150vh] bg-black text-white overflow-hidden"
    >
      {/* 1. THE BIG BACKGROUND SCROLLING TEXT */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden pointer-events-none">
        <motion.h2 
          style={{ x: xText }}
          className="text-[30vw] font-black uppercase whitespace-nowrap opacity-10 italic tracking-tighter"
        >
          Limitless Performance — 2026
        </motion.h2>
      </div>

      {/* 2. STICKY CONTENT CONTAINER */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-8">
        
        {/* THE SHOE (Scaling as you scroll) */}
        <motion.div 
          style={{ scale, opacity }}
          className="relative z-20 w-full max-w-4xl"
        >
          <div className="relative w-full aspect-[4/3] rotate-[-10deg]">
            <ProductImage
              src="/logo/sneakers.png"
              alt="Showcase Sneaker"
              fill
              className="drop-shadow-[0_0_100px_rgba(234,88,12,0.4)]"
            />
          </div>
        </motion.div>

        {/* 3. EDITORIAL DETAILS (Appearing on sides) */}
        <div className="absolute inset-0 flex flex-col justify-between p-12 md:p-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="max-w-[200px]"
          >
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-500 mb-4">Perspective 01</p>
            <h3 className="text-2xl font-black uppercase leading-tight">Mastering the Urban Terrain.</h3>
          </motion.div>

          <div className="flex justify-between items-end">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex items-center gap-6"
            >
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group cursor-pointer hover:bg-white hover:text-black transition-all">
                <Play fill="currentColor" size={20} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Watch Film</span>
            </motion.div>

            <Link href="/collection" className="flex items-center gap-4 bg-orange-600 px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all group">
              View Catalog <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4. FOOTER STAT (The 'Classic' Swiss touch) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center">
        <div className="h-16 w-[1px] bg-orange-600 mx-auto mb-4" />
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-30 italic">Scroll to Explore</p>
      </div>
    </section>
  );
};

export default Showcase;