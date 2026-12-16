/**
 * The signs of coordinates: a number of degrees ("43°"), minutes followed by a number ("19'16"), or two decimal numbers
 */
const DEGREES = /\d\s*[°º˚]/;
const MINUTES = /\d\s*['’‘′´]\s*\d/;
const TWO_DECIMAL_NUMBERS = /\d[.,]\s?\d.*\D\d+[.,]\s?\d/;

/**
 * Whether a text may hold GPS coordinates, well written or not, alone or next to an address. Wide on purpose: an
 * address search answers coordinates with an unrelated address, so a text with any doubt is better not left to it.
 * An address such as "Lyon 3°" is doubted as well
 */
const mayHoldGpsCoordinates = (text: string): boolean => [DEGREES, MINUTES, TWO_DECIMAL_NUMBERS].some((sign) => sign.test(text));

export default mayHoldGpsCoordinates;
