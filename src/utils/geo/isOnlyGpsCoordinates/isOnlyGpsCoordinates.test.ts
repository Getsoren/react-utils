import { describe, expect, it } from "vitest";
import isOnlyGpsCoordinates from "@/utils/geo/isOnlyGpsCoordinates/isOnlyGpsCoordinates";

const COORDINATES = [
  `43°19'16.7"N 5°22'33.4"E`,
  "43°19’16.7”N 5°22’33.4”E",
  `43˚19'16.7"N 5˚22'33.4"E`,
  "43°",
  `43°19'16.7"N 5°22'33`,
  `48°23'25.4"N 4°29'10.0"O`,
  `48°75'99"N 2°21'07.9"E`,
  `N 43°19'16.7" E 5°22'33.4"`,
  `43 19'16"N 5 22'33"E`,
  "48°51.402'N 2°21.132'E",
  "48.8566° N, 2.3522° E",
  "43.321306, 5.375944",
  "43,321306 5,375944",
  "43,321306,5,375944",
  "43. 321306, 5. 375944",
  "(43.321306, 5.375944)",
  "43.321306N 5.375944E",
  "-33.448611 −70.669167",
  "43.321306 Nord 5.375944 Est",
  "Nord 43.321306 Est 5.375944",
  "44.837789 Nord 0.579180 Ouest",
  "GPS : 43.321306, 5.375944",
  "Lat 43.321306 Long 5.375944",
  "latitude: 43.321306 longitude: 5.375944",
];

const UNSIGNED_COORDINATES = [
  "43 321306 5 375944",
  "43·321306 5·375944",
  "43d19m16s N 5d22m33s E",
  "43 19 16.7 N 5 22 33 E",
  "43 Nord 5 Est",
];

const DOUBTFUL_ADDRESSES = [
  "12 cours Lafayette, Lyon 3° 69003",
  "15 rue Paradis Marseille 8° 13008",
  "Rue du 8° E.R., Metz",
  "43.321306, 5.375944 Marseille",
];

const ADDRESSES = [
  "",
  "13003",
  "12 B",
  "N5b 43",
  "D3 12",
  "N 7 12",
  "10 Rue de Rivoli, 75004 Paris",
  "43 Voie Communale N°5, Samoëns",
  "43 Voie Communale N° 5, Samoëns",
  "12, 14 Rue de l'Est",
  "Route départementale 12, PK 4.5",
  "ZA n°2 Ouest, 1400 Onnens",
  "223 Bd Ferdinand de Lesseps, 13003 Marseille, FR",
];

describe("isOnlyGpsCoordinates", () => {
  it.each([...COORDINATES, ...UNSIGNED_COORDINATES])("recognises %s", (text) => {
    expect(isOnlyGpsCoordinates(text)).toBe(true);
  });

  it.each([...DOUBTFUL_ADDRESSES, ...ADDRESSES])("leaves the address %j alone", (text) => {
    expect(isOnlyGpsCoordinates(text)).toBe(false);
  });
});
