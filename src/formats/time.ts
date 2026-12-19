export type TimeAgoStyle = "long" | "short" | "compact";

export interface TimeAgoOptions {
  /**
   * Output style.
   *
   * - `long`: `"5 hours ago"`
   * - `short`: `"5 hr ago"`
   * - `compact`: `"5h"`
   *
   * @default "long"
   */
  style?: TimeAgoStyle;
  /**
   * Reference time used to measure the distance.
   *
   * Defaults to `Date.now()`. Useful for testing.
   */
  now?: number | Date;
}

export type DurationStyle = "short" | "long" | "compact";

export interface DurationOptions {
  /**
   * Output style.
   *
   * - `short`: `"1m 30s"`
   * - `long`: `"1 minute 30 seconds"`
   * - `compact`: `"1m30s"`
   *
   * @default "short"
   */
  style?: DurationStyle;
  /**
   * Maximum number of units to include.
   *
   * @default 2
   */
  maxUnits?: number;
}

const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;

type TimeUnit = {
  ms: number;
  long: string;
  short: string;
  shortPlural?: string;
  compact: string;
};

const UNITS: TimeUnit[] = [
  { ms: YEAR, long: "year", short: "yr", shortPlural: "yrs", compact: "y" },
  { ms: MONTH, long: "month", short: "mo", shortPlural: "mos", compact: "mo" },
  { ms: WEEK, long: "week", short: "wk", shortPlural: "wks", compact: "w" },
  { ms: DAY, long: "day", short: "day", shortPlural: "days", compact: "d" },
  { ms: HOUR, long: "hour", short: "hr", compact: "h" },
  { ms: MINUTE, long: "minute", short: "min", compact: "m" },
  { ms: SECOND, long: "second", short: "sec", compact: "s" },
];

function timestamp(value: number | string | Date): number {
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;

  return new Date(value).getTime();
}

/**
 * Format a past or future time relative to now.
 *
 * Uses these styles:
 * - `long`: `"4 seconds ago"`, `"5 hours ago"`
 * - `short`: `"4 sec ago"`, `"5 hr ago"`
 * - `compact`: `"5ms"`, `"5h"`, `"5d"`
 *
 * @param time - Date, timestamp, or date string
 * @param options - Output style and reference time
 * @returns Relative time string
 *
 * @example
 * ```ts
 * const now = Date.now();
 *
 * console.log(zen.fmt.timeAgo(now - 4_000)); // 4 seconds ago
 * console.log(zen.fmt.timeAgo(now - 5 * 3_600_000, { style: "long" })); // 5 hours ago
 * console.log(zen.fmt.timeAgo(now - 4_000, { style: "short" })); // 4 sec ago
 * console.log(zen.fmt.timeAgo(now - 5 * 3_600_000, { style: "compact" })); // 5h
 * console.log(zen.fmt.timeAgo(now - 5 * 86_400_000, { style: "compact" })); // 5d
 * console.log(zen.fmt.timeAgo(now - 5, { style: "compact" })); // 5ms
 * console.log(zen.fmt.timeAgo(now + 2 * 3_600_000)); // in 2 hours
 * ```
 */
export function timeAgo(
  time: number | string | Date,
  options: TimeAgoOptions = {},
): string {
  const style = options.style ?? "long";
  const now = options.now === undefined ? Date.now() : timestamp(options.now);
  const target = timestamp(time);

  if (!Number.isFinite(now) || !Number.isFinite(target)) return "Invalid date";

  const diff = target - now;
  const abs = Math.abs(diff);
  const isFuture = diff > 0;

  if (abs < SECOND) {
    if (style === "compact") return `${Math.round(abs)}ms`;

    return isFuture ? "in a moment" : style === "long" ? "just now" : "now";
  }

  const unit = UNITS.find((item) => abs >= item.ms) ?? UNITS[UNITS.length - 1]!;
  const value = Math.max(1, Math.round(abs / unit.ms));

  if (style === "compact") {
    const text = `${value}${unit.compact}`;

    return isFuture ? `in ${text}` : text;
  }

  const label = style === "long"
    ? `${unit.long}${value === 1 ? "" : "s"}`
    : value === 1
      ? unit.short
      : (unit.shortPlural ?? unit.short);

  const text = `${value} ${label}`;

  return isFuture ? `in ${text}` : `${text} ago`;
}

type DurationUnit = {
  ms: number;
  short: string;
  long: string;
  longPlural: string;
  compact: string;
};

const DURATION_UNITS: DurationUnit[] = [
  { ms: DAY, short: "d", long: "day", longPlural: "days", compact: "d" },
  { ms: HOUR, short: "h", long: "hour", longPlural: "hours", compact: "h" },
  { ms: MINUTE, short: "m", long: "minute", longPlural: "minutes", compact: "m" },
  { ms: SECOND, short: "s", long: "second", longPlural: "seconds", compact: "s" },
];

/**
 * Format a millisecond duration into a human-readable string.
 *
 * @param ms - Duration in milliseconds (negative becomes absolute)
 * @param options - Output style and unit count
 * @returns Formatted duration
 *
 * @example
 * ```ts
 * duration(90_061); // "1m 30s"
 * duration(90_061, { style: "long" }); // "1 minute 30 seconds"
 * duration(90_061, { style: "compact" }); // "1m30s"
 * duration(3_661_000, { maxUnits: 3 }); // "1h 1m 1s"
 * ```
 */
export function duration(ms: number, options: DurationOptions = {}): string {
  if (!Number.isFinite(ms)) return "invalid duration";
  const style = options.style ?? "short";
  const maxUnits = Math.max(1, Math.trunc(options.maxUnits ?? 2));
  let remaining = Math.max(0, Math.abs(Math.trunc(ms)));

  const parts: string[] = [];
  for (const unit of DURATION_UNITS) {
    if (remaining < unit.ms && parts.length === 0 && unit.ms !== SECOND) continue;
    if (remaining < unit.ms) continue;
    const amount = Math.floor(remaining / unit.ms);
    remaining -= amount * unit.ms;

    if (style === "long") {
      parts.push(`${amount} ${amount === 1 ? unit.long : unit.longPlural}`);
    } else {
      parts.push(`${amount}${style === "compact" ? unit.compact : unit.short}`);
    }

    if (parts.length >= maxUnits) break;
  }

  if (parts.length === 0) {
    if (style === "long") return "0 seconds";
    return "0s";
  }

  return style === "compact" ? parts.join("") : parts.join(" ");
}
