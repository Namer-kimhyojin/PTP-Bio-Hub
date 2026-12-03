"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Info, SendHorizontal } from "lucide-react";
import { formspreeEndpoint, submitForm } from "../lib/formspree";

const proposalEndpoint = formspreeEndpoint(process.env.NEXT_PUBLIC_PROPOSAL_FORMSPREE_FORM_ID);
const applicationEndpoint = formspreeEndpoint(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID);
const endpoint = proposalEndpoint === applicationEndpoint ? null : proposalEndpoint;

export function ProposalForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") successHeading.current?.focus();
  }, [status]);

  async function sendProposal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || status === "sending") return;

    const data = new FormData(event.currentTarget);
    data.set("_subject", "[PTP Bio Open-Lab] 공동연구 제안");
    setStatus("sending");
    try {
      const response = await submitForm(endpoint, data);
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section className="form-panel success-panel">
        <CheckCircle2 size={38} aria-hidden="true" />
        <h2 ref={successHeading} tabIndex={-1}>공동연구 제안을 접수했습니다</h2>
        <p>운영 담당자가 내용을 검토한 후 회신 이메일로 연락드립니다.</p>
        <Link href="/" className="button button-primary">홈으로</Link>
      </section>
    );
  }

  return (
    <form className="form-panel application-form" method="post" onSubmit={sendProposal} aria-busy={status === "sending"}>
      {!endpoint && (
        <div className="info-note application-notice" role="status">
          <Info size={19} aria-hidden="true" />
          <div><strong>온라인 제안 접수 준비 중</strong><p>비공개 수신함 연결이 완료되면 제안을 보낼 수 있습니다.</p></div>
        </div>
      )}
      <p className="required-note"><span aria-hidden="true">*</span> 표시 항목은 필수입니다.</p>
      <fieldset className="application-section">
        <legend>제안 정보</legend>
        <div className="form-grid">
          <label className="full-field">제안 제목 <span aria-hidden="true">*</span>
            <input name="title" maxLength={120} pattern={String.raw`.*\S.*`} required />
          </label>
          <label>제안 유형 <span aria-hidden="true">*</span>
            <select name="proposal_type" defaultValue="" required>
              <option value="" disabled>제안 유형을 선택하세요</option>
              <option>정부 공모과제 공동 기획</option>
              <option>공동연구 및 기술 개발</option>
              <option>컨소시엄 및 협력기관 구성</option>
              <option>기타 협력 제안</option>
            </select>
          </label>
          <label>관련 공모·사업명 <small>(선택)</small>
            <input name="funding_program" maxLength={160} />
          </label>
          <label className="full-field">제안 내용 <span aria-hidden="true">*</span>
            <textarea name="proposal_summary" rows={6} maxLength={3000} required aria-describedby="proposal-summary-help"
              onChange={(event) => event.currentTarget.setCustomValidity(event.currentTarget.value && !event.currentTarget.value.trim() ? "제안 내용을 입력해 주세요." : "")} />
            <small id="proposal-summary-help">연구 목표, 필요한 협력, 예상 일정 등을 적어주세요. 계약상 비밀, 미공개 기술자료, 개인정보가 포함된 파일은 보내지 마세요.</small>
          </label>
        </div>
      </fieldset>
      <fieldset className="application-section">
        <legend>회신 정보</legend>
        <div className="form-grid">
          <label>기업·기관명 <span aria-hidden="true">*</span>
            <input name="organization" autoComplete="organization" maxLength={100} pattern={String.raw`.*\S.*`} required />
          </label>
          <label>담당자 이름 <span aria-hidden="true">*</span>
            <input name="name" autoComplete="name" maxLength={60} pattern={String.raw`.*\S.*`} required />
          </label>
          <label className="full-field">회신 이메일 <span aria-hidden="true">*</span>
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
        </div>
      </fieldset>
      <div hidden aria-hidden="true"><label>웹사이트<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="form-consent">
        <label><input type="checkbox" name="privacy_consent" value="agreed" required /><span>제안 검토에 필요한 개인정보 수집·전달에 동의합니다.</span></label>
        <Link href="/privacy/#research-proposals" target="_blank" rel="noopener">개인정보 안내 보기 (새 창)</Link>
      </div>
      {status === "error" && <p className="form-error application-notice" role="alert"><AlertCircle size={19} aria-hidden="true" />제안을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.</p>}
      <button type="submit" className="button button-primary" disabled={!endpoint || status === "sending"}>
        {status === "sending" ? "제안 전송 중…" : "비공개 제안 보내기"} <SendHorizontal data-icon="inline-end" size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
