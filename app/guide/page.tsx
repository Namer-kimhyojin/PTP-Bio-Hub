import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

export const metadata = { title: "이용 안내" };

const frequentlyAsked = [
  {
    question: "신청서를 보내면 예약이 확정되나요?",
    answer: "신청서 접수는 이용 검토의 시작입니다. 담당자가 장비 사용 가능 여부와 조건을 확인한 뒤 신청서의 회신 이메일로 일정을 안내합니다.",
  },
  {
    question: "어떤 장비를 선택해야 할지 모르겠어요.",
    answer: "장비 검색에서 분석 목적이나 키워드로 찾아보세요. 후보 장비를 2~3개 선택하면 활용 분야와 주요 사양을 비교할 수 있습니다.",
  },
  {
    question: "이용료와 시료 반입 기준은 어디에서 확인하나요?",
    answer: "이용료, 시료 반입 기준 및 사전 교육 필요 여부는 장비와 서비스 범위에 따라 달라질 수 있습니다. 이용 목적과 확인이 필요한 내용을 신청서에 적어주세요.",
  },
  {
    question: "희망일이나 신청 내용을 변경할 수 있나요?",
    answer: "담당자 회신을 받은 뒤 해당 이메일에 변경이 필요한 내용과 가능한 대체 일정을 적어 회신해 주세요.",
  },
];

export default function GuidePage() {
  return (
    <div className="container inner-page narrow-page">
      <div className="page-heading"><h1>이용 안내</h1><p>바이오 공동활용 장비를 신청하고 이용하는 절차를 확인하세요.</p></div>
      <nav className="section-links" aria-label="이용 안내 항목">
        <a href="#procedure">이용 절차</a>
        <a href="#checklist">신청 준비</a>
        <a href="#faq">자주 묻는 질문</a>
      </nav>
      <section className="form-panel prose" id="procedure">
        <h2>장비 이용 절차</h2>
        <ol className="guide-list">
          <li><div><h3>장비 선택</h3><p>장비 검색에서 활용 분야와 사양을 확인합니다.</p></div></li>
          <li><div><h3>이용 신청</h3><p>장비, 소속, 회신 이메일, 이용 목적을 제출합니다.</p></div></li>
          <li><div><h3>담당자 확인</h3><p>담당자가 장비 이용 가능 여부, 일정, 준비 사항을 안내합니다. 일정은 담당자와 협의해 확정합니다.</p></div></li>
        </ol>
        <Link href="/equipment/" className="button button-primary">장비 검색 <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
      <section className="form-panel prose guide-section" id="checklist">
        <h2>신청 준비</h2>
        <ul className="check-list">
          <li><Check size={18} aria-hidden="true" /> 확인하려는 항목이나 필요한 분석 결과를 정리합니다.</li>
          <li><Check size={18} aria-hidden="true" /> 장비 상세에서 예시 활용 분야와 사양을 확인합니다.</li>
          <li><Check size={18} aria-hidden="true" /> 회신받을 이메일과 가능한 일정을 준비합니다.</li>
          <li><Check size={18} aria-hidden="true" /> 이용료, 사전 교육, 시료 반입 등 문의할 사항을 확인합니다.</li>
        </ul>
      </section>
      <section className="guide-section faq-section" id="faq">
        <h2>자주 묻는 질문</h2>
        {frequentlyAsked.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
