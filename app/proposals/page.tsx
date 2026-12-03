import { LockKeyhole } from "lucide-react";
import { ProposalForm } from "../../components/proposal-form";

export const metadata = { title: "공동연구 제안" };

export default function ProposalsPage() {
  return (
    <div className="container inner-page narrow-page">
      <div className="page-heading">
        <h1>공동연구 제안</h1>
        <p>바이오 공동연구, 정부 공모과제 기획, 컨소시엄 구성 등 함께 추진하고 싶은 과제를 제안해 주세요.</p>
      </div>
      <div className="info-note application-notice proposal-notice">
        <LockKeyhole size={19} aria-hidden="true" />
        <div><strong>비공개 접수</strong><p>제안 목록과 내용은 운영 담당자만 확인합니다. 검토 후 입력한 이메일로 연락드립니다.</p></div>
      </div>
      <ProposalForm />
    </div>
  );
}
