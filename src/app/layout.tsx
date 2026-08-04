import type { Metadata } from "next";
import { IBM_Plex_Sans_JP, Shippori_Mincho } from "next/font/google";
import "./globals.css";

const bodyFont = IBM_Plex_Sans_JP({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const displayFont = Shippori_Mincho({
  variable: "--font-shippori",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kita Editing Room | 名古屋市北区の編集された部屋",
  description:
    "設計者が編集した名古屋市北区の宿。徒歩圏のローカルガイドと、6万円の空間編集ストーリー。",
  openGraph: {
    title: "Kita Editing Room",
    description: "設計者が編集した名古屋市北区の部屋",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink font-sans">{children}</body>
    </html>
  );
}
