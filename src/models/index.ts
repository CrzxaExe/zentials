import { zorm } from "./formatter.js";

export * from "./formatter.js";

/** Collection of model-style helpers exposed as `zen.mod`. */
export type Models = {
  /** Chaining wrapper for string/number transforms. */
  zorm: typeof zorm;
};

/**
 * Model helpers `zentials`.
 *
 * @example
 * ```ts
 * import zen from "zentials";
 * zen.mod.zorm("hello").reverse().end(); // "olleh"
 * ```
 */
const mod: Models = {
  zorm,
};

export default mod;
