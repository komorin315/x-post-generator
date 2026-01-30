import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "X投稿案ジェネレーター",
  description: "バズ投稿を参考に投稿案を生成",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
