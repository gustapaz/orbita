import { it, expect } from "vitest";
import {
  worlds,
  tours,
  worldById,
  position,
  emptyJournal,
  parseJournal,
  journalText,
} from "../src/data";
it("mantém oito mundos únicos com medidas coerentes e descrições completas", () => {
  expect(new Set(worlds.map((w) => w.id)).size).toBe(8);
  for (const w of worlds) {
    expect(w.radius).toBeGreaterThan(0);
    expect(w.year).toBeGreaterThan(0);
    expect(w.moons).toBeGreaterThanOrEqual(0);
    expect(w.description.length).toBeGreaterThan(80);
    expect(w.discovery.length).toBeGreaterThan(80);
  }
});
it("cada expedição tem três destinos existentes e três registros", () => {
  for (const t of tours) {
    expect(t.ids).toHaveLength(3);
    expect(t.notes).toHaveLength(3);
    for (const id of t.ids) expect(worldById(id)).toBeDefined();
  }
});
it("as órbitas mantêm distância do centro e não se sobrepõem", () => {
  const distances = worlds.map((_, i) => Math.hypot(...position(i, 0)));
  expect(new Set(distances.map((d) => Math.round(d * 10))).size).toBe(8);
  for (let i = 0; i < 8; i++)
    expect(Math.hypot(...position(i, 10000))).toBeCloseTo(distances[i]);
});
it("restaura um caderno com favoritos e anotações sem perder conteúdo", () => {
  const j = {
    ...emptyJournal(),
    visited: ["iris"],
    favorites: ["iris"],
    notes: { iris: "O mar parece um segundo céu." },
  };
  expect(parseJournal(JSON.stringify(j))).toEqual(j);
  expect(journalText(j)).toContain("Íris ★");
  expect(journalText(j)).toContain("O mar parece");
});
it.each([
  null,
  "",
  "null",
  "{}",
  "{",
  JSON.stringify({ ...emptyJournal(), visited: ["invasor"] }),
  JSON.stringify({ ...emptyJournal(), favorites: ["iris", "iris"] }),
  JSON.stringify({ ...emptyJournal(), notes: { iris: "x".repeat(281) } }),
])("rejeita dados inválidos: %s", (raw) =>
  expect(parseJournal(raw)).toBeNull(),
);
it("não exporta mundos não visitados e preserva texto literal", () => {
  const j = {
    ...emptyJournal(),
    visited: ["iris"],
    notes: { iris: "<script>texto</script>" },
  };
  const t = journalText(j);
  expect(t).toContain("<script>texto</script>");
  expect(t).not.toContain("Cobalto");
});
