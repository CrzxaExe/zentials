import fmt from "./formats/index.js";
import gen from "./generator/index.js";
import * as T from "./types.js";
import mod from "./models/index.js";
import { zorm } from "./models/formatter.js";
import { sprint, sprintTag, sprintf } from "./formats/print.js";

/**
 * Zentials
 *
 * Essential method to eazier your code.
 * Features: Formator, Generator, Models
 */
const zen = {
  fmt,
  gen,
  mod,
} as T.Zen;

export { gen, fmt, mod, zorm, sprint, sprintTag, sprintf }; // export per module
export default zen; // export all
export type {T}; // export types
