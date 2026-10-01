import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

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
        <html lang="ru" className={inter.className}>
        <body className="bg-zinc-950 text-zinc-100 min-h-screen selection:bg-emerald-500 selection:text-white">
        <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
            <nav className="max-w-5xl mx-auto px-6 py-3 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
                    <span>🌲</span>
                    <span>Forest Catalog</span>
                </Link>

                <div className="flex items-center gap-2">
                    <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition">
                        Главная
                    </Link>
                    <Link href="/courses" className="px-3 py-2 rounded-md text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition">
                        Курсы
                    </Link>
                    <Link href="/about" className="px-3 py-2 rounded-md text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition">
                        О нас
                    </Link>
                </div>
            </nav>
        </header>

        {children}
        </body>
        </html>
    );
}