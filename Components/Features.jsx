"use client";

import React from "react";
import { motion } from "framer-motion";
// Using core Lucide icons for maximum build stability
import { Zap, ShieldCheck, Cpu, ArrowRight, Layers } from "lucide-react";

const Features = () => {
  const features = [
    {
      title: "Reactive Sole",
      desc: "Energy return technology that pushes back with every step.",
      icon: <Zap size={32} strokeWidth={1.5} />,
    },
    {
      title: "Weather Shield",
      desc: "Nano-coated mesh that breathes while staying water-resistant.",
      icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    },
    {
      title: "Neural Fit",
      desc: "Adaptive support system that learns your stride in real-time.",
      icon: <Cpu size={32} strokeWidth={1.5} />,
    },
  ];

  return (
    <section className="relative bg-[#0a0a0a] py-32 px-8 md:px-20 overflow-hidden text-white selection:bg-[#52FBF7] selection:text-black">
      {/* --- LAYER 0: BACKGROUND VISUAL ANCHOR --- */}
      {/* Subtle Grid + Radial Glow for depth */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#ffffff10 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#52FBF7]/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* --- HEADER --- */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-32 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6">
               <span className="w-10 h-[2px] bg-[#52FBF7]" />
               <h3 className="text-[11px] font-black uppercase tracking-[0.5em] text-[#52FBF7]">
                 Engineering Specs
               </h3>
            </div>
            <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85]">
              Beyond the <br /> <span className="text-[#99A1A9] italic text-outline">Threshold_</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-xs flex flex-col gap-6 border-l border-white/10 pl-10 mb-2"
          >
            <Layers className="text-[#52FBF7]" size={24} />
            <p className="text-sm text-[#99A1A9] font-medium leading-relaxed">
              Our 2026 series utilizes recycled ocean plastics and carbon-infused fibers for <span className="text-white">40% more durability</span> than previous iterations.
            </p>
          </motion.div>
        </div>

        {/* --- FEATURE GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              whileHover={{ 
                y: -20,
                borderColor: "rgba(82, 251, 247, 0.3)",
                transition: { duration: 0.3 }
              }}
              className="group relative p-12 bg-white/[0.02] border border-white/5 rounded-[4rem] backdrop-blur-sm cursor-pointer transition-all duration-500"
            >
              {/* Icon Container */}
              <div className="mb-12 w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center group-hover:bg-[#52FBF7] group-hover:text-black transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(82,251,247,0.4)]">
                <div className="group-hover:scale-110 transition-transform duration-500 text-white group-hover:text-black">
                  {f.icon}
                </div>
              </div>
              
              <h4 className="text-3xl font-black uppercase tracking-tighter mb-5 transition-colors group-hover:text-[#52FBF7]">
                {f.title}
              </h4>
              
              <p className="text-[#99A1A9] leading-relaxed text-sm group-hover:text-white transition-all duration-300">
                {f.desc}
              </p>

              {/* Action Reveal */}
              <div className="mt-10 flex items-center gap-3 opacity-20 group-hover:opacity-100 transition-all duration-500">
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Explore Tech</span>
                <ArrowRight size={16} className="-translate-x-2 group-hover:translate-x-0 transition-transform duration-500 text-[#52FBF7]" />
              </div>

              {/* Decorative Corner Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#52FBF7]/0 group-hover:bg-[#52FBF7]/5 blur-3xl rounded-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;