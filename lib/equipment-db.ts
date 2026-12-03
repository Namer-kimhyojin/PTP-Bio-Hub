import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import type { Equipment } from "./catalog";

type DatabaseRow = Omit<Equipment, "uses" | "specifications"> & { uses: string; specifications: string };

export function listEquipment(): Equipment[] {
  const database = new DatabaseSync(path.join(process.cwd(), "public/equipment.sqlite"), { readOnly: true });
  try {
    const rows = database.prepare(`
      SELECT slug, category, name, english_name AS englishName, abbreviation, image, summary, uses, specifications
      FROM equipment
      ORDER BY id
    `).all() as unknown as DatabaseRow[];
    return rows.map((row) => ({ ...row, uses: JSON.parse(row.uses) as Equipment["uses"], specifications: JSON.parse(row.specifications) as Equipment["specifications"] }));
  } finally {
    database.close();
  }
}
