import Link from "next/link";

export const metadata = { title: "개인정보 안내" };

export default function PrivacyPage() {
  return (
    <div className="container inner-page narrow-page">
      <div className="page-heading"><h1>개인정보 안내</h1><p>장비 이용 신청과 공동연구 제안 시 입력하는 정보의 처리 방식입니다.</p></div>
      <div className="form-panel prose">
        <h2>신청 정보와 이용 목적</h2>
        <p>신청자 이름, 소속, 회신 이메일, 선택 장비, 이용 목적 및 입력한 희망 이용일을 이용 문의 검토와 회신에 사용합니다.</p>
        <h2>전달 방식</h2>
        <p>신청 폼이 활성화된 경우 입력한 정보는 Formspree를 통해 장비 이용 담당자에게 전달됩니다. 신청과 관계없는 개인정보나 내부 자료를 입력하지 마세요.</p>
        <h2>동의 여부</h2>
        <p>개인정보 수집·전달에 동의하지 않을 수 있습니다. 동의하지 않으면 홈페이지의 신청 폼을 제출할 수 없습니다.</p>
        <h2 id="research-proposals">공동연구 제안 정보</h2>
        <p>기업·기관명, 담당자 이름, 회신 이메일, 제안 제목·유형·내용과 입력한 공모·사업명을 제안 검토 및 회신에 사용합니다. 제출된 내용은 Formspree의 제안 수신함에서 권한을 부여받은 운영 담당자가 확인합니다. 제안 목록과 내용은 공개 페이지에 표시되지 않습니다. 개인정보 처리에 동의하지 않으면 제안을 제출할 수 없습니다.</p>
        <Link href="/proposals/" className="text-link">공동연구 제안으로 돌아가기</Link>
      </div>
    </div>
  );
}
