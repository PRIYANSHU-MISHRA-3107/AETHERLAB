"use client";
import React from 'react';
import Link from "next/link";
import { ShoppingBag, Globe, Zap } from 'lucide-react';
import { sidenavbarData } from '@/data/catalogSeedData';
import { SignInButton, UserButton, useAuth } from "@clerk/nextjs";
import { useCart } from '@/Context/CartContext';

const SideNavbar = ({ setsellectBrand }) => {
  const { isSignedIn } = useAuth();
  const { cartCount } = useCart();

  return (
    <div className='h-screen fixed left-0 top-0 z-50 flex'>
      
      {/* 1. THE ICON ANCHOR (80px wide) */}
      <div className='w-20 h-full bg-[#0A0A0A] border-r border-white/10 flex flex-col items-center py-10 justify-between z-20'>
        <Link href="/" className="w-10 h-10 bg-[#52FBF7] rounded-xl flex items-center justify-center rotate-45 shadow-[0_0_20px_rgba(82,251,247,0.3)]" title="Home">
          <Zap size={18} className="text-black -rotate-45" fill="currentColor" />
        </Link>

        <div className="flex flex-col gap-10 text-white/40">
        {!isSignedIn ? (
        <SignInButton mode="modal">
          <button
            type="button"
            className="opacity-40 hover:opacity-100 hover:text-[#52FBF7] cursor-pointer transition-all"
            aria-label="Sign in"
          >
            <Globe size={22} />
          </button>
        </SignInButton>
     ) : (
       <UserButton afterSignOutUrl="/" />
     )}
          
          <div className="relative hover:text-[#52FBF7] cursor-pointer transition-colors">
            <Link href="/cart">
            <ShoppingBag size={22} />
            <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-[#52FBF7] text-black rounded-full shadow-[0_0_10px_#52FBF7] text-[8px] leading-4 font-bold text-center">{cartCount}</span>
            </Link>
          </div>
        </div>

        <div className="w-[1px] h-12 bg-white/10" />
      </div>

      {/* 2. THE GLASS DRAWER (28vh wide) */}
      <div className='w-[28vh] h-full bg-white/[0.03] backdrop-blur-3xl border-r border-white/5 flex flex-col'>
        <div className="p-8 pb-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-[#52FBF7]">Brand_Archive</h3>
          <div className="h-[1px] w-full bg-white/5 mt-4" />
        </div>

        <div 
          className='flex-1 overflow-y-auto custom-scrollbar px-4 py-4 space-y-3'
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)'
          }}
        >
          {sidenavbarData.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setsellectBrand(item.brand)} 
              className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-white/[0.02] border border-white/5 transition-all duration-500 hover:bg-white/10 hover:border-[#52FBF7]/30 cursor-pointer"
            >
              <img 
                src={item.image || null} 
                className="h-8 object-contain filter grayscale invert opacity-30 group-hover:opacity-100 group-hover:grayscale-0 group-hover:invert-0 transition-all duration-500" 
                alt={item.name} 
              />
              <p className="text-[9px] font-black mt-3 uppercase tracking-widest text-white/20 group-hover:text-[#52FBF7]">
                {item.name}
              </p>
            </div>
          ))}
        </div>

        <div className="p-6 bg-black/20 border-t border-white/5">
           <span className="text-[8px] font-bold tracking-[0.3em] text-white/10 uppercase">Registry_v.2.0.4</span>
        </div>
      </div>
    </div>
  );
};

export default SideNavbar;