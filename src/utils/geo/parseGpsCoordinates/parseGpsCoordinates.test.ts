import { describe, expect, it } from "vitest";
import parseGpsCoordinates from "@/utils/geo/parseGpsCoordinates/parseGpsCoordinates";

describe("parseGpsCoordinates", () => {
  it.each([
    ["as maps copy them", `48°51'24.1"N 2°21'07.9"E`, 48.856694, 2.352194],
    ["separated by a comma", `48°51'24.1"N, 2°21'07.9"E`, 48.856694, 2.352194],
    ["with typographic marks", "48°51’24.1”N 2°21’07.9”E", 48.856694, 2.352194],
    ["with primes and spaces", " 48° 51′ 24,1″ N  2° 21′ 07,9″ E ", 48.856694, 2.352194],
    ["with doubled apostrophes", "48°51'24.1''N 2°21'07.9''E", 48.856694, 2.352194],
    ["without seconds", "48°51'N 2°21'E", 48.85, 2.35],
    ["in the south and the west", `33°26'55.0"S 70°40'09.0"W`, -33.448611, -70.669167],
    ["in decimal degrees", "48.856694, 2.352194", 48.856694, 2.352194],
    ["in decimal degrees, separated by a space", "-33.448611 -70.669167", -33.448611, -70.669167],
  ])("reads coordinates %s", (_, text, lat, lng) => {
    const coordinates = parseGpsCoordinates(text);

    expect(coordinates?.lat).toBeCloseTo(lat, 5);
    expect(coordinates?.lng).toBeCloseTo(lng, 5);
  });

  it.each([
    "10 Rue de Rivoli, 75004 Paris",
    "75004",
    "12 75004",
    "",
    `48°51'24.1"N`,
    "95.5, 2.35",
    "48.85, 190.5",
    "48.856694, 2.352194 Paris",
  ])("leaves %j alone", (text) => {
    expect(parseGpsCoordinates(text)).toBeNull();
  });
});
