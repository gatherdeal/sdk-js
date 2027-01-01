import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { OutcomeUnknownError } from "../../src/index.js";
import { dealsUpdate } from "../../src/generated/crm/v1/operations.js";
import type { Operation } from "../../src/generated/operation.js";
import { rejection, reply } from "../helpers.js";
import { setup } from "./fixtures.js";

const { conditional, ...write } = dealsUpdate;
const optionalWrite = { ...write, idempotency: "none", optionalConditional: conditional } as unknown as
  Operation<[id: string, params?: undefined, options?: { ifMatch?: string }], Promise<unknown>>;
const updated = () => reply(200, { revision: '"r2"' });

describe("a write that takes ifMatch optionally", () => {
  it("sends If-Match only when ifMatch is given", async () => {
    const f = setup(0, [updated(), updated()]);
    await f.method(optionalWrite)("d1");
    await f.method(optionalWrite)("d1", undefined, { ifMatch: '"r1"' });
    assert.deepEqual(f.calls.map((call) => call.headers.get("If-Match")), [null, '"r1"']);
  });

  it("treats a sent revision like a required one", async () => {
    const f = setup(0, [new Response("gateway", { status: 503 })]);
    await assert.rejects(f.method(optionalWrite)("d1", undefined, { ifMatch: " " }), TypeError);
    assert.equal(f.calls.length, 0);
    const error = await rejection(f.method(optionalWrite)("d1", undefined, { ifMatch: '"r1"' }));
    assert.ok(error instanceof OutcomeUnknownError);
    assert.equal(error.readOperation, "crm.deals.get");
  });
});
