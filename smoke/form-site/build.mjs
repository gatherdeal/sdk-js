// Builds the site once, against the packed SDK as a customer would install it.
//
//   node smoke/form-site/build.mjs <out dir> [--code <form code>] [--api <API base URL>]
//
// <out dir> must be new or empty and outside this repository. --code and --api
// are defaults; ?code= and ?api= in the page address replace them.
import { execFileSync } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");
const { values, positionals } = parseArgs({ allowPositionals: true, options: { code: { type: "string" }, api: { type: "string" } } });
if (positionals.length !== 1) throw new Error("usage: build.mjs <out dir> [--code <form code>] [--api <API base URL>]");
const out = resolve(positionals[0]);
const inside = relative(ROOT, out);
if (inside !== ".." && !inside.startsWith(`..${sep}`)) throw new Error("the out dir must be outside the repository");
if ((await readdir(out).catch(() => [])).length > 0) throw new Error(`${out} is not empty`);

const work = await mkdtemp(join(tmpdir(), "gatherdeal-form-site-"));
const run = (command, argv, cwd) => execFileSync(command, argv, { cwd, stdio: "inherit" });
try {
  run("npm", ["pack", "--pack-destination", work], ROOT);
  const tarball = (await readdir(work)).find((name) => name.endsWith(".tgz"));
  await writeFile(join(work, "package.json"), JSON.stringify({ private: true, type: "module", dependencies: { "@gatherdeal/sdk": `file:./${tarball}` } }));
  run("npm", ["install", "--no-audit", "--no-fund", "--ignore-scripts", "--no-package-lock"], work);
  await copyFile(join(HERE, "main.ts"), join(work, "main.ts"));
  const tsconfig = JSON.parse(await readFile(join(HERE, "tsconfig.json"), "utf8"));
  tsconfig.extends = join(ROOT, "tsconfig.base.json");
  delete tsconfig.compilerOptions.paths; // the installed package, not the sources
  await writeFile(join(work, "tsconfig.json"), JSON.stringify(tsconfig));
  await mkdir(out, { recursive: true });
  run(process.execPath, [join(ROOT, "node_modules", "typescript", "bin", "tsc"), "-p", "tsconfig.json", "--outDir", out], work);
  await cp(join(work, "node_modules", "@gatherdeal", "sdk", "dist"), join(out, "sdk"), { recursive: true });
  await copyFile(join(HERE, "site.css"), join(out, "site.css"));
  const config = JSON.stringify({ code: values.code, api: values.api }).replaceAll("<", "\\u003c");
  const html = await readFile(join(HERE, "index.html"), "utf8");
  await writeFile(join(out, "index.html"), html.replace('id="config">{}', () => `id="config">${config}`));
} finally {
  await rm(work, { recursive: true, force: true });
}
console.log(`built ${out}`);
