import type { Metadata } from "next";
import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";
import CartSidebar from "@/components/CartSidebar";

const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "cyrillic"], weight: ["400", "700"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin", "cyrillic"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "Великодні паски ",
  description: "Традиційні великодні паски з душею",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body className={`${playfair.variable} ${jost.variable} antialiased`}>
        {children}
        <CartSidebar />
      </body>
    </html>
  );
}