export * from "./string";
export * from "./number";
export * from "./print";
export * from "./time";
import * as string from "./string";
import * as number from "./number";
import * as print from "./print";
import * as time from "./time";

type Formatters = {
  /**
   * Tagged or call form: auto-detects tagged template vs normal call.
   *
   * - Tagged: `sprint\`Hi ${name}\``
   * - Call: `sprint("Hi {}", name)`
   */
  sprint: typeof print.sprint;
  /**
   * Tagged template formater (same rules as {@link sprintf}).
   */
  sprintTag: typeof print.sprintTag;
  /**
   * String smart formater (call form).
   */
  sprintf: typeof print.sprintf;
  /**
   * Modern currency format, such as 1.0K, 0.5K, 10M and more
   */
  currency: typeof number.currency;
  /**
   * Format a number into a human-readable byte size (base 1024).
   */
  bytes: typeof number.bytes;
  /**
   * Format a phone number by grouping digits (default 4-4-4...).
   */
  phoneNumber: typeof number.phoneNumber;
  /**
   * Capitalize a string
   *
   * Can be set to capitalized first letter or each word.
   *
   * @param text - Input string
   * @param isEach - Is format each word (default: false)
   * @returns Capitalized text
   *
   * @example
   * ```ts
   * console.log(zen.tf.capitalize("example text"));
   * // Example text
   * ```
   */
  capitalize: typeof string.capitalize;
  /**
   * Reversing string
   *
   * @param text - Input string
   * @returns Reversed string
   *
   * @example
   * ```ts
   * console.log(zen.tf.reverse("example text"));
   * // txet elpmaxe
   * ```
   */
  reverse: typeof string.reverse;
  /**
   * Cleaning char from string
   *
   * Replace all matched regex with replacer
   *
   * @param text - Input string
   * @param regex - Regex replacer
   * @param replacer - String or char replacer
   * @returns Cleaned string
   *
   * @example
   * ```ts
   * console.log(zen.tf.clean("example-text", /-/g));
   * // example text
   * ```
   */
  clean: typeof string.clean;
  /**
   * Create formated time string
   *
   * ```ts
   * // %dd   = Date of Month
   * // %DD   = Short Day
   * // %DDDD = Day
   * // %hh   = Hours
   * // %mm   = Minutes
   * // %MM   = Short Month
   * // %MMMM = Month
   * // %YYYY = Full Year
   * ```
   *
   * @param time - Time instance
   * @param format - Template string format
   *
   *
   * @returns Formated time string
   *
   * @example
   * ```ts
   * console.log(zen.tf.customTime(new Date(), "%DD, %hh:%mm %dd %MM %YYYY"));
   * // Thu, 03:12 03 Dec 2026
   * ```
   */
  customTime: typeof string.customTime;
  /**
   * Format a past or future time relative to now
   *
   * Available styles:
   * - `long`: "4 seconds ago", "5 hours ago"
   * - `short`: "4 sec ago", "5 hr ago"
   * - `compact`: "5ms", "5h", "5d"
   *
   * @param time - Date, timestamp, or date string
   * @param options - Output style and reference time
   * @returns Relative time string
   *
   * @example
   * ```ts
   * console.log(zen.fmt.timeAgo(Date.now() - 4_000)); // 4 seconds ago
   * console.log(zen.fmt.timeAgo(Date.now() - 5 * 3_600_000, { style: "short" })); // 5 hr ago
   * console.log(zen.fmt.timeAgo(Date.now() - 5 * 86_400_000, { style: "compact" })); // 5d
   * ```
   */
  timeAgo: typeof time.timeAgo;
  /**
   * Format a millisecond duration into a human-readable string.
   */
  duration: typeof time.duration;
  /**
   * Parse quote text in the strings
   *
   * @param text - Input string
   *
   * @example
   * ```ts
   * console.log(zen.fmt.parseQuote(`example "text again" yeah`)) // ["text again"]
   * ```
   */
  parseQuote: typeof string.parseQuote;
  /**
   * Mask part of a string, keeping selected start/end characters visible.
   */
  mask: typeof string.mask;
  /**
   * Truncate a string to a maximum length.
   */
  truncate: typeof string.truncate;
};

/**
 * Formator utility
 */
const fmt: Formatters = {
  ...string,
  ...number,
  ...print,
  ...time,
}

export default fmt;
