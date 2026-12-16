/**
 * Modern currency format, such as 1.0K, 0.5K, 10M and more
 *
 * @param value - Amount
 * @returns Currency format
 *
 * @example
 * ```ts
 * console.log(zen.fmt.currency(500)); // 0.5K
 * console.log(zen.fmt.currency(5_000)); // 5.0K
 * console.log(zen.fmt.currency(500_000)); // 0.5M
 * ```
 */
export function currency(value: number): string {
  let result: string = "";

  if (value < 100) result = `${value}`;
  else if (value >= 100 && value < 10_000) result = `${(value / 1_000).toFixed(1)}K`;
  else if (value >= 10_000 && value < 100_000) result = `${(value / 1_000).toFixed(0)}K`;
  else if (value >= 100_000 && value < 1_000_000) result = `${(value / 1_000_000).toFixed(1)}M`;
  else if (value >= 1_000_000 && value < 10_000_000) result = `${(value / 1_000_000).toFixed(1)}M`;
  else if (value >= 10_000_000 && value < 100_000_000) result = `${(value / 1_000_000).toFixed(0)}M`;
  else if (value >= 100_000_000 && value < 1_000_000_000) result = `${(value / 1_000_000_000).toFixed(1)}B`;
  else result = `${(value / 1_000_000_000).toFixed(0)}B`;

  return result;
}

const BYTE_UNITS = ["B", "KB", "MB", "GB", "TB", "PB", "EB"] as const;

/**
 * Format a number into a human-readable byte size.
 *
 * Uses 1024 as the base (1 KB = 1024 B) and trims trailing zeros.
 *
 * @param value - Size in bytes
 * @param decimals - Maximum decimal places (default: 2)
 * @returns Formatted byte size
 *
 * @example
 * ```ts
 * console.log(zen.fmt.bytes(0)); // 0 B
 * console.log(zen.fmt.bytes(512)); // 512 B
 * console.log(zen.fmt.bytes(1024)); // 1 KB
 * console.log(zen.fmt.bytes(1536)); // 1.5 KB
 * console.log(zen.fmt.bytes(1_500_000)); // 1.43 MB
 * ```
 */
export function bytes(value: number, decimals: number = 2): string {
  if (!Number.isFinite(value)) return "0 B";

  const sign = value < 0 ? "-" : "";
  let size = Math.abs(value);
  let unit = 0;

  while (size >= 1024 && unit < BYTE_UNITS.length - 1) {
    size /= 1024;
    unit += 1;
  }

  const places = Number.isFinite(decimals)
    ? Math.min(10, Math.max(0, Math.trunc(decimals)))
    : 2;

  const [whole, fraction] = size.toFixed(places).split(".");
  const trimmed = fraction?.replace(/0+$/, "");
  const number = trimmed ? `${whole}.${trimmed}` : whole;

  return `${sign}${number} ${BYTE_UNITS[unit]}`;
}

export interface PhoneNumberOptions {
  /** Separator between digit groups (default: "-"). */
  separator?: string;
}

/**
 * Format a phone number string/number by grouping digits.
 *
 * Non-digit characters are removed. Digits are grouped from the start as `4-4-4-...`
 * (or using the given separator). For typical 10–13 digit numbers this gives
 * readable forms like `0812-3456-7890`.
 *
 * @param input - Phone number input (digits, spaces, dashes allowed)
 * @param options - Formatting options
 * @returns Formatted phone number string
 *
 * @example
 * ```ts
 * console.log(zen.fmt.phoneNumber("081234567890")); // "0812-3456-7890"
 * console.log(zen.fmt.phoneNumber("081234567890", { separator: " " })); // "0812 3456 7890"
 * console.log(zen.fmt.phoneNumber(6281234567890)); // "6281-2345-6789-0"
 * ```
 */
export function phoneNumber(
  input: string | number,
  options: PhoneNumberOptions = {},
): string {
  const digits = String(input).replace(/\D/g, "");
  if (!digits) return "";

  const sep = options.separator ?? "-";
  const groups: string[] = [];

  for (let i = 0; i < digits.length; i += 4) {
    groups.push(digits.slice(i, i + 4));
  }

  return groups.join(sep);
}
