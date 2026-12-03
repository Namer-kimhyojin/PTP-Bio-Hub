import { Suspense } from "react";
import { EquipmentSearch } from "../../components/equipment-search";
import { listEquipment } from "../../lib/equipment-db";

export const metadata = { title: "장비 검색" };

export default function EquipmentPage() {
  const equipment = listEquipment();
  return (
    <div className="container inner-page">
      <div className="page-heading"><h1>장비 검색</h1><p>장비명, 분류, 분석 목적을 기준으로 장비를 찾아보세요.</p></div>
      <p className="info-note">장비 목록과 사진은 서비스 구성을 위한 예시이며, 실제 보유 정보는 확인 후 등록합니다.</p>
      <Suspense fallback={<p role="status">장비 목록을 불러오는 중입니다.</p>}>
        <EquipmentSearch equipment={equipment} />
      </Suspense>
    </div>
  );
}
