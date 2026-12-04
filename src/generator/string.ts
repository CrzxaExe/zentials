const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";

/**
 * Generate random string
 *
 * @param length - Length of the strings (default: 10)
 * @param strings - List char to randomize
 * @returns Generated string
 *
 * @example
 * ```ts
 * zen.gen.randomString(20);
 * // BC471Jbfb2bojB81bJB2
 * ```
 */
export function randomString(length: number = 10, strings: string = chars): string {
  let result = "";
  for (let i = 0; i < length; i++) result += strings[Math.floor(Math.random() * strings.length)];

  return result;
}
