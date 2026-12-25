import assert from "node:assert/strict";
import { it } from "node:test";
import { InvalidResponseError } from "../../src/errors.js";
import type { Operation, Page, PagePromise } from "../../src/generated/operation.js";
import { rejection, reply } from "../helpers.js";
import { setup } from "./fixtures.js";

const base = {
  id: "example.widgets.get", method: "GET", path: "/v1/widgets", parameters: [], body: "none",
  idempotency: "safe", authentication: "required", organizationKeys: false, errors: [],
  decode: (data: unknown) => ({ ...(data as object), decoded: true }),
};
const get = {
  ...base,
  success: { status: 200, body: "json", required: ["widget"] }, result: { kind: "resource", key: "widget" },
} as unknown as Operation<[], Promise<unknown>>;
const list = {
  ...base,
  success: { status: 200, body: "json", required: ["widgets"] },
  result: {
    kind: "page", key: "widgets",
    pagination: {
      pageParam: "page", afterParam: "after", beforeParam: "before", itemsField: "data",
      hasNextPageField: "has_next_page", nextCursorField: "next_cursor",
    },
  },
} as unknown as Operation<[], PagePromise<unknown>>;

it("decodes a single result and each item of awaited and iterated pages", async () => {
  const page = (id: string, fields: object) => reply(200, { widgets: { data: [{ id }], has_next_page: false, ...fields } });
  const f = setup(0, [
    reply(200, { widget: { id: "a" } }),
    page("b", { has_next_page: true, next_cursor: "c1" }),
    page("c", {}),
  ]);

  assert.deepEqual(await f.method(get)(), { id: "a", decoded: true });

  const pending = f.method(list)();
  const first: Page<unknown> = await pending;
  assert.deepEqual(first.data, [{ id: "b", decoded: true }]);
  const items: unknown[] = [];
  for await (const item of pending) items.push(item);
  assert.deepEqual(items, [{ id: "b", decoded: true }, { id: "c", decoded: true }]);
});

it("reports a failing decode as an invalid response without retrying", async () => {
  const cause = new Error("decode failed");
  const op = { ...get, decode: () => { throw cause; } };
  const f = setup(2, [reply(200, { widget: { id: "a" } })]);

  const error = await rejection(f.method(op)());

  assert.ok(error instanceof InvalidResponseError);
  assert.equal(error.cause, cause);
  assert.equal(f.calls.length, 1);
});
