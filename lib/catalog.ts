export const categories = [
  { id: "chemical", label: "물성·성분 분석" },
  { id: "imaging", label: "이미징" },
  { id: "molecular", label: "분자 분석" },
  { id: "preparation", label: "시료 전처리" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export interface Equipment {
  slug: string;
  category: CategoryId;
  name: string;
  englishName: string;
  abbreviation: string;
  image: string;
  summary: string;
  uses: string[];
  specifications: [label: string, value: string][];
}

export function categoryLabel(id: CategoryId) {
  return categories.find((category) => category.id === id)?.label ?? id;
}

export function equipmentName(item: Equipment) {
  return item.abbreviation ? `${item.name} (${item.abbreviation})` : item.name;
}

export function assetPath(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
}
