# Zentials

[![npm version](https://img.shields.io/npm/v/zentials.svg)](https://www.npmjs.com/package/zentials)
[![npm downloads](https://img.shields.io/npm/dm/zentials.svg)](https://www.npmjs.com/package/zentials)
[![license](https://img.shields.io/npm/l/zentials.svg)](https://github.com/CrzxaExe/zentials/blob/main/LICENSE)
[![Socket Badge](https://badge.socket.dev/npm/package/zentials/0.2.0)](https://badge.socket.dev/npm/package/zentials/0.2.0)

A lightweight utility library for JavaScript/TypeScript: string, number, and time formatters plus simple generators. Supports ESM + CommonJS + TypeScript declarations.

```bash
npm install zentials
```

## Usage

Available imports: default `zen`, and named exports `fmt`, `gen`, `mod`, `zorm`, `sprint`, `sprintTag`, `sprintf`.

<details>
<summary>Examples</summary>

```ts
import zen, { fmt, gen, mod, zorm } from "zentials";

console.log(fmt.capitalize("hello world"));
console.log(gen.randomString(12));
console.log(zen.fmt.currency(5_000));
console.log(zorm("hello world").capitalize(true).reverse());
```

```js
const zen = require("zentials");

console.log(zen.fmt.reverse("hello"));
console.log(zen.gen.randomString());
console.log(zen.mod.zorm(1536).bytes());
```

</details>

## `zorm` (chaining)

A small chaining helper for string/number transforms. For strings, each step returns a new wrapper (immutable) and can be used directly as a string (`toString`/coercion).

<details>
<summary>Examples</summary>

```ts
import { zorm } from "zentials";

zorm("hello world").capitalize(true).reverse(); // "dlroW olleH"
console.log(zorm("test-aja").reverse().capitalize(true).clean("-")); // "AjaTset"
zorm("a-b-c").clean(/-/g, " ").value(); // "a b c"
zorm("081234567890").mask({ start: 4, end: 4 }); // "0812****7890"
zorm("hello world").truncate(8); // "hello..."

zorm(1536).bytes();     // "1.5 KB"
zorm(1536).bytes(0);    // "2 KB"
zorm(5_000).currency(); // "5.0K"
```

</details>

## API

### `fmt`

#### `fmt.sprintf(format, ...args)` / `fmt.sprint(...)`
Formats strings with placeholders (`{}`), indexing/slicing, object property access, and simple specifiers. `sprint` can also be used as a tagged template.

<details>
<summary>Examples</summary>

```ts
import { fmt, sprint } from "zentials";

fmt.sprintf("Hello, {}!", "World"); // "Hello, World!"
fmt.sprintf("{} is a {}", "Zentials", "utility"); // "Zentials is a utility"
fmt.sprintf("Value: {.2f}", 3); // "Value: 3.00"
fmt.sprintf("Type: {?}", 3); // "Type: number"

const user = { name: "John Doe", age: 21 };
fmt.sprintf("Name: {name}", user); // "Name: John Doe"
fmt.sprintf("{=?}", user); // "name = John Doe, age = 21"

sprint`Hello ${"World"}!`; // "Hello World!"
```

Available specifiers: `{}`, `{?}`, `{.2f}`, `{:n}`, `{n:m}`, `{name}`, `{outer|inner}`, `{=?}`.

</details>

#### `fmt.currency(value)`
Converts a number to a compact `K`, `M`, `B` format.

<details>
<summary>Examples</summary>

```ts
fmt.currency(500);       // "0.5K"
fmt.currency(5_000);     // "5.0K"
fmt.currency(1_000_000); // "1.0M"
```

</details>

#### `fmt.bytes(value, decimals?)`
Formats a byte size (base 1024) into a human-readable string.

<details>
<summary>Examples</summary>

```ts
fmt.bytes(0);         // "0 B"
fmt.bytes(1024);      // "1 KB"
fmt.bytes(1536);      // "1.5 KB"
fmt.bytes(1_500_000); // "1.43 MB"
```

</details>

#### `fmt.phoneNumber(input, options?)`
Formats a phone number by grouping digits (default group size 4, separator `-`).

<details>
<summary>Examples</summary>

```ts
fmt.phoneNumber("081234567890"); // "0812-3456-7890"
fmt.phoneNumber("081234567890", { separator: " " }); // "0812 3456 7890"
fmt.phoneNumber("+62 812-3456-7890"); // "6281-2345-6789-0"
```

</details>

#### `fmt.capitalize(text, isEach?)`
Capitalizes the first letter, or each word when `isEach = true`.

<details>
<summary>Examples</summary>

```ts
fmt.capitalize("hello world");      // "Hello world"
fmt.capitalize("hello world", true); // "Hello World"
```

</details>

#### `fmt.reverse(text)`
Reverses string characters (Unicode code point based).

<details>
<summary>Examples</summary>

```ts
fmt.reverse("hello"); // "olleh"
```

</details>

#### `fmt.clean(text, regex, replacer?)`
Removes or replaces text matched by a regex or string.

<details>
<summary>Examples</summary>

```ts
fmt.clean("example-text", /-/g);     // "exampletext"
fmt.clean("example-text", "-", " "); // "example text"
```

</details>

#### `fmt.mask(text, options?)`
Masks part of a string while keeping selected start/end characters visible.

<details>
<summary>Examples</summary>

```ts
fmt.mask("081234567890", { start: 4, end: 4 }); // "0812****7890"
fmt.mask("secret"); // "******"
fmt.mask("secret", { start: 2, char: "#" }); // "se####"
```

</details>

#### `fmt.truncate(text, length, suffix?)`
Truncates a string to a maximum length and appends a suffix when truncated.

<details>
<summary>Examples</summary>

```ts
fmt.truncate("hello world", 8);      // "hello..."
fmt.truncate("hello", 10);           // "hello"
fmt.truncate("hello world", 5, "…"); // "hell…"
```

</details>

#### `fmt.customTime(time, format?)`
Formats a `Date`/timestamp/date string using custom tokens.

<details>
<summary>Examples</summary>

```ts
fmt.customTime(new Date("2026-12-03T15:12:30"), "%DD, %dd %MM %YYYY %hh:%mm:%ss");
// "Thu, 03 Dec 2026 15:12:30"
```

Tokens: `%dd`, `%DD`, `%DDDD`, `%hh`, `%mm`, `%ss`, `%MM`, `%MMMM`, `%YYYY`.

</details>

#### `fmt.timeAgo(time, options?)`
Formats time relative to now (past/future), with `long`, `short`, or `compact` styles.

<details>
<summary>Examples</summary>

```ts
const now = Date.now();

fmt.timeAgo(now - 4_000); // "4 seconds ago"
fmt.timeAgo(now - 4_000, { style: "short" }); // "4 sec ago"
fmt.timeAgo(now - 5 * 3_600_000, { style: "compact" }); // "5h"
fmt.timeAgo(now + 2 * 3_600_000); // "in 2 hours"

fmt.timeAgo(new Date("2026-12-01T10:00:00Z"), {
  now: new Date("2026-12-01T12:00:00Z"),
}); // "2 hours ago"
```

Options: `style` (`"long" | "short" | "compact"`, default `"long"`), `now` (`number | Date`).

</details>

#### `fmt.duration(ms, options?)`
Formats a duration (ms) into a human-readable string.

<details>
<summary>Examples</summary>

```ts
fmt.duration(90_061); // "1m 30s"
fmt.duration(90_061, { style: "long" }); // "1 minute 30 seconds"
fmt.duration(90_061, { style: "compact" }); // "1m30s"
fmt.duration(3_661_000, { maxUnits: 3 }); // "1h 1m 1s"
```

Options: `style` (`"short" | "long" | "compact"`, default `"short"`), `maxUnits` (default `2`).

</details>

#### `fmt.parseQuote(text)`
Extracts all text inside double quotes.

<details>
<summary>Examples</summary>

```ts
fmt.parseQuote('example "text again" and "another text"');
// ["text again", "another text"]
```

</details>

### `gen`

#### `gen.randomString(length?, characters?)`
Generates a random string (default length 10, alphanumeric characters).

<details>
<summary>Examples</summary>

```ts
gen.randomString(); // e.g. "BC471Jbfb2"
gen.randomString(6); // e.g. "K91bA2"
gen.randomString(4, "ABC123"); // e.g. "31AB"
```

</details>

#### `gen.cloneObject(value)`
Deep-clones a value using JSON serialization (suitable for JSON-compatible data).

<details>
<summary>Examples</summary>

```ts
const original = { profile: { name: "John", age: 21 } };
const cloned = gen.cloneObject(original);
cloned.profile.name = "Jane";

console.log(original.profile.name); // "John"
console.log(cloned.profile.name);   // "Jane"
```

</details>

## License

Apache-2.0
