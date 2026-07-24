import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "［あなたの名前］｜自己紹介",
  description: "あなたらしさを伝える、やさしい自己紹介ページです。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
