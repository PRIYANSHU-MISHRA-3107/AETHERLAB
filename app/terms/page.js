import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-16 max-w-3xl mx-auto">
      <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-8">Terms of Service</h1>
      <div className="space-y-4 text-white/70 text-sm leading-relaxed">
        <p>By using AETHERLAB you agree to our pricing, shipping, and return policies at checkout.</p>
        <p>Product images are representative. Colors may vary slightly by batch.</p>
        <p>Demo checkout does not process live payments until a payment provider is connected.</p>
      </div>
      <Link href="/" className="inline-block mt-10 text-[10px] font-black uppercase text-[#52FBF7]">
        ← Home
      </Link>
    </div>
  );
}
