import capitalizeFirstLetter from "@/utils/string/capitalizeFirstLetter/capitalizeFirstLetter";

/**
 * Capitalize every word of a given string, whatever its case: for a person's name. For a company or an article, whose
 * name may hold acronyms, measures or particles, see `capitalizeName`.
 * Example: capitalizeWords("hello world") -> "Hello World"
 * @param words
 */
const capitalizeWords = (words?: unknown): string => {
  if (!words || typeof words !== "string") {
    return "";
  }

  return words?.toLowerCase().split(" ").map(capitalizeFirstLetter).join(" ");
};

export default capitalizeWords;
