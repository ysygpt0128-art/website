import type { Metadata } from "next";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: site.locales.zh.meta.title,
  description: site.locales.zh.meta.description,
  openGraph: {
    title: site.locales.zh.meta.title,
    description: site.locales.zh.meta.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className="h-full scroll-smooth bg-[#07090d] antialiased"
    >
      <body className="min-h-full bg-[#07090d] text-zinc-50">{children}</body>
    </html>
  );
}
