import { createRequire } from "node:module";
import { Buffer } from "node:buffer";

const require = createRequire(import.meta.url);
const buffer = require("buffer");

// Node 25+ removed SlowBuffer. jsonwebtoken still loads a package that reads it.
if (!buffer.SlowBuffer) {
  buffer.SlowBuffer = Buffer;
}
