import assert from "node:assert/strict";
import { it } from "node:test";
import { AuthenticationError } from "../src/errors.js";
import type { Operation } from "../src/generated/operation.js";
import { problem, rejection } from "./helpers.js";
import { setup } from "./transport/fixtures.js";

const op = {
  id: "example.widgets.get", method: "GET", path: "/v1/widgets", parameters: [], body: "none",
  success: { status: 200, body: "json", required: ["widget"] }, result: { kind: "resource", key: "widget" },
  idempotency: "safe", authentication: "none", organizationKeys: false, errors: [],
} as unknown as Operation<[params: undefined, options: { headers: Record<string, string> }], Promise<unknown>>;

it("sends no credential for an anonymous operation, even after a 401", async () => {
  let tokens = 0;
  const f = setup(2, [problem(401, "UNAUTHORIZED")], {
    authorization: "Bearer api-key",
    accessToken: () => `token-${++tokens}`,
    requestHeaders: ({ headers }) => ({ ...headers }) as Record<string, string>,
  });

  const call = f.method(op)(undefined, { headers: { Authorization: "Bearer own", Cookie: "session=1" } });
  assert.ok(await rejection(call) instanceof AuthenticationError);

  assert.equal(tokens, 0);
  assert.equal(f.calls.length, 1);
  assert.equal(f.calls[0]!.headers.has("Authorization"), false);
  assert.equal(f.calls[0]!.headers.has("Cookie"), false);
  assert.equal(f.calls[0]!.init.credentials, "omit");
});
