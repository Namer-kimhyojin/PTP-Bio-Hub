import { Suspense } from "react";
import { ApplicationForm } from "../../components/application-form";
import { listEquipment } from "../../lib/equipment-db";

export const metadata = { title: "장비 이용 신청" };

export default function ApplicationPage() {
  return (
    <div className="container inner-page narrow-page">
      <div className="page-heading">
        <h1>장비 이용 신청</h1>
        <p>신청서를 보내면 담당자가 장비 이용 가능 여부를 확인한 후 이메일로 안내합니다.</p>
      </div>
      <Suspense fallback={<p role="status">신청서를 불러오는 중입니다.</p>}>
        <ApplicationForm equipment={listEquipment()} />
      </Suspense>
    </div>
  );
}
