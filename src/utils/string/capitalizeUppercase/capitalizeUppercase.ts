import capitalizeFirstLetter from "@/utils/string/capitalizeFirstLetter/capitalizeFirstLetter";

// Particles kept lowercase inside French (and common romance) names, of places as of things.
const PARTICLES = new Set([
  "a",
  "à",
  "au",
  "aux",
  "d",
  "da",
  "de",
  "del",
  "des",
  "di",
  "du",
  "e",
  "el",
  "en",
  "et",
  "l",
  "la",
  "le",
  "les",
  "lès",
  "los",
  "sous",
  "sur",
  "y",
]);

/**
 * A word is a run of anything that is not a separator (space, hyphen, straight or curly apostrophe).
 */
export const WORD_REGEX = /[^\s\-'’]+/g;

/**
 * Capitalizes the words of a text written all in capitals, particles kept lowercase except on the first word, and
 * leaves any other text as written. Internal: what `capitalizeAddress` and `capitalizeName` share.
 * @param text
 * @param isKept - Whether a word is left as written
 */
const capitalizeUppercase = (text: string, isKept: (word: string) => boolean = () => false): string => {
  if (text !== text.toUpperCase()) {
    return text;
  }

  const firstWordOffset = text.search(WORD_REGEX);

  return text.replace(WORD_REGEX, (word, offset: number) => {
    const lowercaseWord = word.toLowerCase();

    if (isKept(word)) {
      return word;
    }

    return offset !== firstWordOffset && PARTICLES.has(lowercaseWord) ? lowercaseWord : capitalizeFirstLetter(lowercaseWord);
  });
};

export default capitalizeUppercase;
