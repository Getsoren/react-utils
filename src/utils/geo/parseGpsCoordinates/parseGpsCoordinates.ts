/**
 * A point on the map, in decimal degrees
 */
export interface GpsCoordinates {
  lat: number;
  lng: number;
}

/**
 * "43.321306, 5.375944": decimals are required, so that two plain numbers are not read as a point
 */
const DECIMAL_PAIR = /^(-?\d{1,2}\.\d+)(?:\s*[,;]\s*|\s+)(-?\d{1,3}\.\d+)$/;

/**
 * "43,321306 5,375944", with decimal commas: a comma alone cannot separate the two numbers, a space or a semicolon does
 */
const COMMA_DECIMAL_PAIR = /^(-?\d{1,2},\d+)(?:\s*;\s*|,?\s+)(-?\d{1,3},\d+)$/;

/**
 * One side of a point as maps copy it, seconds optional: 43°19'16.7"N, with straight or typographic marks
 */
const DMS_ANGLE = String.raw`(\d{1,3})\s*[°º˚]\s*(\d{1,2})\s*['’′´]\s*(?:(\d{1,2}(?:[.,]\d+)?)\s*(?:["”″]|''|’’|′′|´´)\s*)?`;
const DMS_PAIR = new RegExp(String.raw`^${DMS_ANGLE}([NS])\s*[,;]?\s*${DMS_ANGLE}([EW])$`, "i");

const toNumber = (text: string): number => Number(text.replace(",", "."));

/**
 * Null when the minutes or the seconds run over: a typing mistake must not move the point somewhere else. Sixty
 * seconds are kept, what maps write when they round 59.99 up
 */
const toDecimalDegrees = (hemisphere: string, degrees: string, minutes: string, seconds = "0"): number | null => {
  if (Number(minutes) >= 60 || toNumber(seconds) > 60) {
    return null;
  }

  const degreesSum = Number(degrees) + Number(minutes) / 60 + toNumber(seconds) / 3600;
  // Seven decimals are a centimetre: the rest is division noise
  const value = Number(degreesSum.toFixed(7));
  return /[SW]/i.test(hemisphere) ? -value : value;
};

const readCoordinates = (text: string): GpsCoordinates | null => {
  const dms = text.match(DMS_PAIR);

  if (dms) {
    const [, latDegrees, latMinutes, latSeconds, latHemisphere, lngDegrees, lngMinutes, lngSeconds, lngHemisphere] = dms;
    const lat = toDecimalDegrees(latHemisphere, latDegrees, latMinutes, latSeconds);
    const lng = toDecimalDegrees(lngHemisphere, lngDegrees, lngMinutes, lngSeconds);
    return lat === null || lng === null ? null : { lat, lng };
  }

  const decimal = text.match(DECIMAL_PAIR) ?? text.match(COMMA_DECIMAL_PAIR);
  return decimal && { lat: toNumber(decimal[1]), lng: toNumber(decimal[2]) };
};

/**
 * The point a text gives as GPS coordinates, latitude first, in degrees, minutes and seconds or in decimal degrees.
 * Null when the text is anything else, or a point that is not on the map
 */
const parseGpsCoordinates = (text: string): GpsCoordinates | null => {
  const coordinates = readCoordinates(text.trim());
  return coordinates && Math.abs(coordinates.lat) <= 90 && Math.abs(coordinates.lng) <= 180 ? coordinates : null;
};

export default parseGpsCoordinates;
