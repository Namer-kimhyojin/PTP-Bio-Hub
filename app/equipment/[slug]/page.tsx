import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { assetPath, categoryLabel, equipmentName } from "../../../lib/catalog";
import { listEquipment } from "../../../lib/equipment-db";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listEquipment().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const equipment = listEquipment().find((item) => item.slug === slug);
  return equipment ? { title: equipmentName(equipment), description: equipment.summary } : {};
}

export default async function EquipmentDetail({ params }: PageProps) {
  const { slug } = await params;
  const equipment = listEquipment().find((item) => item.slug === slug);
  if (!equipment) notFound();

  return (
    <div className="container inner-page">
      <Link href="/equipment/" className="text-link back-link"><ArrowLeft size={17} aria-hidden="true" /> 전체 장비</Link>
      <div className="detail-grid">
        <figure className="detail-figure">
          <div className="detail-image"><Image src={assetPath(equipment.image)} alt={`${equipment.name} 예시 이미지`} fill sizes="(max-width: 760px) 100vw, 550px" /></div>
          <figcaption>장비 예시 이미지</figcaption>
        </figure>
        <section className="detail-content">
          <span className="category-tag">{categoryLabel(equipment.category)}</span>
          <h1>{equipmentName(equipment)}</h1>
          <p className="detail-english" lang="en">{equipment.englishName}</p>
          <p>{equipment.summary}</p>
          <h2>주요 활용 분야</h2>
          <ul className="check-list">
            {equipment.uses.map((use) => <li key={use}><Check size={17} aria-hidden="true" />{use}</li>)}
          </ul>
          <h2>주요 사양 <small>테스트 데이터</small></h2>
          <dl className="specifications">
            {equipment.specifications.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <p className="info-note">예시 장비입니다. 실제 보유 여부와 이용 조건은 담당자 확인이 필요합니다.</p>
          <div className="detail-actions">
            <Link className="button button-primary" href={`/apply/?equipment=${equipment.slug}`}>이 장비 이용 신청 <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="button button-secondary" href="/guide/#checklist">신청 전 확인</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
