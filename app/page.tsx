import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ClipboardList, FlaskConical, Microscope, ScanLine, Search, SendHorizontal, TestTubes, UsersRound } from "lucide-react";
import { EquipmentCard } from "../components/equipment-card";
import { SearchForm } from "../components/search-form";
import { assetPath, categories } from "../lib/catalog";
import { listEquipment } from "../lib/equipment-db";

const categoryIcons = { chemical: FlaskConical, imaging: Microscope, molecular: ScanLine, preparation: TestTubes };
const categoryDescriptions = {
  chemical: "성분 분리와 정성·정량 분석",
  imaging: "형광 신호와 시료 이미지 관찰",
  molecular: "분자 특성과 유전 정보 분석",
  preparation: "분리 및 분석 전 시료 준비",
};

const steps = [
  { icon: Search, title: "장비 선택", description: "장비명이나 분석 목적에 맞는 장비를 검색합니다." },
  { icon: ClipboardList, title: "신청서 작성", description: "희망 일정과 이용 목적, 연락처를 입력합니다." },
  { icon: SendHorizontal, title: "담당자 확인", description: "담당자가 이용 가능 여부와 다음 절차를 안내합니다." },
];

export default function Home() {
  const equipment = listEquipment();
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="container hero-content">
          <div className="hero-copy">
            <h1 id="home-title">바이오 장비를 찾고, <span>함께 연구하세요.</span></h1>
            <p className="hero-description">공동활용 장비의 사양을 비교하고 이용을 신청하세요. 포항테크노파크와 함께 기획할 연구 과제도 제안할 수 있습니다.</p>
            <SearchForm />
            <div className="quick-search">
              <span>추천 검색</span>
              {["HPLC", "현미경", "원심분리기"].map((keyword) => (
                <Link key={keyword} href={`/equipment/?q=${encodeURIComponent(keyword)}`}>{keyword}</Link>
              ))}
            </div>
            <Link href="/proposals/" className="text-link hero-proposal-link">
              공동연구 제안 <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-image">
            <Image src={assetPath("/images/hero-open-lab.webp")} alt="" fill sizes="(max-width: 760px) 100vw, 560px" loading="eager" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="container home-categories landing-entry" aria-labelledby="categories-title">
        <div className="section-heading">
          <div><h2 id="categories-title">분야별 장비 찾기</h2></div>
          <Link className="text-link" href="/equipment/">전체 장비 <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="category-grid">
          {categories.map(({ id, label }) => {
            const Icon = categoryIcons[id];
            return (
              <Link key={id} href={`/equipment/?category=${id}`}>
                <span className="category-icon"><Icon size={22} aria-hidden="true" /></span>
                <span><strong>{label}</strong><small>{categoryDescriptions[id]}</small></span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container home-equipment landing-entry" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <h2 id="featured-title"><Microscope size={25} aria-hidden="true" /> 장비 둘러보기</h2>
            <p>현재 표시된 장비와 사진은 서비스 구성을 위한 예시입니다.</p>
          </div>
        </div>
        <div className="equipment-grid">
          {equipment.slice(0, 4).map((item) => <EquipmentCard key={item.slug} item={item} />)}
        </div>
      </section>

      <section className="home-guide" aria-labelledby="guide-title">
        <div className="container landing-entry">
          <div className="section-heading">
            <div><h2 id="guide-title">장비 이용 절차</h2><p>장비를 고른 뒤 이용 희망 내용을 보내주세요.</p></div>
            <Link href="/guide/" className="text-link">이용 안내 <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ol className="step-grid">
            {steps.map(({ icon: Icon, title, description }) => (
              <li key={title}><span className="step-icon"><Icon size={24} aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div></li>
            ))}
          </ol>
          <Link href="/guide/#faq" className="text-link guide-faq-link">이용 관련 자주 묻는 질문 <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="container home-collaboration landing-entry" aria-labelledby="collaboration-title">
        <div className="collaboration-panel">
          <div className="collaboration-copy">
            <span className="collaboration-icon"><UsersRound size={27} aria-hidden="true" /></span>
            <div>
              <h2 id="collaboration-title">함께 기획할 연구 과제가 있나요?</h2>
              <p>정부 공모과제, 공동연구, 컨소시엄 구성에 관한 비공개 제안을 작성할 수 있습니다.</p>
            </div>
          </div>
          <Link href="/proposals/" className="button button-primary">공동연구 제안하기 <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
