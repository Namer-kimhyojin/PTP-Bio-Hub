import { Suspense } from "react";
import { Info } from "lucide-react";
import { EquipmentSearch } from "../../components/equipment-search";
import { listEquipment } from "../../lib/equipment-db";

export const metadata = { title: "장비 검색" };

export default function EquipmentPage() {
  const equipment = listEquipment();
  return (
    <>
      <div className="catalog-intro">
        <div className="container page-heading">
          <h1>장비 검색</h1>
          <p>분석 목적에 맞는 장비를 찾고 주요 사양을 비교하세요.</p>
        </div>
      </div>
      <div className="container inner-page catalog-page">
        <p className="catalog-notice"><Info size={17} aria-hidden="true" /> 현재 장비 목록과 사진은 테스트용 예시입니다.</p>
        <Suspense fallback={<p role="status">장비 목록을 불러오는 중입니다.</p>}>
          <EquipmentSearch equipment={equipment} />
        </Suspense>
      </div>
    </>
  );
}
