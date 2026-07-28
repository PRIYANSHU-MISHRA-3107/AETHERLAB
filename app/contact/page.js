"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import Link from "next/link";

const ContactPage = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "", category: "General" });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: `[${formState.category || "General"}] ${formState.message}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("Message sent. We'll reply within 48 hours.");
        setFormState({ name: "", email: "", message: "", category: "General" });
      } else {
        setStatus(data.error || "Failed to send");
      }
    } catch {
      setStatus("Network error. Try again.");
    }
  };

  const categories = ["Orders", "Technical Support", "Press/Media", "Collaborations"];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col lg:flex-row">
      <div className="w-full lg:w-[40%] p-8 md:p-16 lg:sticky lg:top-0 h-fit lg:h-screen flex flex-col justify-between border-r border-white/5">
        <div>
          <Link href="/" className="text-[10px] font-black uppercase text-white/40 hover:text-[#52FBF7] mb-8 inline-block">
            ← Home
          </Link>
          <header className="mb-20">
            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none">
              Contact <span className="text-white/10">Archive.</span>
            </h1>
            <p className="mt-6 text-white/40 max-w-sm text-sm">Response within 24–48 hours.</p>
          </header>
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <Mail size={20} className="text-[#52FBF7]" />
              <span className="text-lg font-bold">support@aetherlab.io</span>
            </div>
            <div className="flex items-center gap-4 text-white/60">
              <MapPin size={20} />
              <span className="text-sm">Innovation District, Mumbai, IN</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-[60%] p-8 md:p-16 bg-[#080808]">
        <form className="max-w-2xl space-y-8" onSubmit={handleSubmit}>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFormState({ ...formState, category: cat })}
                className={`px-5 py-2 rounded-full text-[10px] font-black uppercase border ${
                  formState.category === cat
                    ? "bg-[#52FBF7] border-[#52FBF7] text-black"
                    : "border-white/10 text-white/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            required
            type="text"
            placeholder="Name"
            value={formState.name}
            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            className="w-full bg-transparent border-b border-white/10 py-4 focus:border-[#52FBF7] outline-none"
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={formState.email}
            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            className="w-full bg-transparent border-b border-white/10 py-4 focus:border-[#52FBF7] outline-none"
          />
          <textarea
            required
            rows={4}
            placeholder="Message"
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            className="w-full border border-white/5 rounded-2xl p-6 focus:border-[#52FBF7]/30 outline-none resize-none"
          />
          {status && <p className="text-sm text-[#52FBF7]">{status}</p>}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            className="w-full py-6 bg-white text-black rounded-2xl flex items-center justify-center gap-4 hover:bg-[#52FBF7]"
          >
            <span className="text-[11px] font-black uppercase tracking-[0.3em]">Send message</span>
            <Send size={18} />
          </motion.button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
