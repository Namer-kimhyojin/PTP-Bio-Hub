import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { assetPath, categoryLabel, equipmentName, type Equipment } from "../lib/catalog";

export function EquipmentCard({ item, children }: { item: Equipment; children?: React.ReactNode }) {
  return (
    <article className="equipment-card">
      <Link href={`/equipment/${item.slug}/`} className="card-link">
        <div className="card-image">
          <Image src={assetPath(item.image)} alt="" fill sizes="(max-width: 620px) 50vw, (max-width: 900px) 50vw, 275px" />
          <span className="category-tag">{categoryLabel(item.category)}</span>
        </div>
        <div className="card-text">
          <h3>{equipmentName(item)}</h3>
          <p>{item.summary}</p>
          <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span>
        </div>
      </Link>
      {children}
    </article>
  );
}
