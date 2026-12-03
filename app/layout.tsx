import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PYORA | Handcrafted Pure Leather Footwear & Accessories",
  description:
    "Shop pure full-grain leather Chelsea shoes, casual shoes, Kolhapuri chappals, ladies sandals, belts & wallets. Direct WhatsApp & COD ordering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#C59B5F] selection:text-[#1A110B]">
        {children}
      </body>
    </html>
  );
}
