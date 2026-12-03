"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SearchX } from "lucide-react";
import { categories, categoryLabel, equipmentName, type CategoryId, type Equipment } from "../lib/catalog";
import { EquipmentCard } from "./equipment-card";

export function EquipmentSearch({ equipment }: { equipment: Equipment[] }) {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").slice(0, 100);
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const words = query.trim().toLowerCase().split(/\s+/u).filter(Boolean);
  const results = equipment.filter((item) => {
    const text = [equipmentName(item), item.englishName, categoryLabel(item.category), item.summary, ...item.uses].join(" ").toLowerCase();
    return (category === "all" || item.category === category) && words.every((word) => text.includes(word));
  });

  return (
    <>
      <form key={query} className="catalog-search" role="search" onSubmit={(event) => {
        event.preventDefault();
        const value = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        window.history.pushState(null, "", value ? `?q=${encodeURIComponent(value)}` : window.location.pathname);
      }}>
        <Search size={22} aria-hidden="true" />
        <label htmlFor="catalog-query" className="sr-only">장비명 또는 분석 키워드</label>
        <input type="search" id="catalog-query" name="q" defaultValue={query} placeholder="장비명 또는 분석 키워드" maxLength={100} />
        <button className="button button-primary" type="submit">검색</button>
      </form>
      <div className="filters" role="group" aria-label="장비 분류">
        <button aria-pressed={category === "all"} onClick={() => setCategory("all")}>전체</button>
        {categories.map(({ id, label }) => (
          <button key={id} aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>
        ))}
      </div>
      <p className="result-count" role="status">장비 <strong>{results.length}</strong>건</p>
      {results.length ? (
        <div className="equipment-grid">{results.map((item) => <EquipmentCard key={item.slug} item={item} />)}</div>
      ) : (
        <div className="empty-state"><SearchX size={34} aria-hidden="true" /><h2>검색 결과가 없습니다</h2><p>검색어를 바꾸거나 다른 분류를 선택해 주세요.</p><Link href="/equipment/" className="text-link" onClick={() => setCategory("all")}>검색 초기화</Link></div>
      )}
    </>
  );
}
