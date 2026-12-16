# Zentials

[![npm version](https://img.shields.io/npm/v/zentials.svg)](https://www.npmjs.com/package/zentials)
[![npm downloads](https://img.shields.io/npm/dm/zentials.svg)](https://www.npmjs.com/package/zentials)
[![license](https://img.shields.io/npm/l/zentials.svg)](https://github.com/CrzxaExe/zentials/blob/main/LICENSE)
[![Socket Badge](https://badge.socket.dev/npm/package/zentials/0.1.3)](https://badge.socket.dev/npm/package/zentials/0.1.3)

Zentials is a lightweight utility library for JavaScript and TypeScript, with handy formatting and value-generation functions.

The package supports ESM and CommonJS and includes TypeScript declarations. You can download and install it from npm:

```bash
npm install zentials
```

## Usage

### ESM / TypeScript

```ts
import zen, { fmt, gen, mod, zorm } from "zentials";

console.log(fmt.capitalize("hello world"));
console.log(gen.randomString(12));
console.log(zen.fmt.currency(5_000));
console.log(zorm("hello world").capitalize(true).reverse());
```

### CommonJS

```js
const zen = require("zentials");

console.log(zen.fmt.reverse("hello"));
console.log(zen.gen.randomString());
console.log(zen.mod.zorm(1536).bytes());
```

## Chaining with `zorm`

`zorm` is a small chaining helper for quick string/number transforms (available as `zorm`, `mod.zorm`, and `zen.mod.zorm`).

For strings, each step returns a new wrapper (immutable chaining). The wrapper string-coerces to the current value, so you can use it directly in logs/templates or call `.value()` / `.toString()`.

```ts
import { zorm } from "zentials";

zorm("hello world").capitalize(true).reverse(); // "dlroW olleH"
console.log(zorm("test-aja").reverse().capitalize(true).clean("-")); // "AjaTset"
zorm("a-b-c").clean(/-/g, " ").value(); // "a b c"

zorm(1536).bytes();     // "1.5 KB"
zorm(1536).bytes(0);    // "2 KB"
zorm(5_000).currency(); // "5.0K"
```

## API

### `fmt`

#### `fmt.sprintf(format, ...args)`

Formats a string using placeholders.

```ts
import { fmt } from "zentials";

fmt.sprintf("Hello, {}!", "World");
// "Hello, World!"

fmt.sprintf("{} is a {}", "Zentials", "utility");
// "Zentials is a utility"

fmt.sprintf("Value: {.2f}", 3);
// "Value: 3.00"

fmt.sprintf("Type: {?}", 3);
// "Type: number"
```

Available specifiers:

| Specifier | Description |
|---|---|
| `{}` | Inserts the next value in argument order |
| `{?}` | Displays the value's type |
| `{.<digits>f}` | Formats a number to a fixed number of decimal places, e.g. `{.2f}` |
| `{:n}` | Gets the element at index `n` from a string or array |
| `{n:m}` | Gets a string or array slice from index `n` up to (but not including) `m` |
| `{name}` | Gets a named property from an object argument |
| `{outer\|inner}` | Accesses a nested property using `\|` as a separator |
| `{=?}` | Displays an object's key-value pairs |

```ts
const user = { name: "John Doe", age: 21 };
const nested = { outer: { inner: 2 } };

fmt.sprintf("Name: {name}", user);
// "Name: John Doe"

fmt.sprintf("Inner: {outer|inner}", nested);
// "Inner: 2"

fmt.sprintf("{=?}", user);
// "name = John Doe, age = 21"

fmt.sprintf("Character: {:2}", "Zentials");
// "Character: n"

fmt.sprintf("Slice: {1:4}", "Zentials");
// "Slice: ent"
```

#### `fmt.currency(value)`

Converts a number to a compact K, M, or B format.

```ts
fmt.currency(50);
// "50"

fmt.currency(500);
// "0.5K"

fmt.currency(5_000);
// "5K"

fmt.currency(500_000);
// "0.5M"

fmt.currency(1_000_000);
// "1.0M"

fmt.currency(500_000_000);
// "0.5B"
```

#### `fmt.bytes(value, decimals?)`

Formats a number of bytes into a human-readable size. Uses 1024 as the base (1 KB = 1024 B) and trims trailing zeros. `decimals` defaults to `2`.

```ts
fmt.bytes(0);
// "0 B"

fmt.bytes(512);
// "512 B"

fmt.bytes(1024);
// "1 KB"

fmt.bytes(1536);
// "1.5 KB"

fmt.bytes(1_500_000);
// "1.43 MB"
```

#### `fmt.phoneNumber(input, options?)`

Formats a phone number by removing non-digit characters and grouping digits in blocks of 4 (default separator `"-"`). Useful for display formatting.

```ts
fmt.phoneNumber("081234567890");
// "0812-3456-7890"

fmt.phoneNumber("081234567890", { separator: " " });
// "0812 3456 7890"

fmt.phoneNumber(6281234567890);
// "6281-2345-6789-0"

fmt.phoneNumber("+62 812-3456-7890");
// "6281-2345-6789-0"
```

#### `fmt.capitalize(text, isEach?)`

Capitalizes the first letter. Set `isEach` to `true` to capitalize every word.

```ts
fmt.capitalize("hello world");
// "Hello world"

fmt.capitalize("hello world", true);
// "Hello World"
```

#### `fmt.reverse(text)`

Reverses the order of the characters in a string. The implementation reverses Unicode code points.

```ts
fmt.reverse("hello");
// "olleh"
```

#### `fmt.clean(text, regex, replacer?)`

Removes or replaces text matched by a regular expression or string.

```ts
fmt.clean("example-text", /-/g);
// "exampletext"

fmt.clean("example-text", "-", " ");
// "example text"
```

#### `fmt.customTime(time, format?)`

Formats a `Date`, timestamp, or date string.

Available time tokens:

| Token | Description |
|---|---|
| `%dd` | Day of the month |
| `%DD` | Short weekday name |
| `%DDDD` | Full weekday name |
| `%hh` | Two-digit hour |
| `%mm` | Two-digit minute |
| `%ss` | Two-digit second |
| `%MM` | Short month name |
| `%MMMM` | Full month name |
| `%YYYY` | Four-digit year |

```ts
fmt.customTime(new Date("2026-12-03T15:12:30"), "%DD, %dd %MM %YYYY %hh:%mm:%ss");
// "Thu, 03 Dec 2026 15:12:30"
```

#### `fmt.timeAgo(time, options?)`

Formats a date, timestamp, or date string relative to now. Accepts a `Date`, a number of milliseconds, or a date string.

| Style | Output |
|---|---|
| `long` (default) | `"5 hours ago"` |
| `short` | `"5 hr ago"` |
| `compact` | `"5h"` |

Past times end with `ago`, future times start with `in`, and durations under one second show milliseconds in `compact` style.

```ts
fmt.timeAgo(Date.now() - 4_000);
// "4 seconds ago"

fmt.timeAgo(Date.now() - 5 * 3_600_000);
// "5 hours ago"

fmt.timeAgo(Date.now() - 4_000, { style: "short" });
// "4 sec ago"

fmt.timeAgo(Date.now() - 5 * 3_600_000, { style: "compact" });
// "5h"

fmt.timeAgo(Date.now() - 5 * 86_400_000, { style: "compact" });
// "5d"

fmt.timeAgo(Date.now() - 5, { style: "compact" });
// "5ms"

fmt.timeAgo(Date.now() + 2 * 3_600_000);
// "in 2 hours"
```

Use `options.now` to set a fixed reference time, which is useful in tests:

```ts
fmt.timeAgo(new Date("2026-12-01T10:00:00Z"), {
  now: new Date("2026-12-01T12:00:00Z"),
});
// "2 hours ago"
```

#### `fmt.parseQuote(text)`

Returns all text found between double quotes.

```ts
fmt.parseQuote('example "text again" and "another text"');
// ["text again", "another text"]
```

### `gen`

#### `gen.randomString(length?, characters?)`

Generates a random string. The default length is `10`, using alphanumeric characters.

```ts
gen.randomString();
// Example: "BC471Jbfb2"

gen.randomString(6);
// Example: "K91bA2"

gen.randomString(4, "ABC123");
// Example: "31AB"
```

#### `gen.cloneObject(value)`

Deep-clones a value using JSON serialization. It is suitable for JSON-compatible data, but does not preserve `Date`, `Map`, `Set`, `undefined`, functions, or circular references.

```ts
const original = { profile: { name: "John", age: 21 } };
const cloned = gen.cloneObject(original);

cloned.profile.name = "Jane";

console.log(original.profile.name); // "John"
console.log(cloned.profile.name);   // "Jane"
```

## License

Apache-2.0
