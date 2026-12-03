import { mkdirSync, readFileSync, renameSync, unlinkSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const input = new URL("../data/equipment.json", import.meta.url);
const output = new URL("../public/equipment.sqlite", import.meta.url);
const temporary = new URL(`../public/equipment.sqlite.${process.pid}.tmp`, import.meta.url);
const entries = JSON.parse(readFileSync(input, "utf8"));
const categories = new Set(["chemical", "imaging", "molecular", "preparation"]);

mkdirSync(new URL("../public/", import.meta.url), { recursive: true });
const db = new DatabaseSync(temporary);
try {
  db.exec(`
    CREATE TABLE equipment (
      id INTEGER PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL CHECK (category IN ('chemical', 'imaging', 'molecular', 'preparation')),
      name TEXT NOT NULL,
      english_name TEXT NOT NULL,
      abbreviation TEXT NOT NULL,
      image TEXT NOT NULL,
      summary TEXT NOT NULL,
      uses TEXT NOT NULL CHECK (json_valid(uses)),
      specifications TEXT NOT NULL CHECK (json_valid(specifications))
    ) STRICT;
  `);
  const insert = db.prepare(`
    INSERT INTO equipment (slug, category, name, english_name, abbreviation, image, summary, uses, specifications)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  db.exec("BEGIN");
  for (const item of entries) {
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) ||
      !categories.has(item.category) ||
      typeof item.name !== "string" || !item.name.trim() ||
      !/^\/images\/[\w-]+\.webp$/.test(item.image) ||
      !Array.isArray(item.uses) || !item.uses.every((use) => typeof use === "string") ||
      !Array.isArray(item.specifications) || !item.specifications.every((spec) =>
        Array.isArray(spec) && spec.length === 2 && spec.every((value) => typeof value === "string" && value.trim())
      )
    ) {
      throw new Error(`Invalid equipment record: ${item.slug}`);
    }
    insert.run(item.slug, item.category, item.name, item.englishName, item.abbreviation, item.image, item.summary, JSON.stringify(item.uses), JSON.stringify(item.specifications));
  }
  db.exec("COMMIT");
} catch (error) {
  db.close();
  unlinkSync(temporary);
  throw error;
}
db.close();
renameSync(temporary, output);
console.log(`Generated public equipment catalog with ${entries.length} records.`);
