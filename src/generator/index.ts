export * from "./string";
export * from "./object";
import * as string from "./string";
import * as objectMod from "./object";

type Generators = {
  /**
   * Deep cloning object.
   * Using JSON.stringify and JSON.parse technique
   *
   * @param obj object want to cloned
   * @returns Deep cloned object
   *
   * @example
   * ```ts
   * type Example = {
   *   title: string;
   *   description: string;
   * }
   *
   * const ex: Example = { title: "test", description: "This is desc" };
   * const cloned = zen.gen.cloneObject(ex);
   * // { title: "test", description: "This is desc" } as Example;
   * ```
   */
  cloneObject: typeof objectMod.cloneObject;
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
  randomString: typeof string.randomString;
};

/**
 * Generator Utility
 */
const gen: Generators = {
  ...string,
  ...objectMod,
};

export default gen;
