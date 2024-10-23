/**
 * Formats a number or string as a localized numeric string with optional decimal places.
 * @param amount The number or string to format.
 * @param decimalPlaces (Optional) The number of decimal places to display. Must be a positive integer.
 *   Defaults to null, which uses the default decimal places based on the type of `amount`.
 * @throws {Error} If `decimalPlaces` is provided but not a positive integer.
 * @returns A string representing the formatted number.
 */

export function formatAmount(
  amount?: number | string,
  decimalPlaces?: number
): string {
  if (!+(amount?.toString()?.replaceAll(",", "") || ""))
    return amount ? `${amount}` : "";

  let defaultDecimalPlaces = Number.isInteger(amount) ? 0 : 2;

  if (decimalPlaces === 0) {
    defaultDecimalPlaces = 0;
  } else if (typeof amount === "string") {
    const parseAmount = !amount.toString().includes(".")
      ? parseInt(amount)
      : formattedAmountToNumber(amount);
    defaultDecimalPlaces = Number.isInteger(parseAmount) ? 0 : 2;
  } else if (!isPositiveInteger(decimalPlaces) && decimalPlaces) {
    throw new Error("decimalPlaces must be a positive integer.");
  }

  const formatter = new Intl.NumberFormat("en-US", {
    style: "decimal",
    minimumFractionDigits: decimalPlaces || defaultDecimalPlaces,
    maximumFractionDigits: decimalPlaces || defaultDecimalPlaces,
  });

  const numericAmount =
    typeof amount === "string"
      ? parseFloat(formattedAmountToNumber(amount))
      : amount || 0;

  return formatter.format(numericAmount);
}

/**
 * Checks if the given value is a positive integer.
 * @param value The value to check.
 * @returns True if the value is a positive integer, false otherwise.
 */
export function isPositiveInteger(value?: number): boolean {
  return (Number.isInteger(value) && (value || -1) > 0) || value == 0;
}

export function formattedAmountToNumber(amount?: string | number) {
  const cleanAmount = amount?.toString()?.replaceAll(",", "");

  return cleanAmount || "";
}
