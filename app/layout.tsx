import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { QuestProvider } from "@/components/quest/quest-provider";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "KOMAQUEST — こうだったらいいのにを、みんなのQUESTへ", template: "%s | KOMAQUEST" },
  description: "日常の相談から個人を特定できる情報を取り除き、AIが組織改善のQUESTを見つけるプロトタイプ。",
  openGraph: {
    title: "KOMAQUEST — こうだったらいいのにを、みんなのQUESTへ",
    description: "日常の相談から個人を切り離し、AIが組織改善のQUESTを見つけます。",
    type: "website",
    locale: "ja_JP",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "KOMAQUEST — こうだったらいいのにを、みんなのQUESTへ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOMAQUEST — こうだったらいいのにを、みんなのQUESTへ",
    description: "日常の相談から個人を切り離し、AIが組織改善のQUESTを見つけます。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <QuestProvider>
          <SiteHeader />
          <main className="min-h-screen pt-[72px]">{children}</main>
        </QuestProvider>
      </body>
    </html>
  );
}
