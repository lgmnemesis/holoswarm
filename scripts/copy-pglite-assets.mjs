import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const src = join(process.cwd(), "node_modules/@electric-sql/pglite/dist");
const dest = join(
  process.cwd(),
  ".vercel/output/functions/__server.func/_libs",
);
if (!existsSync(dest)) process.exit(0);
mkdirSync(dest, { recursive: true });
for (const file of ["pglite.data", "pglite.wasm", "initdb.wasm", "initdb.js"]) {
  copyFileSync(join(src, file), join(dest, file));
}
