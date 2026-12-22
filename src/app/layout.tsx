import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "차이나 비즈니스 취업센터",
    template: "%s | 차이나 비즈니스 취업센터",
  },
  description: "한국외국어대학교 차이나비즈니스센터 공식 웹사이트입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full font-sans antialiased">
      <head>
        <link
          rel="preload"
          href="/fonts/PretendardVariable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={<div className="h-16 bg-white" />}>
          <SiteHeader />
        </Suspense>
        <main className="flex-1">
          <Suspense fallback={<div className="container-cbc py-16 text-sm text-muted">불러오는 중...</div>}>
            {children}
          </Suspense>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
