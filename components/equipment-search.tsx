"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Bookmark, Columns2, Search, SearchX, X } from "lucide-react";
import { categories, categoryLabel, equipmentName, type CategoryId, type Equipment } from "../lib/catalog";
import { EquipmentCard } from "./equipment-card";

const bookmarkKey = "ptp-bio-hub:bookmarks";
const compareLimit = 3;

function readBookmarks(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(bookmarkKey) ?? "[]");
    return Array.isArray(stored) ? stored.filter((slug): slug is string => typeof slug === "string") : [];
  } catch {
    return [];
  }
}

export function EquipmentSearch({ equipment }: { equipment: Equipment[] }) {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").slice(0, 100);
  const [searchInput, setSearchInput] = useState(query);
  const category = categories.find(({ id }) => params.get("category") === id)?.id ?? "all";
  const [savedOnly, setSavedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [comparison, setComparison] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const comparisonHeading = useRef<HTMLHeadingElement>(null);
  const words = query.trim().normalize("NFKC").toLowerCase().split(/\s+/u).filter(Boolean);
  const results = equipment.filter((item) => {
    const text = [
      equipmentName(item), item.englishName, categoryLabel(item.category),
      item.summary, ...item.uses, ...item.specifications.flat(),
    ].join(" ").normalize("NFKC").toLowerCase();
    return (
      (category === "all" || item.category === category) &&
      (!savedOnly || bookmarks.includes(item.slug)) &&
      words.every((word) => text.includes(word))
    );
  });
  const selected = equipment.filter((item) => comparison.includes(item.slug));

  useEffect(() => {
    const synchronize = () => setBookmarks(readBookmarks());
    synchronize();
    window.addEventListener("storage", synchronize);
    return () => window.removeEventListener("storage", synchronize);
  }, []);

  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  function updateSearch(nextQuery: string, nextCategory: CategoryId | "all") {
    const next = new URLSearchParams();
    if (nextQuery) next.set("q", nextQuery);
    if (nextCategory !== "all") next.set("category", nextCategory);
    window.history.pushState(null, "", next.size ? `?${next}` : window.location.pathname);
  }

  function toggleBookmark(slug: string) {
    const updated = bookmarks.includes(slug) ? bookmarks.filter((value) => value !== slug) : [...bookmarks, slug];
    setBookmarks(updated);
    try {
      localStorage.setItem(bookmarkKey, JSON.stringify(updated));
    } catch {
      // Bookmarks remain available in the current view when storage is blocked.
    }
  }

  function toggleComparison(slug: string) {
    if (comparison.includes(slug)) {
      const updated = comparison.filter((value) => value !== slug);
      setComparison(updated);
      if (updated.length < 2) setShowComparison(false);
    } else if (comparison.length < compareLimit) {
      setComparison([...comparison, slug]);
    }
  }

  return (
    <Dialog.Root open={showComparison} onOpenChange={setShowComparison}>
      <div className="catalog-workspace">
        <form className="catalog-search" role="search" onSubmit={(event) => {
          event.preventDefault();
          updateSearch(searchInput.trim(), category);
        }}>
          <Search size={22} aria-hidden="true" />
          <label htmlFor="catalog-query" className="sr-only">장비명, 모델명 또는 분석 키워드</label>
          <input type="search" id="catalog-query" name="q" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="장비명, 모델명 또는 분석 키워드" maxLength={100} />
          <button className="button button-primary" type="submit">검색</button>
        </form>
        <div className="catalog-sidebar">
          <div className="filters" role="group" aria-labelledby="catalog-filter-heading">
            <h2 id="catalog-filter-heading">장비 분류</h2>
            <button aria-pressed={category === "all"} onClick={() => updateSearch(query, "all")}>전체</button>
            {categories.map(({ id, label }) => (
              <button key={id} aria-pressed={category === id} onClick={() => updateSearch(query, id)}>{label}</button>
            ))}
          </div>
          <button className="bookmark-filter" aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}>
            <Bookmark size={16} aria-hidden="true" /> 관심 장비 <span>{equipment.filter((item) => bookmarks.includes(item.slug)).length}</span>
          </button>
        </div>

        <div className="catalog-results">
          <div className="catalog-results-header">
            <p className="result-count" role="status">장비 <strong>{results.length}</strong>건</p>
            <p>장비를 2~3개 선택해 사양을 비교할 수 있습니다.</p>
          </div>
          {results.length ? (
            <div className="equipment-grid">
              {results.map((item) => (
                <EquipmentCard key={item.slug} item={item}>
                  <div className="card-actions">
                    <button
                      type="button"
                      aria-pressed={comparison.includes(item.slug)}
                      aria-label={`${item.name} 비교`}
                      disabled={comparison.length >= compareLimit && !comparison.includes(item.slug)}
                      onClick={() => toggleComparison(item.slug)}
                    >
                      <Columns2 size={16} aria-hidden="true" /> 비교
                    </button>
                    <button
                      type="button"
                      aria-pressed={bookmarks.includes(item.slug)}
                      aria-label={`${item.name} 관심 장비`}
                      onClick={() => toggleBookmark(item.slug)}
                    >
                      <Bookmark size={16} aria-hidden="true" /> 관심
                    </button>
                  </div>
                </EquipmentCard>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              {savedOnly ? <Bookmark size={34} aria-hidden="true" /> : <SearchX size={34} aria-hidden="true" />}
              <h2>{savedOnly ? "조건에 맞는 관심 장비가 없습니다" : "검색 결과가 없습니다"}</h2>
              <p>{savedOnly ? "장비 카드의 관심 버튼으로 장비를 저장할 수 있습니다." : "검색어를 바꾸거나 다른 분류를 선택해 주세요."}</p>
              <Link href="/equipment/" className="text-link" onClick={() => { setSearchInput(""); setSavedOnly(false); }}>검색 초기화</Link>
            </div>
          )}

          {selected.length > 0 && (
            <div className="compare-bar">
              <div>
                <p aria-live="polite"><strong>{selected.length}개</strong> 장비 선택</p>
                <span>{selected.map((item) => item.name).join(" · ")}</span>
              </div>
              <div className="compare-actions">
                <button className="button button-secondary" onClick={() => { setComparison([]); setShowComparison(false); }}>선택 해제</button>
                <Dialog.Trigger asChild>
                  <button className="button button-primary" disabled={selected.length < 2}>사양 비교</button>
                </Dialog.Trigger>
              </div>
            </div>
          )}

          <Dialog.Portal>
            <Dialog.Overlay className="comparison-overlay" />
            <Dialog.Content className="comparison-panel" onOpenAutoFocus={(event) => {
              event.preventDefault();
              comparisonHeading.current?.focus();
            }}>
              <header className="comparison-heading">
                <Dialog.Title ref={comparisonHeading} tabIndex={-1}>장비 사양 비교</Dialog.Title>
                <Dialog.Close asChild>
                  <button className="button button-secondary"><X data-icon="inline-start" size={16} aria-hidden="true" /> 닫기</button>
                </Dialog.Close>
              </header>
              <Dialog.Description className="comparison-description">선택한 {selected.length}개 장비의 활용 분야와 주요 사양을 확인하세요.</Dialog.Description>
              <p className="comparison-hint">옆으로 스크롤하면 다른 장비의 사양을 볼 수 있습니다.</p>
              <div className="comparison-scroll" role="region" aria-label="선택한 장비 사양" tabIndex={0}>
                <div className="comparison-grid" style={{ gridTemplateColumns: `repeat(${selected.length}, minmax(215px, 1fr))` }}>
                  {selected.map((item) => (
                    <article key={item.slug}>
                      <span className="category-tag">{categoryLabel(item.category)}</span>
                      <h3>{equipmentName(item)}</h3>
                      <p>{item.summary}</p>
                      <p className="comparison-uses"><strong>활용 분야</strong> {item.uses.join(" · ")}</p>
                      <dl className="specifications">
                        {item.specifications.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                      </dl>
                      <Link href={`/equipment/${item.slug}/`} className="text-link">상세 보기 <ArrowRight size={15} aria-hidden="true" /></Link>
                    </article>
                  ))}
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </div>
      </div>
    </Dialog.Root>
  );
}
