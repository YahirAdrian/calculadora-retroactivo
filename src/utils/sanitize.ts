/**
 * Strips currency symbols and thousand separators from a string,
 * returning a clean numeric string.
 * Example: "$4,000.50" -> "4000.50"
 */
export function sanitizeCurrencyInput(raw: string): string {
  return raw.replace(/[$,]/g, '');
}
