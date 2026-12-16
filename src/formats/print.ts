type FormatValue =
  string | number | boolean | bigint | null | undefined | object;

function isTemplateStringsArray(x: unknown): x is TemplateStringsArray {
  return (
    Array.isArray(x) &&
    "raw" in x &&
    Array.isArray((x as TemplateStringsArray).raw)
  );
}

// @removeComments: false
/**
 * String smart formater
 *
 * Smartly format string to replace each {} value,by parameters order.
 * It can access data inside object, format number, get value name and the value, or get value type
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
export function sprintf(format: string, ...args: FormatValue[]): string {
  let index = 0;

  function inspect(value: unknown): string {
    if (typeof value === "string") return value;

    if (Array.isArray(value)) return `[${value.map(inspect).join(", ")}]`;

    if (value !== null && typeof value === "object") {
      const entries = Object.entries(value).map(
        ([key, val]) => `${key}: ${inspect(val)}`,
      );

      return `{ ${entries.join(", ")} }`;
    }

    return String(value);
  }

  function getProperty(object: unknown, path: string): unknown {
    return path.split("|").reduce((obj: unknown, key) => {
      if (obj === null || typeof obj !== "object") return undefined;

      return (obj as Record<string, unknown>)[key];
    }, object);
  }

  return format.replace(/\{([^{}]*)\}/g, (match, specifier: string) => {
    if (specifier === "") return inspect(args[index++]);

    if (specifier === "?") {
      const value = args[index++];

      if (value === null) return "null";
      if (Array.isArray(value)) return "array";

      return typeof value;
    }

    const floatMatch = specifier.match(/^\.(\d+)f$/);

    if (floatMatch) {
      return Number(args[index++]).toFixed(Number(floatMatch[1]));
    }

    if (specifier === "=?") {
      const value = args[index++];

      if (value !== null && typeof value === "object") {
        return Object.entries(value)
          .map(([key, val]) => `${key} = ${inspect(val)}`)
          .join(", ");
      }

      return inspect(value);
    }

    const indexMatch = specifier.match(/^:(\d+)$/);

    if (indexMatch) {
      const value = args[index++];
      const position = Number(indexMatch[1]);

      if (typeof value === "string" || Array.isArray(value)) {
        return inspect(value[position]);
      }

      return inspect(value);
    }

    const sliceMatch = specifier.match(/^(\d+):(\d+)$/);

    if (sliceMatch) {
      const value = args[index++];
      const start = Number(sliceMatch[1]);
      const end = Number(sliceMatch[2]);

      if (typeof value === "string" || Array.isArray(value)) {
        return inspect(value.slice(start, end));
      }

      return inspect(value);
    }

    const context = args.find(
      (value) => value !== null && typeof value === "object",
    );

    if (context) {
      const value = getProperty(context, specifier);

      if (value !== undefined) return inspect(value);
    }

    return match;
  });
}

/**
 * Tagged template formater (same rules as {@link sprintf}).
 *
 * Interpolated values are passed in order: `` sprintTag`Hi ${name}` `` is equivalent to
 * `sprintf("Hi {}", name)`.
 *
 * @example
 * ```ts
 * const name = "World";
 * sprintTag`Hello ${name}!`; // "Hello World!"
 * sprintTag`Value: ${3.14:.2f}`; // "Value: 3.14"
 * ```
 */
export function sprintTag(
  parts: TemplateStringsArray,
  ...values: FormatValue[]
): string {
  const format = parts.reduce((acc, part, i) => {
    return acc + part + (i < values.length ? "{}" : "");
  }, "");
  return sprintf(format, ...values);
}

/**
 * Format using {@link sprintf}, or act as a tagged template when used as `sprint`tag``.
 *
 * - Tagged: `` sprint`Hi ${n}` `` -> `sprintf("Hi {}", n)`
 * - Call: `sprint("Hi {}", n)`
 */
export function sprint(
  formatOrParts: string | TemplateStringsArray,
  ...args: FormatValue[]
): string {
  if (isTemplateStringsArray(formatOrParts)) {
    return sprintTag(formatOrParts, ...args);
  }
  return sprintf(formatOrParts, ...args);
}
