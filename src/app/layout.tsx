import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "杨豆豆成长档案 - 乐高飞教育",
  description: "基于科学精准定位的个性化教育方案",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
