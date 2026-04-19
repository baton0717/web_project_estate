import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "마곡자이 더 블라썸",
  description: "서울 강서구 마곡동 프리미엄 아파트 - 마곡자이 더 블라썸 공식 홈페이지",
  keywords: "마곡자이, 더블라썸, 마곡아파트, 강서구아파트",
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
      </body>
    </html>
  );
}
