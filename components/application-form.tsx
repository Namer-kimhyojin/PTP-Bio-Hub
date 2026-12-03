"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Info, SendHorizontal } from "lucide-react";
import { equipmentName, type Equipment } from "../lib/catalog";

import { formspreeEndpoint, submitForm } from "../lib/formspree";

const formEndpoint = formspreeEndpoint(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID);
const requiredMessages = {
  equipment: "신청할 장비를 선택해 주세요.",
  purpose: "이용 목적을 입력해 주세요.",
  name: "이름을 입력해 주세요.",
  organization: "소속을 입력해 주세요.",
  email: "회신받을 이메일을 입력해 주세요.",
  privacy_consent: "신청 정보 처리에 동의해 주세요.",
};
type FieldName = keyof typeof requiredMessages | "preferred_date";
type FieldErrors = Partial<Record<FieldName, string>>;

function ApplicationField({ name, label, error, description, optional, children }: {
  name: FieldName;
  label: string;
  error?: string;
  description?: string;
  optional?: boolean;
  children: (attributes: { id: string; name: FieldName; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = `apply-${name}`;
  const describedBy = [description && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ");
  return (
    <div className="application-field" data-invalid={error ? "" : undefined}>
      <label htmlFor={id}>{label} {optional ? <small>(선택)</small> : <span aria-hidden="true">*</span>}</label>
      {children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy || undefined })}
      {description && <p id={`${id}-help`} className="field-help">{description}</p>}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  );
}

export function ApplicationForm({ equipment }: { equipment: Equipment[] }) {
  const params = useSearchParams();
  const preselected = equipment.find((item) => item.slug === params.get("equipment"))?.slug ?? "";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const firstInvalid = useRef<string | null>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (firstInvalid.current) {
      document.getElementById(firstInvalid.current)?.focus();
      firstInvalid.current = null;
    }
  }, [fieldErrors]);

  useEffect(() => {
    if (status === "sent") successHeading.current?.focus();
  }, [status]);

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formEndpoint || status === "sending") return;

    const form = event.currentTarget;
    const submitted = new FormData(form);
    const selected = equipment.find(({ slug }) => slug === submitted.get("equipment"));
    const errors: FieldErrors = {};

    for (const [name, message] of Object.entries(requiredMessages) as [keyof typeof requiredMessages, string][]) {
      if (!String(submitted.get(name) ?? "").trim()) errors[name] = message;
    }
    if (!selected) errors.equipment = requiredMessages.equipment;
    const email = form.elements.namedItem("email");
    if (email instanceof HTMLInputElement && email.validity.typeMismatch) {
      errors.email = "이메일 주소를 name@example.com과 같은 형식으로 입력해 주세요.";
    }
    const date = form.elements.namedItem("preferred_date");
    if (date instanceof HTMLInputElement && date.validity.badInput) {
      errors.preferred_date = "희망 이용일을 확인해 주세요.";
    }
    const first = Object.keys(errors)[0];
    if (first) {
      firstInvalid.current = `apply-${first}`;
      setFieldErrors(errors);
      setStatus("idle");
      return;
    }
    if (!selected) return;

    setFieldErrors({});
    submitted.set("equipment", equipmentName(selected));
    submitted.set("_subject", `[PTP Bio Open-Lab 장비 이용 신청] ${equipmentName(selected)}`);
    setStatus("sending");

    try {
      const response = await submitForm(formEndpoint, submitted);
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section className="form-panel success-panel">
        <CheckCircle2 size={38} aria-hidden="true" />
        <h2 ref={successHeading} tabIndex={-1}>이용 신청을 접수했습니다</h2>
        <p>담당자가 신청 내용을 확인한 후 입력한 이메일로 안내합니다.</p>
        <Link href="/equipment/" className="button button-primary">장비 목록으로</Link>
      </section>
    );
  }

  return (
    <form className="form-panel application-form" method="post" noValidate onSubmit={submitApplication} aria-busy={status === "sending"}>
      {!formEndpoint && (
        <div className="info-note application-notice" role="status">
          <Info size={19} aria-hidden="true" />
          <div><strong>온라인 신청 준비 중</strong><p>담당자 이메일이 연결되면 이 화면에서 신청할 수 있습니다.</p></div>
        </div>
      )}
      <p className="required-note"><span aria-hidden="true">*</span> 표시 항목은 필수입니다.</p>
      <fieldset className="application-section">
        <legend>이용 정보</legend>
        <div className="form-grid">
          <ApplicationField name="equipment" label="신청 장비" error={fieldErrors.equipment}>
            {(attributes) => (
              <select key={preselected} {...attributes} defaultValue={preselected} required>
                <option value="" disabled>신청할 장비를 선택하세요</option>
                {equipment.map((item) => <option key={item.slug} value={item.slug}>{equipmentName(item)}</option>)}
              </select>
            )}
          </ApplicationField>
          <ApplicationField name="preferred_date" label="희망 이용일" optional error={fieldErrors.preferred_date}>
            {(attributes) => <input {...attributes} type="date" />}
          </ApplicationField>
          <div className="full-field">
            <ApplicationField name="purpose" label="이용 목적" error={fieldErrors.purpose} description="필요한 분석이나 관찰을 간단히 적어주세요. 신청과 관계없는 개인정보는 제외해 주세요.">
              {(attributes) => <textarea {...attributes} rows={4} required maxLength={1000} />}
            </ApplicationField>
          </div>
        </div>
      </fieldset>
      <fieldset className="application-section">
        <legend>신청자 정보</legend>
        <div className="form-grid">
          <ApplicationField name="name" label="신청자 이름" error={fieldErrors.name}>
            {(attributes) => <input {...attributes} autoComplete="name" required maxLength={60} />}
          </ApplicationField>
          <ApplicationField name="organization" label="소속" error={fieldErrors.organization}>
            {(attributes) => <input {...attributes} autoComplete="organization" required maxLength={100} />}
          </ApplicationField>
          <div className="full-field">
            <ApplicationField name="email" label="회신 이메일" error={fieldErrors.email} description="이용 가능 여부와 일정은 이 주소로 안내합니다.">
              {(attributes) => <input {...attributes} type="email" autoComplete="email" required maxLength={254} />}
            </ApplicationField>
          </div>
        </div>
      </fieldset>
      <div hidden aria-hidden="true"><label>웹사이트<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="form-consent" data-invalid={fieldErrors.privacy_consent ? "" : undefined}>
        <label>
          <input id="apply-privacy_consent" type="checkbox" name="privacy_consent" value="agreed" required
            aria-invalid={fieldErrors.privacy_consent ? true : undefined}
            aria-describedby={fieldErrors.privacy_consent ? "apply-consent-error" : undefined} />
          <span>신청 처리에 필요한 개인정보 수집·전달에 동의합니다.</span>
        </label>
        {fieldErrors.privacy_consent && <p id="apply-consent-error" className="field-error">{fieldErrors.privacy_consent}</p>}
        <Link href="/privacy/" target="_blank" rel="noopener">개인정보 안내 보기 (새 창)</Link>
      </div>
      {status === "error" && <p className="form-error application-notice" role="alert"><AlertCircle size={19} aria-hidden="true" />신청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.</p>}
      <button type="submit" className="button button-primary" disabled={!formEndpoint || status === "sending"}>
        {status === "sending" ? "신청 전송 중…" : "이용 신청 보내기"} <SendHorizontal data-icon="inline-end" size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
