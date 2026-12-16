import { describe, expect, it } from "vitest";
import parseGpsCoordinates from "@/utils/geo/parseGpsCoordinates/parseGpsCoordinates";

describe("parseGpsCoordinates", () => {
  it.each([
    ["as maps copy them", `48°51'24.1"N 2°21'07.9"E`, 48.856694, 2.352194],
    ["separated by a comma", `48°51'24.1"N, 2°21'07.9"E`, 48.856694, 2.352194],
    ["with typographic marks", "48°51’24.1”N 2°21’07.9”E", 48.856694, 2.352194],
    ["with primes and spaces", " 48° 51′ 24,1″ N  2° 21′ 07,9″ E ", 48.856694, 2.352194],
    ["with doubled apostrophes", "48°51'24.1''N 2°21'07.9''E", 48.856694, 2.352194],
    ["with the ring and the accents some keyboards type", "48˚51´24.1´´N 2˚21´07.9´´E", 48.856694, 2.352194],
    ["without seconds", "48°51'N 2°21'E", 48.85, 2.35],
    ["in the south and the west", `33°26'55.0"S 70°40'09.0"W`, -33.448611, -70.669167],
    ["in decimal degrees", "48.856694, 2.352194", 48.856694, 2.352194],
    ["in decimal degrees, separated by a space", "-33.448611 -70.669167", -33.448611, -70.669167],
    ["with decimal commas", "48,856694 2,352194", 48.856694, 2.352194],
    ["with decimal commas, separated by a comma", "48,856694, 2,352194", 48.856694, 2.352194],
    ["with decimal commas, separated by a semicolon", "-33,448611;-70,669167", -33.448611, -70.669167],
    ["with seconds rounded up to sixty", `48°51'60.0"N 2°21'00.0"E`, 48.866667, 2.35],
    ["at the edge of the map", `90°00'00.0"S 180°00'00.0"W`, -90, -180],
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
    "48,856694",
    "48,856694,2,352194",
    "12, 75004 Paris",
    `48°60'00.0"N 2°21'07.9"E`,
    `48°51'24.1"N 2°75'07.9"E`,
    `48°51'60.1"N 2°21'07.9"E`,
    `48°51'24.1"N 2°21'99"E`,
    `90°00'00.1"N 2°21'07.9"E`,
    `48°51'24.1"N 4°29'10.0"O`,
  ])("leaves %j alone", (text) => {
    expect(parseGpsCoordinates(text)).toBeNull();
  });
});
