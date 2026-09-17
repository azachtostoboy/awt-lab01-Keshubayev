import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Forest Course Catalog",
  description: "Advanced Web Technologies Semester Project - Forest Theme",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 min-h-screen selection:bg-emerald-500 selection:text-white">
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <nav className="max-w-4xl mx-auto px-8 py-4 flex justify-between items-center font-medium">
          <Link href="/" className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
            <span>🌲</span>
            <span>Forest Catalog</span>
          </Link>
          <div className="flex gap-6 text-zinc-400">
            <Link href="/" className="hover:text-emerald-400 transition">Главная</Link>
            <Link href="/courses" className="hover:text-emerald-400 transition">Курсы</Link>
            <Link href="/about" className="hover:text-emerald-400 transition">О нас</Link>
          </div>
        </nav>
      </header>
      {children}
      </body>
      </html>
  );
}