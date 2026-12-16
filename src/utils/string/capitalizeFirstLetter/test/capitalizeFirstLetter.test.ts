import { describe, expect, it } from "vitest";
import capitalizeFirstLetter from "../capitalizeFirstLetter";

describe("capitalizeFirstLetter", () => {
  it("should uppercase the first letter of a string", () => {
    expect(capitalizeFirstLetter("mini pelle 1,5 T")).toBe("Mini pelle 1,5 T");
  });

  it("should keep the rest of the string as written", () => {
    expect(capitalizeFirstLetter("PEMP 12m")).toBe("PEMP 12m");
    expect(capitalizeFirstLetter("groupe 60 kVA")).toBe("Groupe 60 kVA");
  });

  it("should uppercase an accented first letter", () => {
    expect(capitalizeFirstLetter("électrique")).toBe("Électrique");
  });

  it("should return an empty string if the input is null, undefined or empty", () => {
    expect(capitalizeFirstLetter(null)).toBe("");
    expect(capitalizeFirstLetter(undefined)).toBe("");
    expect(capitalizeFirstLetter("")).toBe("");
  });

  it("should return an empty string if the input is not a string", () => {
    expect(capitalizeFirstLetter(42)).toBe("");
  });
});
