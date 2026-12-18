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
});
