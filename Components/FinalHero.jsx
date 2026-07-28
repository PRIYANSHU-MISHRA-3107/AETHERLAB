"use client";

import React, { useRef } from "react";
import Link from "next/link"; // Import Link for routing
import { usePathname } from "next/navigation"; // To detect active route
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";
import { SignInButton, UserButton, useAuth } from "@clerk/nextjs";
import { useCart } from "@/Context/CartContext";
import { 
  ShoppingBag, 
  Globe, 
  Zap, 
  Layers, 
  ArrowRight 
} from "lucide-react";
import SearchBar from "@/Components/SearchBar";
import ProductImage from "@/Components/ProductImage";

const FinalHero = () => {
  const containerRef = useRef(null);
  const pathname = usePathname(); // Get current URL path
  const { isSignedIn } = useAuth();
  const { cartCount } = useCart();

  // --- MOTION ENGINE ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 120 };
  
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-7, 7]), springConfig);
  
  const blobScaleX = useSpring(useTransform(mouseX, [-400, 400], [1.1, 0.9]), springConfig);
  const blobScaleY = useSpring(useTransform(mouseY, [-400, 400], [0.9, 1.1]), springConfig);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Define your navigation routes
  const navLinks = [
    { name: "collection", href: "/collection" },
    { name: "Contact Us", href: "/contact" },
    { name: "about us", href: "/about" },
  ];

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      className="relative h-screen w-full overflow-hidden bg-[#0A0A0A] text-white font-sans selection:bg-[#52FBF7] selection:text-black"
    >
      {/* --- BACKGROUND LAYER: CYAN GLOW --- */}
      <motion.div
        style={{ scaleX: blobScaleX, scaleY: blobScaleY }}
        className="absolute -right-[10vw] top-1/4 z-0 h-[60vw] w-[60vw] rounded-full bg-gradient-to-tr from-[#52FBF7]/10 to-[#52FBF7]/20 blur-[140px] pointer-events-none"
      />

      {/* --- NAVIGATION WITH ROUTING --- */}
      <nav className="absolute top-0 w-full z-50 flex justify-between items-center p-8 md:px-16">
        <Link href="/" className="flex flex-col group cursor-pointer">
          <span className="text-2xl font-black tracking-tighter italic transition-colors group-hover:text-[#52FBF7]">
            AETHER<span className="not-italic text-[#52FBF7]">LAB.</span>
          </span>
          <span className="text-[8px] font-bold tracking-[0.5em] uppercase opacity-40">Series_01 Prototype</span>
        </Link>
        
        <div className="hidden md:flex gap-14 text-[10px] font-black uppercase tracking-[0.25em]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`relative transition-all group ${isActive ? "text-[#52FBF7]" : "text-white hover:text-[#52FBF7]"}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#52FBF7] transition-all ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-6">
          <SearchBar className="hidden lg:block" />
          <Link href="/account" className="hidden md:block text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-[#52FBF7]">
            Account
          </Link>
          <Link href="/cart" className="relative group transition-transform active:scale-90">
            <ShoppingBag size={20} strokeWidth={2} />
            <span className="absolute -top-2 -right-2 bg-[#52FBF7] text-[8px] text-black w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          </Link>
          <div className="h-6 w-[1px] bg-white/10 hidden md:block" />
          {!isSignedIn ? (
            <SignInButton mode="modal">
              <Globe size={18} className="opacity-40 hover:opacity-100 hover:text-[#52FBF7] cursor-pointer transition-all hidden md:block" />
            </SignInButton>
          ) : (
            <div className="hidden md:block">
              <UserButton afterSignOutUrl="/" />
            </div>
          )}
        </div>
      </nav>

      {/* --- MAIN STAGE --- */}
      <div className="relative z-10 h-full w-full flex flex-col md:flex-row items-center justify-between px-8 md:px-20 pt-24 md:pt-0">
        
        {/* LEFT CONTENT */}
        <div className="w-full md:w-[40%]">
          <motion.div 
            initial={{ opacity: 0, x: -40 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-[#52FBF7]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#52FBF7]">Innovation Peak</span>
            </div>
            
            <h1 className="text-[13vw] md:text-[8vw] font-black uppercase leading-[0.85] tracking-tighter">
              Step Boldly<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#52FBF7] italic">Kinetic Way</span>
            </h1>
            
            <p className="mt-8 max-w-sm text-base font-medium leading-relaxed text-gray-400 md:text-lg">
              Engineering comfort into every stitch. Discover adaptive support that learns your stride in real-time.
            </p>
            
            <div className="mt-10 flex items-center gap-6">
              <Link href="/collection" className="bg-white text-black px-10 py-5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-[#52FBF7] transition-all hover:scale-105 active:scale-95 flex items-center gap-3">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link href="/about" className="group flex items-center gap-3 text-white">
                <span className="text-[10px] font-black uppercase tracking-widest border-b-2 border-transparent group-hover:border-white transition-all">Our Story</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* CENTER: 3D DARK WINDOW */}
        <motion.div 
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative w-full h-[45vh] md:w-[38vw] md:h-[60vh] flex items-center justify-center mt-12 md:mt-0"
        >
          <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-md rounded-[3rem] shadow-[0_80px_120px_-40px_rgba(0,0,0,0.7)] border border-white/10 overflow-hidden" />
          
          <div className="absolute top-10 left-10 flex flex-col gap-1 opacity-40 pointer-events-none">
            <Zap size={24} className="text-[#52FBF7]" />
            <span className="text-[9px] font-black uppercase tracking-widest">Model: Puma Inhale</span>
          </div>

          <motion.div
            initial={{ scale: 0.8, rotate: 0, opacity: 0 }}
            animate={{ scale: 1.25, rotate: -15, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1.2, ease: "circOut" }}
            className="relative z-20 w-[115%] h-[80%] drop-shadow-[0_40px_70px_rgba(0,0,0,0.8)] pointer-events-none"
          >
            <ProductImage src="/logo/puma.png" alt="Puma sneaker" fill className="object-contain" priority />
          </motion.div>
        </motion.div>

        {/* RIGHT: SPECS */}
        <div className="hidden md:flex flex-col items-end gap-14 w-1/4">
          <div className="flex flex-col items-end text-right group cursor-default">
            <Layers className="mb-4 text-[#52FBF7] group-hover:scale-110 transition-transform" size={24} />
            <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-30">Cushioning</span>
            <span className="text-xl font-black italic tracking-tighter">Vapor-Grid 4.0</span>
          </div>

          <div className="flex flex-col items-end text-right group cursor-default">
             <div className="h-[2px] w-16 bg-[#52FBF7] mb-4 transition-all group-hover:w-24" />
             <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-30">Materials</span>
             <span className="text-xl font-black tracking-tighter italic">Ocean-Knit™</span>
          </div>

          <div className="mt-6 p-6 bg-white/[0.03] backdrop-blur-sm rounded-3xl border border-white/10 shadow-xl text-right">
             <p className="text-[9px] font-black uppercase tracking-widest opacity-30 mb-1">MSRP</p>
             <p className="text-3xl font-black italic tracking-tighter text-[#52FBF7]">$240.00</p>
          </div>
        </div>
      </div>

      {/* --- FOOTER DECOR --- */}
      <div className="absolute bottom-10 left-10 md:left-20 flex items-center gap-12">
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center text-[10px] font-black">01</div>
            <div className="h-[1px] w-12 bg-white/20" />
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] font-bold text-white/20 italic">02</div>
         </div>
         <p className="hidden lg:block text-[9px] font-bold uppercase tracking-[0.4em] opacity-20 leading-none">
            2026 Edition / Serial: 882-991-KX
         </p>
      </div>
    </section>
  );
};

export default FinalHero;