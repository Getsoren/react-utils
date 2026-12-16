import mayHoldGpsCoordinates from "@/utils/geo/mayHoldGpsCoordinates/mayHoldGpsCoordinates";

/**
 * Several numbers, and the name of a road ("N5b 43", "D 12") that has some as well
 */
const TWO_NUMBERS = /\d\D+\d/;
const ROAD_NAME = /^\s*[a-z]\s?\d/i;

/**
 * Words that go with coordinates, and any other word of an address
 */
const COORDINATE_WORDS = /\b(?:nord|north|sud|south|est|east|ouest|west|gps|lat(?:itude)?|long?(?:gitude)?|lng)\b/gi;
const WORD = /[a-zà-ÿ]{2}/i;

/**
 * Whether a text is nothing but GPS coordinates, well written or not: no street nor town goes with them. True from the
 * first degrees typed, and for coordinates `parseGpsCoordinates` refuses. Several numbers alone are coordinates even
 * without their signs ("43 321306 5 375944"), a single one may be a postal code
 */
const isOnlyGpsCoordinates = (text: string): boolean =>
  (mayHoldGpsCoordinates(text) || (TWO_NUMBERS.test(text) && !ROAD_NAME.test(text))) && !WORD.test(text.replace(COORDINATE_WORDS, ""));

export default isOnlyGpsCoordinates;
