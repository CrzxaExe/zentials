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
   * String smart formater
   *
   * Smartly format string to replace each {} value,by parameters order.
   * It can access data inside object, format number, get value name and the value type
   *
   * ```text
   * format
   * {}             = acces value
   * {?}            = type of value
   * {=?}           = display variable name and the value
   * {.<number>f}   = float format
   * {<name>|...}   = access inner object
   * ```
   *
   * @param format - Format string
   * @param args - Variables to parse
   * @returns String formated
   *
   * @example
   * ```ts
   * const obj = { name: "John Doe", age: 21 };
   * const test = { outer: { inner: 2 } };
   *
   * console.log(zen.fmt.sprintf("{} there", "hello")); // hello there
   * console.log(zen.fmt.sprintf("Number is {}", 3)); // Number is 3
   * console.log(zen.fmt.sprintf("Type is {?}", 3)); // Type is number
   * console.log(zen.fmt.sprintf("Value: {.2f}", 3)); // 3.00
   * console.log(zen.fmt.sprintf("Type is {}", obj)); // { name: "John Doe", age: 21 }
   * console.log(zen.fmt.sprintf("Type is {name}", obj)); // John Doe
   * console.log(zen.fmt.sprintf("Type is {outer|inner}", test)); // 2
   * console.log(zen.fmt.sprintf("Type is {=?}", test)); // test = { outer: { inner: 2 }}
   * ```
   */
  sprintf: typeof print.sprintf;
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
  currency: typeof number.currency;
  /**
   * Format a number into a human-readable byte size
   *
   * Uses 1024 as the base (1 KB = 1024 B).
   *
   * @param value - Size in bytes
   * @param decimals - Maximum decimal places (default: 2)
   * @returns Formatted byte size
   *
   * @example
   * ```ts
   * console.log(zen.fmt.bytes(1024)); // 1 KB
   * console.log(zen.fmt.bytes(1536)); // 1.5 KB
   * console.log(zen.fmt.bytes(1_500_000)); // 1.43 MB
   * ```
   */
  bytes: typeof number.bytes;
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
