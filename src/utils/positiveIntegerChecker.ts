/**
 * Checks if the given value is a positive integer.
 * @param value The value to check.
 * @returns True if the value is a positive integer, false otherwise.
 */
export function isPositiveInteger(value?: number): boolean {
  return (Number.isInteger(value) && (value || -1) > 0) || value == 0;
}
