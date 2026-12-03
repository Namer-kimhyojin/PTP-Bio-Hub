"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, SendHorizontal } from "lucide-react";
import { equipmentName, type Equipment } from "../lib/catalog";

const configuredId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim() ?? "";
const formEndpoint = /^[a-z0-9]{6,32}$/i.test(configuredId) ? `https://formspree.io/f/${configuredId}` : null;

export function ApplicationForm({ equipment }: { equipment: Equipment[] }) {
  const params = useSearchParams();
  const preselected = equipment.find((item) => item.slug === params.get("equipment"))?.slug ?? "";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formEndpoint || status === "sending") return;

    const submitted = new FormData(event.currentTarget);
    const selected = equipment.find(({ slug }) => slug === submitted.get("equipment"));
    if (!selected) return;

    for (const key of ["name", "organization", "email", "purpose"]) {
      if (!String(submitted.get(key) ?? "").trim()) {
        const control = event.currentTarget.elements.namedItem(key);
        if (control instanceof HTMLElement) control.focus();
        setStatus("error");
        return;
      }
    }

    submitted.set("equipment", equipmentName(selected));
    submitted.set("_subject", `[바이오 장비 이용 신청] ${equipmentName(selected)}`);
    setStatus("sending");

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: submitted,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section className="form-panel success-panel" role="status">
        <CheckCircle2 size={38} aria-hidden="true" />
        <h2>이용 신청을 접수했습니다</h2>
        <p>담당자가 신청 내용을 확인한 후 입력한 이메일로 안내합니다.</p>
        <Link href="/equipment/" className="button button-primary">장비 목록으로</Link>
      </section>
    );
  }

  return (
    <form className="form-panel" method="post" onSubmit={submitApplication} aria-busy={status === "sending"}>
      {!formEndpoint && <p className="info-note" role="status">신청 폼을 준비 중입니다. 담당자 이메일 전달이 연결되면 신청할 수 있습니다.</p>}
      <p className="required-note"><span aria-hidden="true">*</span> 표시 항목은 필수입니다.</p>
      <div className="form-grid">
        <label className="full-field">신청 장비 <span aria-hidden="true">*</span>
          <select key={preselected} name="equipment" defaultValue={preselected} required>
            <option value="" disabled>신청할 장비를 선택하세요</option>
            {equipment.map((item) => <option key={item.slug} value={item.slug}>{equipmentName(item)}</option>)}
          </select>
        </label>
        <label>신청자 이름 <span aria-hidden="true">*</span>
          <input name="name" autoComplete="name" required maxLength={60} pattern={String.raw`.*\S.*`} />
        </label>
        <label>소속 <span aria-hidden="true">*</span>
          <input name="organization" autoComplete="organization" required maxLength={100} pattern={String.raw`.*\S.*`} />
        </label>
        <label>회신 이메일 <span aria-hidden="true">*</span>
          <input type="email" name="email" autoComplete="email" required maxLength={254} />
        </label>
        <label>희망 이용일 <small>(선택)</small>
          <input type="date" name="preferred_date" />
        </label>
        <label className="full-field">이용 목적 <span aria-hidden="true">*</span>
          <textarea name="purpose" rows={5} required maxLength={1000} placeholder="어떤 분석이나 관찰이 필요한지 간단히 적어주세요." />
          <small>신청과 관련 없는 개인정보나 민감한 자료는 입력하지 마세요.</small>
        </label>
      </div>
      <div hidden aria-hidden="true"><label>웹사이트<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="form-consent">
        <label><input type="checkbox" name="privacy_consent" value="agreed" required /> 신청 처리에 필요한 개인정보 수집·전달에 동의합니다. <span aria-hidden="true">*</span></label>
        <Link href="/privacy/" target="_blank" rel="noopener">개인정보 안내 보기 (새 창)</Link>
      </div>
      {status === "error" && <p className="form-error" role="alert">신청을 처리하지 못했습니다. 필수 입력 내용과 연결 상태를 확인한 뒤 다시 시도해 주세요.</p>}
      <button type="submit" className="button button-primary" disabled={!formEndpoint || status === "sending"}>
        {status === "sending" ? "신청 전송 중…" : "이용 신청 보내기"} <SendHorizontal size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
