import type { Metadata } from "next";
import { Footer, Header } from "../components/site-layout";
import { assetPath } from "../lib/catalog";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "PTP Bio Open-Lab", template: "%s | PTP Bio Open-Lab" },
  description: "포항테크노파크의 바이오 공동활용 장비를 찾아보고 이용을 문의할 수 있는 장비지원 사이트입니다.",
  icons: { icon: assetPath("/images/open-lab-mark.png") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <a className="skip-link" href="#main">본문 바로가기</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
