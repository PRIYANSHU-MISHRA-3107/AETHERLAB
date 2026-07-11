import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { CartProvider } from "@/Context/CartContext";
import { WishlistProvider } from "@/Context/WishlistContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "AETHERLAB — Premium Athletic Footwear",
    template: "%s | AETHERLAB",
  },
  description:
    "Engineered comfort for every stride. Shop Nike, Adidas, Puma and more — running, lifestyle, and basketball sneakers.",
  openGraph: {
    title: "AETHERLAB",
    description: "Premium athletic footwear catalog",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950">
        <ClerkProvider>
          <CartProvider>
            <WishlistProvider>{children}</WishlistProvider>
          </CartProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}