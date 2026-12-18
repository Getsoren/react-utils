import capitalizeFirstLetter from "@/utils/string/capitalizeFirstLetter/capitalizeFirstLetter";

interface CapitalizeWordsOptions {
  /**
   * What also separates two words besides a space, e.g. ["_", "-"] for a name an ERP joins ("MAC_NAOURS_BOCAGE"):
   * the letter after each one takes a capital too.
   */
  separators?: string[];
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&");

/**
 * Capitalize every word of a given string, whatever its case: for a person's name. For a company or an article, whose
 * name may hold acronyms, measures or particles, see `capitalizeName`.
 * Examples:
 *   capitalizeWords("hello world") -> "Hello World"
 *   capitalizeWords("MAC_NAOURS LE-GRAÇAY", { separators: ["_", "-"] }) -> "Mac_Naours Le-Graçay"
 * @param words
 * @param options
 */
const capitalizeWords = (words?: unknown, { separators = [] }: CapitalizeWordsOptions = {}): string => {
  if (!words || typeof words !== "string") {
    return "";
  }

  // The separators are kept at the odd places of the split
  const separatorRegex = new RegExp(`(${[" ", ...separators].map(escapeRegExp).join("|")})`);

  return words
    .toLowerCase()
    .split(separatorRegex)
    .map((part, index) => (index % 2 === 0 ? capitalizeFirstLetter(part) : part))
    .join("");
};

export default capitalizeWords;
