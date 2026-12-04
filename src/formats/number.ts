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
