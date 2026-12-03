import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "이용 안내" };

export default function GuidePage() {
  return (
    <div className="container inner-page narrow-page">
      <div className="page-heading"><h1>이용 안내</h1><p>바이오 공동활용 장비를 신청하고 이용하는 절차를 확인하세요.</p></div>
      <section className="form-panel prose">
        <h2>장비 이용 절차</h2>
        <ol className="guide-list">
          <li><div><h3>장비 선택</h3><p>장비 검색에서 활용 분야와 사양을 확인합니다.</p></div></li>
          <li><div><h3>이용 신청</h3><p>장비, 소속, 회신 이메일, 이용 목적을 제출합니다.</p></div></li>
          <li><div><h3>담당자 확인</h3><p>담당자가 장비 이용 가능 여부, 일정, 준비 사항을 안내합니다. 일정은 담당자와 협의해 확정합니다.</p></div></li>
        </ol>
        <h2>신청 전 확인 사항</h2>
        <ul>
          <li>이용료, 시료 반입 기준, 장비 교육 등은 장비와 이용 방법에 따라 달라질 수 있습니다.</li>
          <li>희망 날짜가 있다면 신청서에 적어주세요. 정확한 일정은 담당자 회신을 확인해 주세요.</li>
        </ul>
        <Link href="/equipment/" className="button button-primary">장비 검색 <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
