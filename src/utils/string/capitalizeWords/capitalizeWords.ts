import capitalizeFirstLetter from "@/utils/string/capitalizeFirstLetter/capitalizeFirstLetter";

interface CapitalizeWordsOptions {
  /**
   * What also separates two words besides a space, e.g. ["_", "-"] for a name an ERP joins ("MAC_NAOURS_BOCAGE"):
   * the letter after each one takes a capital too.
   */
  separators?: string[];
  /**
   * Leaves a word holding a digit as written: a code or a reference ("09MAG370", "7-14T"), which reads wrong in
   * lowercase.
   */
  keepWordsWithDigits?: boolean;
}

/**
 * A text as a regular expression reads it literally.
 */
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&");

/**
 * Capitalize every word of a given string, whatever its case: for a person's name. For a company or an article, whose
 * name may hold acronyms, measures or particles, see `capitalizeName`.
 * Examples:
 *   capitalizeWords("hello world") -> "Hello World"
 *   capitalizeWords("MAC_NAOURS LE-GRAÇAY", { separators: ["_", "-"] }) -> "Mac_Naours Le-Graçay"
 *   capitalizeWords("09MAG370_ERREUR", { keepWordsWithDigits: true, separators: ["_"] }) -> "09MAG370_Erreur"
 * @param words
 * @param options
 */
const capitalizeWords = (words?: unknown, { separators = [], keepWordsWithDigits = false }: CapitalizeWordsOptions = {}): string => {
  if (!words || typeof words !== "string") {
    return "";
  }

  // The separators are kept at the odd places of the split
  const separatorRegex = new RegExp(`(${[" ", ...separators].map(escapeRegExp).join("|")})`);

  return words
    .split(separatorRegex)
    .map((part, index) => {
      if (index % 2 === 1 || (keepWordsWithDigits && /\d/.test(part))) {
        return part;
      }

      return capitalizeFirstLetter(part.toLowerCase());
    })
    .join("");
};

export default capitalizeWords;
