import "./globals.css";
import Intro from "../components/Intro";
import DdayBanner from "../components/DdayBanner";
import Nav from "../components/Nav";
import { SITE_NAME, SITE_NAME_EN } from "../lib/config";

export const metadata = {
  title: `${SITE_NAME} · ${SITE_NAME_EN}`,
  description: "피카츄와 가나디, 둘만의 브리핑 아지트",
};

export const viewport = {
  themeColor: "#26221e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        {/* 구글 폰트: Bagel Fat One(제목) / Moirai One(본문) / Song Myung(편지) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Moirai+One&family=Song+Myung&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Intro />
        <div className="app-shell">
          <DdayBanner />
          <Nav />
          {children}
          <footer className="footer">⚡ {SITE_NAME} 🐾 · 우리 둘만의 기록</footer>
        </div>
      </body>
    </html>
  );
}
