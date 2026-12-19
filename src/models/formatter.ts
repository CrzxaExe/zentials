import { bytes as fmtBytes, currency as fmtCurrency } from "../formats/number.js";
import {
  capitalize as fmtCap,
  clean as fmtClean,
  mask as fmtMask,
  reverse as fmtRev,
  truncate as fmtTruncate,
} from "../formats/string.js";
import type { MaskOptions } from "../formats/string.js";

/**
 * Chainable string wrapper for quick formatting steps.
 *
 * Each transform returns a new {@link ZormString}, so chaining is immutable.
 * The wrapper string-coerces to the current value, so you usually do not need
 * {@link ZormString.end} when logging or concatenating.
 *
 * @example
 * ```ts
 * zorm("test-aja").reverse().capitalize(true).clean("-"); // "AjaTset"
 * String(zorm("hello").reverse()); // "olleh"
 * ```
 */
export class ZormString {
  private readonly _value: string;

  constructor(value: string) {
    this._value = value;
  }

  /**
   * Capitalize the current string.
   *
   * @param isEach When `true`, capitalize each word; otherwise capitalize only the first character.
   */
  capitalize(isEach: boolean = false): ZormString {
    return new ZormString(fmtCap(this._value, isEach));
  }

  /**
   * Reverse Unicode code points in the current string.
   */
  reverse(): ZormString {
    return new ZormString(fmtRev(this._value));
  }

  /**
   * Replace all matches of `regex` (or a string pattern) with `replacer`.
   *
   * @param regex Pattern or string to replace.
   * @param replacer Replacement text (default: empty string).
   */
  clean(regex: RegExp | string, replacer: string = ""): ZormString {
    return new ZormString(fmtClean(this._value, regex, replacer));
  }

  /**
   * Mask part of the string while keeping selected start/end characters visible.
   */
  mask(options: MaskOptions = {}): ZormString {
    return new ZormString(fmtMask(this._value, options));
  }

  /**
   * Truncate the string to a maximum length.
   */
  truncate(length: number, suffix: string = "..."): ZormString {
    return new ZormString(fmtTruncate(this._value, length, suffix));
  }

  /** Get the current string value. */
  toString(): string {
    return this._value;
  }

  /** Primitive value for coercion (same as {@link ZormString.toString}). */
  valueOf(): string {
    return this._value;
  }

  [Symbol.toPrimitive](hint?: string): string {
    return this._value;
  }

  /** Get the current string value. */
  value(): string {
    return this._value;
  }

  /** @deprecated Prefer {@link ZormString.value} or let the wrapper coerce to string. */
  end(): string {
    return this._value;
  }
}

/**
 * Entry for numeric formatting helpers.
 *
 * Calls return formatted strings (not a chain) because output leaves the numeric context.
 *
 * @example
 * ```ts
 * zorm(1536).bytes(); // "1.5 KB"
 * zorm(5000).currency(); // "5.0K"
 * ```
 */
export class ZormNumber {
  private readonly _value: number;

  constructor(value: number) {
    this._value = value;
  }

  /**
   * Format the number as a human-readable byte size (base 1024).
   *
   * @param decimals Maximum decimal places (default: 2).
   * @returns Formatted byte string.
   */
  bytes(decimals: number = 2): string {
    return fmtBytes(this._value, decimals);
  }

  /**
   * Format the number as a compact currency-like string (K/M/B).
   *
   * @returns Formatted string.
   */
  currency(): string {
    return fmtCurrency(this._value);
  }
}

/** Value type accepted by {@link zorm}. */
export type ZormValue = string | number;

/** Return type of {@link zorm} for a given input. */
export type ZormChain = ZormString | ZormNumber;

/**
 * Create a chaining wrapper (`zorm`) for string or number transforms.
 *
 * Use `zorm` for quick fluent edits; for `sprintf`, `customTime`, `timeAgo`, and
 * other “generator” formatters, use the `fmt` API instead.
 *
 * @example
 * ```ts
 * zorm("hello world").capitalize(true).reverse().end(); // "dlroW olleH"
 * zorm(1536).bytes(); // "1.5 KB"
 * ```
 */
export function zorm(value: string): ZormString;
export function zorm(value: number): ZormNumber;
export function zorm(value: ZormValue): ZormChain {
  if (typeof value === "string") return new ZormString(value);
  if (typeof value === "number") return new ZormNumber(value);
  throw new TypeError("zorm(value) expects a string or number");
}
