import capitalizeUppercase, { WORD_REGEX } from "@/utils/string/capitalizeUppercase/capitalizeUppercase";

/**
 * The notes of a name, between brackets or parentheses.
 */
const NOTE_REGEX = /(\[[^\]]*\]|\([^)]*\))/;

interface CapitalizeNameOptions {
  /**
   * Leaves a name of a single word as written: an acronym ("PEMP") cannot be told from a word. For a catalog's
   * articles, not for a company, whose name is often a single word in capitals ("KILOUTOU").
   */
  keepSingleWord?: boolean;
}

/**
 * Capitalizes the name of a company or an article stored all in capitals, as an ERP or a catalog sends it.
 * Left as written: a name in mixed case, a word with a digit (a measure, a model), and a note between brackets or
 * parentheses. Unlike `capitalizeWords`, which rewrites any text and capitalizes every word, "de" included.
 * Examples:
 *   capitalizeName("KILOUTOU - QUETIGNY") -> "Kiloutou - Quetigny"
 *   capitalizeName("GODET DE CURAGE - PELLE 7-14T") -> "Godet de Curage - Pelle 7-14T"
 *   capitalizeName("PEMP", { keepSingleWord: true }) -> "PEMP"
 * @param name
 * @param options
 */
const capitalizeName = (name: string, { keepSingleWord = false }: CapitalizeNameOptions = {}): string => {
  // The notes come out at the odd places of the split
  const parts = name.split(NOTE_REGEX);
  const words = parts.flatMap((part, index) => (index % 2 === 0 ? (part.match(WORD_REGEX) ?? []) : []));

  if (keepSingleWord && words.length === 1) {
    return name;
  }

  return parts.map((part, index) => (index % 2 === 0 ? capitalizeUppercase(part, (word) => /\d/.test(word)) : part)).join("");
};

export default capitalizeName;
