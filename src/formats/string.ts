import { TIME_CONST } from "../constants/time";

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
export function capitalize(text: string, isEach: boolean = false): string {
  return isEach ? text.toLowerCase().replace(/\b\w/g, char => char.toUpperCase()) : text.charAt(0).toUpperCase() + text.slice(1);
}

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
export function reverse(text: string): string {
  return [...text].reverse().join("");
}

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
export function clean(text: string, regex: RegExp | string, replacer: string = ''): string {
  return text.replace(regex, replacer);
}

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
export function customTime(time: number | string | Date, format: string = "%DD, %hh:%mm %MM %YYYY"): string {
  const date: Date = time instanceof Date ? time
    : ["string","number"].includes(typeof time) ? new Date(time)
    : new Date();

  const result = format
    .replace(/\%hh/g, date.getHours().toString().padStart(2, "0"))
    .replace(/\%mm/g, date.getMinutes().toString().padStart(2, "0"))
    .replace(/\%ss/g, date.getSeconds().toString().padStart(2, "0"))
    .replace(/\%DDDD/g, TIME_CONST.days[date.getDay()])
    .replace(/\%DD/g, TIME_CONST.shortDays[date.getDay()])
    .replace(/\%dd/g, date.getDate().toString())
    .replace(/\%MM/g, TIME_CONST.shortMonths[date.getMonth()])
    .replace(/\%MMMM/g, TIME_CONST.months[date.getMonth()])
    .replace(/\%YYYY/g, date.getFullYear().toString())

  return result;
}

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
export function parseQuote(text: string): string[] {
  return [...text.matchAll(/"([^"]*)"/g)].map((e) => e[1]!);
}
