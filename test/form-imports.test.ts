import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the form entry pulls in no other service", () => {
  const seen = new Set<string>();
  const visit = (url: URL) => {
    if (seen.has(url.href)) return;
    seen.add(url.href);
    for (const match of readFileSync(url, "utf8").matchAll(/(?:from|import)\s*\(?\s*"(\.[^"]+)"/g)) visit(new URL(match[1]!, url));
  };
  visit(new URL("form.js", new URL("../src/", import.meta.url)));
  const generated = [...seen].filter((href) => href.includes("/generated/")).map((href) => href.split("/generated/")[1]);
  assert.deepEqual(generated.filter((file) => !file!.startsWith("form/") && file !== "operation.js"), []);
  assert.ok(generated.includes("form/v1/operations.js"));
});
