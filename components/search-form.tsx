import { Search } from "lucide-react";
import { assetPath } from "../lib/catalog";

export function SearchForm() {
  return (
    <form className="hero-search" action={assetPath("/equipment/")} method="get" role="search">
      <Search size={21} aria-hidden="true" />
      <label className="sr-only" htmlFor="home-search">장비 검색</label>
      <input id="home-search" type="search" name="q" placeholder="장비명 또는 분석 키워드를 입력하세요" maxLength={100} />
      <button type="submit">검색</button>
    </form>
  );
}
