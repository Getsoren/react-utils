import { describe, expect, it } from "vitest";
import capitalizeWords from "../capitalizeWords";

describe("capitalizeWords", () => {
  it("should capitalize all words in a single lowercase word", () => {
    expect(capitalizeWords("hello")).toBe("Hello");
  });

  it("should capitalize all words in a single uppercase word", () => {
    expect(capitalizeWords("HELLO")).toBe("Hello");
  });

  it("should capitalize all words in a sentence with multiple words", () => {
    expect(capitalizeWords("hello world")).toBe("Hello World");
  });

  it("should handle multiple spaces between words", () => {
    expect(capitalizeWords("hello    world")).toBe("Hello    World");
  });

  it("should handle leading and trailing spaces", () => {
    expect(capitalizeWords("  hello world  ")).toBe("  Hello World  ");
  });

  it("should return an empty string if input is an empty string", () => {
    expect(capitalizeWords("")).toBe("");
  });

  it("should return an empty string if input is not a string", () => {
    expect(capitalizeWords(123)).toBe("");
    expect(capitalizeWords(undefined)).toBe("");
    expect(capitalizeWords(null)).toBe("");
    expect(capitalizeWords({})).toBe("");
    expect(capitalizeWords([])).toBe("");
  });

  it("should keep a word joined by another sign as one word by default", () => {
    expect(capitalizeWords("MAC_NAOURS LE-GRAÇAY")).toBe("Mac_naours Le-graçay");
  });

  it("should capitalize the words joined by the separators it is given", () => {
    expect(capitalizeWords("MAC_NAOURS_BOCAGE_AEP_26_30", { separators: ["_", "-"] })).toBe("Mac_Naours_Bocage_Aep_26_30");
    expect(capitalizeWords("RHZ NOHANT LE Graçay-0912", { separators: ["_", "-"] })).toBe("Rhz Nohant Le Graçay-0912");
    expect(capitalizeWords("saint-jean-de-luz", { separators: ["-"] })).toBe("Saint-Jean-De-Luz");
  });

  it("should take a separator that means something in a regular expression as written", () => {
    expect(capitalizeWords("a.b|c", { separators: ["."] })).toBe("A.B|c");
  });

  it("should lowercase a word holding a digit by default", () => {
    expect(capitalizeWords("09MAG370_ERREUR", { separators: ["_"] })).toBe("09mag370_Erreur");
  });

  it("should leave a word holding a digit as written when asked", () => {
    const options = { keepWordsWithDigits: true, separators: ["_", "-"] };

    expect(capitalizeWords("09MAG370_ERREUR RÉORG - MAGASIN GIRONDE", options)).toBe("09MAG370_Erreur Réorg - Magasin Gironde");
    expect(capitalizeWords("17110TLE_TLE MANCHE - T. VARIN", options)).toBe("17110TLE_Tle Manche - T. Varin");
    expect(capitalizeWords("PELLE 7-14T", options)).toBe("Pelle 7-14T");
    expect(capitalizeWords("RHZ NOHANT LE Graçay-0912", options)).toBe("Rhz Nohant Le Graçay-0912");
  });
});
