/**
 * Formats a number with thousands separators (commas) and preserves its fractional part.
 * Returns an empty string if the input is null, undefined, or NaN.
 *
 * @param num - The number to format.
 * @returns A string with comma-separated thousands and a dot as the decimal separator, or an empty string.
 */
export const addThousandsSeparator = (num: number): string => {
  if (num === null || num === undefined || isNaN(num)) return "";

  const [integerPart, fractionalPart] = num.toString().split(".");

  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : formattedInteger;
};
