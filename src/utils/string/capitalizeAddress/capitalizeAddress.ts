import capitalizeUppercase from "@/utils/string/capitalizeUppercase/capitalizeUppercase";

/**
 * Turns an ALL-CAPS address label into its typographic casing, and leaves anything else untouched:
 * a value already cased correctly ("Saint-Étienne", "rue d'Alésia") must not be reprocessed.
 * Capitals follow toponym rules — after spaces, hyphens and elisions, with particles kept
 * lowercase except on the first word.
 * Returns undefined on empty input so downstream fallbacks (`?? "-"`) keep working.
 * Examples:
 *   capitalizeAddress("RUE DE LA PAIX") -> "Rue de la Paix"
 *   capitalizeAddress("SAINT-ÉTIENNE") -> "Saint-Étienne"
 *   capitalizeAddress("L'HAŸ-LES-ROSES") -> "L'Haÿ-les-Roses"
 * @param value
 */
const capitalizeAddress = (value?: string | null): string | undefined => (value ? capitalizeUppercase(value) : undefined);

export default capitalizeAddress;
