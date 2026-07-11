"use client";

import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SizeGuide({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[200]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[201] w-[90vw] max-w-md bg-[#0A0A0A] border border-white/10 p-8 rounded-2xl"
            role="dialog"
            aria-labelledby="size-guide-title"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 id="size-guide-title" className="text-lg font-black uppercase tracking-tighter">
                Size Guide
              </h2>
              <button onClick={onClose} className="text-white/40 hover:text-white" aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-white/60 mb-4">
              US men&apos;s sizing. Most AETHERLAB models run true to size.
            </p>
            <table className="w-full text-[10px] font-mono uppercase">
              <thead>
                <tr className="text-[#52FBF7] border-b border-white/10">
                  <th className="py-2 text-left">US</th>
                  <th className="py-2 text-left">EU</th>
                  <th className="py-2 text-left">UK</th>
                </tr>
              </thead>
              <tbody className="text-white/70">
                {[
                  ["7", "40", "6"],
                  ["8", "41", "7"],
                  ["9", "42", "8"],
                  ["10", "43", "9"],
                  ["11", "44", "10"],
                  ["12", "45", "11"],
                ].map(([us, eu, uk]) => (
                  <tr key={us} className="border-b border-white/5">
                    <td className="py-2">{us}</td>
                    <td className="py-2">{eu}</td>
                    <td className="py-2">{uk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
