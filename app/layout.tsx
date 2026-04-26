import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import VisitTracker from "@/components/VisitTracker";

export const metadata: Metadata = {
  title: "마곡자이 더 블라썸 | 방화5구역 재건축",
  description: "서울 강서구 공항동 방화5구역 재건축 - GS건설 자이 브랜드, 1,657세대 28개동 규모의 신축 주거단지 '마곡자이 더 블라썸' 공식 소개 사이트",
  keywords: "마곡자이, 더블라썸, Magok Xi The Blossom, 방화5구역, 방화뉴타운, 공항동, 강서구, GS건설, 자이, 재건축, 신방화역",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="font-pretendard antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
        <VisitTracker />
      </body>
    </html>
  );
}
