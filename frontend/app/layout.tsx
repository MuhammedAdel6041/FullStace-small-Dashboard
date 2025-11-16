import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "E-Commerce Frontend",
  description: "Frontend for E-Commerce Backend",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" cz-shortcut-listen="true">
      <body className={inter.className}>
        <nav className="bg-gray-800 text-white p-4">
          <div className="container mx-auto flex justify-between">
            <Link href="/" className="text-xl font-bold">
              E-Commerce
            </Link>
            <div className="space-x-4">
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/products">Products</Link>
              <Link href="/orders">Orders</Link>
              <Link href="/analytics">Analytics</Link>
              <Link href="/login">Login</Link>
              <Link href="/singUp">Signup</Link>
            </div>
          </div>
        </nav>

        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
