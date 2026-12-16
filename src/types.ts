import type fmt from "./formats/index.js";
import type gen from "./generator/index.js";
import type mod from "./models/index.js";

export type Zen = {
  fmt: typeof fmt;
  gen: typeof gen;
  mod: typeof mod;
};
