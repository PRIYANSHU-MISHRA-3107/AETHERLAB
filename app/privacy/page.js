import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-16 max-w-3xl mx-auto">
      <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-8">Privacy Policy</h1>
      <div className="space-y-4 text-white/70 text-sm leading-relaxed">
        <p>We collect account and order data to fulfill purchases. Payment details are not stored on our servers in demo mode.</p>
        <p>Contact data from forms is stored securely in our database for support purposes.</p>
        <p>We do not sell personal information to third parties.</p>
      </div>
      <Link href="/" className="inline-block mt-10 text-[10px] font-black uppercase text-[#52FBF7]">
        ← Home
      </Link>
    </div>
  );
}
