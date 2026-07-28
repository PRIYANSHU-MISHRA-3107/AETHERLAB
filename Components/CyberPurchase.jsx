"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ShieldCheck, Cpu, Layers, AlertTriangle, RefreshCcw } from "lucide-react";

const CyberPurchase = () => {
  // Set default to 2 (Oxide Gray) since it's the only one available
  const [selectedIndex, setSelectedIndex] = useState(2);
  const [isResetting, setIsResetting] = useState(false);
  const resetTimerRef = useRef(null);

  const variants = [
    { 
      name: "Cyber Mint", 
      bg: "bg-[#52FBF7]", 
      dropShadow: "rgba(82,251,247,0.4)",
      stock: 0 // OUT OF STOCK
    },
    { 
      name: "Radiant Coral", 
      bg: "bg-[#FF2E2F]", 
      dropShadow: "rgba(255,46,47,0.3)",
      stock: 0 // OUT OF STOCK
    },
    { 
      name: "Oxide Gray", 
      bg: "bg-[#99A1A9]", 
      dropShadow: "rgba(153,161,169,0.2)",
      stock: 15 // ONLY ONE AVAILABLE
    },
  ];

  const handleVariantSelect = (index) => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    setSelectedIndex(index);

    if (variants[index].stock === 0) {
      setIsResetting(true);
      resetTimerRef.current = setTimeout(() => {
        setSelectedIndex(2);
        setIsResetting(false);
        resetTimerRef.current = null;
      }, 1500);
    } else {
      setIsResetting(false);
    }
  };

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const currentVariant = variants[selectedIndex];
  const isOutOfStock = currentVariant.stock === 0;

  return (
    <section className="relative min-h-screen bg-[#0a0a0a] py-24 px-8 md:px-20 text-white overflow-hidden flex items-center selection:bg-[#99A1A9] selection:text-black">
      
      {/* BACKGROUND DECOR */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none select-none flex items-center justify-center text-[#99A1A9]">
          <h2 className="text-[28vw] font-black uppercase tracking-[-0.08em] leading-none">AETHER.</h2>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        
        {/* PRODUCT STAGE */}
        <div className="relative aspect-square flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
              animate={{ 
                opacity: isResetting ? 0.3 : 1, 
                scale: isResetting ? 0.8 : 1, 
                rotate: -15,
                filter: isOutOfStock ? "grayscale(100%) brightness(40%)" : "grayscale(0%) brightness(100%)"
              }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="relative z-20 w-full max-w-[550px]"
            >
              <img
                src="/logo/cyper-shoes-removebg-preview.png"
                alt="Aether Kinetic"
                className="w-full h-auto transition-all duration-700"
                style={{ filter: `drop-shadow(0 60px 80px ${currentVariant.dropShadow})` }}
              />
              
              {/* OOS OVERLAY */}
              <AnimatePresence>
                {isOutOfStock && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none"
                  >
                    <div className="bg-red-600 px-6 py-3 rounded-xl flex items-center gap-3 border border-white/20 shadow-[0_0_40px_rgba(220,38,38,0.5)]">
                      <AlertTriangle size={20} className="animate-pulse" />
                      <span className="font-black uppercase tracking-widest text-sm">Access Denied: OOS</span>
                    </div>
                    <motion.div 
                      animate={{ opacity: [0, 1, 0] }} 
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/60"
                    >
                      Restoring Oxide_Gray Config...
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#99A1A9]/10 blur-[120px] rounded-full pointer-events-none" />
        </div>

        {/* INFO STACK */}
        <div className="flex flex-col">
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[2px] w-12 bg-[#99A1A9]" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#99A1A9]">/ Limited Batch 04_</span>
            </div>

            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.88] mb-8 text-white">
              Aether<br /> <span className="text-gray-500 italic">Kinetic_Cyb.</span>
            </h2>

            {/* Price & Avail Stack */}
            <div className="flex gap-8 mb-10 pb-10 border-b border-white/5">
                <div className="p-5 bg-white rounded-3xl text-black">
                  <p className="text-[9px] font-black uppercase tracking-widest text-[#FF2E2F] mb-1">MSRP</p>
                  <span className="text-3xl font-black tracking-tight italic">$240.00</span>
                </div>
                <div className={`p-5 rounded-3xl border flex items-center gap-4 transition-all duration-500 ${isOutOfStock ? 'bg-red-600/20 border-red-600' : 'bg-white/5 border-white/10'}`}>
                  <Cpu size={24} className={isOutOfStock ? "text-red-600" : "text-[#99A1A9]"}/>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest opacity-40">Status</p>
                    <span className={`text-base font-bold underline underline-offset-4 transition-colors ${isOutOfStock ? 'text-red-600' : 'text-white'}`}>
                      {isOutOfStock ? 'Offline' : `Last ${currentVariant.stock} Units`}
                    </span>
                  </div>
                </div>
            </div>

            {/* COLOR SELECTOR */}
            <div className="mb-12">
              <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-5">
                Active Selection: <span className={isOutOfStock ? "text-red-500" : "text-[#99A1A9]"}>{currentVariant.name}</span>
              </p>
              <div className="flex gap-5">
                {variants.map((v, i) => (
                  <button key={i} onClick={() => handleVariantSelect(i)} className="relative">
                    <div className={`w-14 h-14 rounded-full ${v.bg} shadow-md transition-all duration-300 ${selectedIndex === i ? 'scale-110' : 'opacity-20 hover:opacity-100'} ${v.stock === 0 ? 'grayscale brightness-50' : ''}`} />
                    
                    {v.stock === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-8 h-[2px] bg-red-600 rotate-45" />
                      </div>
                    )}

                    {selectedIndex === i && (
                      <motion.div 
                        layoutId="selectionOutline" 
                        className={`absolute -inset-2 border-2 rounded-full ${isOutOfStock ? 'border-red-600' : 'border-white'}`} 
                        transition={{ type: "spring", stiffness: 350, damping: 25 }} 
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* ACTION */}
            <div className="space-y-6">
              <button 
                disabled={isOutOfStock || isResetting}
                className={`group w-full py-6 rounded-full font-black uppercase text-[12px] tracking-[0.3em] flex items-center justify-center gap-4 transition-all
                  ${isOutOfStock 
                    ? 'bg-red-900/10 text-red-600 border border-red-900/30' 
                    : 'bg-white text-black hover:bg-[#99A1A9] hover:text-white'}`}
              >
                {isOutOfStock ? 'Access Denied' : 'Secure Deployment'} <ShoppingBag size={20} />
              </button>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-[2rem] bg-white/5 border border-white/10 flex items-center gap-4">
                  <ShieldCheck size={18} className="text-[#99A1A9]" />
                  <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Auth. Grade</span>
                </div>
                <div className="p-4 rounded-[2rem] bg-white/5 border border-white/10 flex items-center gap-4">
                  <Layers size={18} className="text-[#99A1A9]" />
                  <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Neural Fiber</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CyberPurchase;