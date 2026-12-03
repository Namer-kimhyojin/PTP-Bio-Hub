"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { assetPath } from "../lib/catalog";

const navigation = [
  { href: "/", label: "홈" },
  { href: "/equipment/", label: "장비 검색" },
  { href: "/guide/", label: "이용 안내" },
];

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="포항테크노파크 바이오 장비지원 홈">
      <Image className="brand-logo" src={assetPath("/images/ptp-wordmark.png")} width={1273} height={220} alt="" />
      <span className="brand-service">바이오 장비지원</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav aria-label="주 메뉴">
          {navigation.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
          })}
        </nav>
        <Link className="button button-header" href="/apply/">이용 신청 <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Brand />
        <div className="footer-links">
          <Link href="/equipment/">장비 검색</Link>
          <Link href="/guide/">이용 안내</Link>
          <Link href="/privacy/">개인정보 안내</Link>
        </div>
      </div>
    </footer>
  );
}
