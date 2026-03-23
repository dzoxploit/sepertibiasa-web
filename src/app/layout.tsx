import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google"; // Import font
import "./globals.css";

// Konfigurasi font Sans-serif
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Konfigurasi font Serif
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Seperti Biasa | Catatan Hidup dan Refleksi",
  description:
    "Sebuah jurnal personal tentang menemukan kedamaian dalam keseharian.",
};

// src/app/layout.tsx
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
      suppressHydrationWarning // Tambahkan ini agar aman dari ekstensi browser
    >
      <body className="bg-black text-white antialiased overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  );
}
