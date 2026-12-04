import fmt from "./formats/index.js";
import gen from "./generator/index.js";
import * as T from "./types.js";

/**
 * Zentials
 *
 * Essential method to eazier your code.
 * Features: Formator, Generator
 */
const zen = {
  fmt,
  gen,
} as T.Zen;

export { gen, fmt }; // export per module
export default zen; // export all
export type {T}; // export types
