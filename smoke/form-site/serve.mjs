// Serves a built site, read only.
//
//   node smoke/form-site/serve.mjs <built dir> [--port 4180]
//
// Open it as http://site.localhost:<port>/ so the API sees a foreign origin.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, posix, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({ allowPositionals: true, options: { port: { type: "string", default: "4180" } } });
if (positionals.length !== 1) throw new Error("usage: serve.mjs <built dir> [--port 4180]");
const root = resolve(positionals[0]);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };

createServer(async (req, res) => {
  const path = posix.normalize(new URL(req.url, "http://site.localhost").pathname);
  const file = join(root, path === "/" ? "index.html" : path);
  try {
    if (req.method !== "GET" && req.method !== "HEAD") throw new Error("read only");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(Number(values.port), "127.0.0.1", () => console.log(`serving ${root} on http://site.localhost:${values.port}/`));
