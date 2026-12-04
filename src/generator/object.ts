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
export function cloneObject<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}
