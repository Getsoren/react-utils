import { describe, expect, it } from "vitest";
import capitalizeName from "../capitalizeName";

describe("capitalizeName", () => {
  it("capitalizes the words of a name written in capitals, its small words in lower case", () => {
    expect(["KILOUTOU - QUETIGNY", "ÉTAIS DE MAÇON"].map((name) => capitalizeName(name))).toEqual([
      "Kiloutou - Quetigny",
      "Étais de Maçon",
    ]);
  });

  it("leaves a catalog's note between brackets or parentheses as written", () => {
    expect(capitalizeName("PELLE À PNEUS 10-11T [avec chauffeur]")).toBe("Pelle à Pneus 10-11T [avec chauffeur]");
    expect(capitalizeName("NACELLE (ÉLEC) 12M")).toBe("Nacelle (ÉLEC) 12M");
  });

  it("leaves a name in mixed case as written, its acronyms with it", () => {
    expect(["Dumper diesel gyrabenne CU 6.0 t", "Mini-pelle 2,7 t + godets"].map((name) => capitalizeName(name))).toEqual([
      "Dumper diesel gyrabenne CU 6.0 t",
      "Mini-pelle 2,7 t + godets",
    ]);
  });

  it("leaves a word with a digit as written, a measure or a model", () => {
    expect(["GODET DE CURAGE - PELLE 7-14T", "PLAQUE VIBRANTE 76KG PQ1 ESS."].map((name) => capitalizeName(name))).toEqual([
      "Godet de Curage - Pelle 7-14T",
      "Plaque Vibrante 76KG PQ1 Ess.",
    ]);
  });

  it("leaves a single word as written when asked to, an acronym for all it knows, its note not counted", () => {
    expect(capitalizeName("KILOUTOU")).toBe("Kiloutou");
    expect(["PEMP", "PEMP [avec chauffeur]", "NACELLE PEMP"].map((name) => capitalizeName(name, { keepSingleWord: true }))).toEqual([
      "PEMP",
      "PEMP [avec chauffeur]",
      "Nacelle Pemp",
    ]);
  });
});
