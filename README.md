# Zentials

Zentials is a lightweight utility library for JavaScript and TypeScript, with handy formatting and value-generation functions.

The package supports ESM and CommonJS and includes TypeScript declarations. You can download and install it from npm:

```bash
npm install zentials
```

## Usage

### ESM / TypeScript

```ts
import zen, { fmt, gen } from "zentials";

console.log(fmt.capitalize("hello world"));
console.log(gen.randomString(12));
console.log(zen.fmt.currency(5_000));
```

### CommonJS

```js
const zen = require("zentials");

console.log(zen.fmt.reverse("hello"));
console.log(zen.gen.randomString());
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

## Building from source

To build the package locally:

```bash
npm install
npm run build
```

The build command:

- Creates ESM and CommonJS bundles in the `dist` directory.
- Generates TypeScript declarations.
- Generates source maps.
- Copies the declarations to `dist/index.d.cts` for CommonJS support.

To build the package and create an npm tarball:

```bash
npm run rebuild
```

## License

Apache-2.0
