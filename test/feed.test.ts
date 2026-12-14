import assert from "node:assert/strict";
import { setImmediate as turn } from "node:timers/promises";
import test from "node:test";
import GatherDeal, {
  APIConnectionTimeoutError,
  applyContactUpdated,
  applyDealUpdated,
  applyEntityPatch,
  FeedPatchMismatchError,
  InvalidResponseError,
  isAPIError,
} from "../src/index.js";
import { parseCRMEvent, selectCRMFeedTypes } from "../src/crm-feed.js";
import type { ContactUpdated, CRMEvent, DealUpdated } from "../src/crm.js";
import { fakeFetch, problem } from "./helpers.js";

const id = "a8bec79f-f13b-4d0e-84b1-05af064f854a";
const contact = "crm.contact.created";
const event = {
  id: "event-1", type: contact, timestamp: "2026-11-29T20:00:00Z", organization_id: id,
  data: { id, revision: 1, kind: "personal", is_archived: false },
} satisfies CRMEvent;
function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => { resolve = done; });
  return { promise, resolve };
}

const unexpected = () => assert.fail("Unexpected feed callback");
const reconnect = { initialDelayMs: 10, jitter: false };
const frame = (type: string, cursor: string, data: unknown = null) =>
  `event: ${type}\nid: ${cursor}\ndata: ${JSON.stringify(data)}\n\n`;
const problemData = (status: number, code: string) => ({
  type: `https://docs.gatherdeal.ai/errors/${code}`,
  title: "Expired",
  status,
  code,
  retryable: false,
});

function stream(...chunks: string[]) {
  let writer!: ReadableStreamDefaultController<Uint8Array>;
  let cancelled = false;
  const body = new ReadableStream<Uint8Array>({
    start(controller) { writer = controller; },
    cancel() { cancelled = true; },
  });
  const write = (text: string) => writer.enqueue(new TextEncoder().encode(text));
  for (const chunk of chunks) write(chunk);
  return {
    response: new Response(body, { headers: { "Content-Type": "text/event-stream; charset=utf-8" } }),
    close: () => writer.close(), write, cancelled: () => cancelled,
  };
}

test("contact feeds select and parse merged events", () => {
  assert.deepEqual(selectCRMFeedTypes(["contact"]), [
    "crm.contact.created", "crm.contact.updated", "crm.contact.deleted", "crm.contact.merged",
  ]);
  assert.deepEqual(selectCRMFeedTypes(["deal"]), ["crm.deal.created", "crm.deal.updated", "crm.deal.deleted"]);
  for (const data of [{ id, revision: 2 }, { id, revision: 2, merged_into_id: id }]) {
    const merged = { ...event, type: "crm.contact.merged", data };
    assert.equal(parseCRMEvent(merged), merged);
  }
});

test("CRM feed reconnects after serial handlers and preserves every request selector", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const gate = deferred<void>();
  const first = stream(
    ": heartbeat\r\n\r\nevent: checkpoint\r",
    "\nid: checkpoint-1\r\n\r\n",
    frame("future-frame", "ignore"),
    frame("data", "data-1", event),
    "event: checkpoint\nid: cut-frame\n",
  );
  const second = stream();
  first.close();
  const mock = fakeFetch(first.response, second.response);
  let tokens = 0;
  const client = new GatherDeal({
    accessToken: () => `token-${++tokens}`,
    serviceBaseURLs: { crm: "https://crm.example.test" },
    fetch: mock.fetch,
    defaultHeaders: { "Last-Event-ID": "overridden", "X-View": "default" },
    timeout: 5,
    maxRetries: 0,
  });
  const seen: string[] = [];
  const options = { cursor: "previous", reconnect, outlet_id: id, headers: { "X-View": "call" } };
  const handle = client.crm.events.subscribe(["deal", "contact", "deal"], {
    onOpen() { seen.push("open"); },
    onCheckpoint(cursor) { seen.push(cursor); },
    async onEvent(received, cursor) {
      assert.deepEqual(received, event);
      seen.push(cursor);
      await gate.promise;
    },
    onError: unexpected,
  }, options);
  t.after(() => handle.abort());
  options.headers["X-View"] = "mutated";
  await turn();
  assert.deepEqual(seen, ["open", "checkpoint-1", "data-1"]);
  t.mock.timers.tick(60_010);
  await turn();
  assert.equal(mock.calls.length, 1);
  gate.resolve();
  await turn();
  t.mock.timers.tick(10);
  await turn();
  assert.deepEqual(seen, ["open", "checkpoint-1", "data-1", "open"]);
  assert.deepEqual(mock.calls.map(({ headers }) => headers.get("Last-Event-ID")), ["previous", "data-1"]);
  assert.deepEqual(mock.calls.map(({ headers }) => headers.get("Authorization")), ["Bearer token-1", "Bearer token-2"]);
  for (const { url, headers, init } of mock.calls) {
    const target = new URL(url);
    assert.equal(target.origin + target.pathname, "https://crm.example.test/v1/events");
    assert.deepEqual(target.searchParams.getAll("types"), [
      "crm.deal.created", "crm.deal.updated", "crm.deal.deleted",
      "crm.contact.created", "crm.contact.updated", "crm.contact.deleted", "crm.contact.merged",
    ]);
    assert.equal(target.searchParams.get("outlet_id"), id);
    assert.equal(headers.get("Accept"), "text/event-stream");
    assert.equal(headers.get("X-View"), "call");
    assert.equal(init.method, "GET");
    assert.equal(init.redirect, "manual");
  }
});

test("checkpoint and unknown type are awaited, missing IDs are ignored, invalid known data is terminal", async (t) => {
  const gate = deferred<void>();
  const first = stream(
    frame("data", "", event),
    frame("data", "unknown-type", { type: "crm.future.created" }),
    frame("data", "bad", { ...event, data: { id } }),
  );
  const mock = fakeFetch(first.response);
  const terminal = deferred<unknown>();
  const cursors: string[] = [];
  const handle = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).crm.events.subscribe(["contact"], {
    onCheckpoint(cursor) { cursors.push(cursor); return gate.promise; },
    onEvent: unexpected,
    onError: terminal.resolve,
  });
  t.after(() => handle.abort());
  await turn();
  assert.deepEqual(cursors, ["unknown-type"]);
  assert.equal(first.cancelled(), false);
  assert.equal(mock.calls[0]!.headers.get("Last-Event-ID"), null);
  gate.resolve();
  assert.match(String(await terminal.promise), /Invalid CRM event payload/);
  assert.equal(first.cancelled(), true);
  assert.equal(mock.calls.length, 1);
});

test("a rejected event handler terminates with its original error", async (t) => {
  const error = new Error("store failed");
  const first = stream(frame("data", "bad", event), frame("checkpoint", "unread"));
  const mock = fakeFetch(first.response);
  const terminal = deferred<unknown>();
  const handle = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).crm.events.subscribe(["contact"], {
    async onEvent() { throw error; },
    onCheckpoint: unexpected,
    onError: terminal.resolve,
  });
  t.after(() => handle.abort());
  assert.equal(await terminal.promise, error);
  assert.equal(mock.calls.length, 1);
  assert.equal(first.cancelled(), true);
});

test("429 honors Retry-After and midstream 401 reopens with refreshed auth", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const expired = stream(frame("error", "", problemData(401, "UNAUTHORIZED")));
  const mock = fakeFetch(problem(429, "RATE_LIMITED", {}, { "Retry-After": "2" }), expired.response, stream().response);
  let token = 0;
  const handle = new GatherDeal({ accessToken: () => `token-${++token}`, fetch: mock.fetch }).crm.events.subscribe(["contact"], {
    onEvent: unexpected, onError: unexpected,
  }, { cursor: "prior", reconnect });
  t.after(() => handle.abort());
  await turn();
  t.mock.timers.tick(1999);
  await turn();
  assert.equal(mock.calls.length, 1);
  t.mock.timers.tick(1);
  await turn();
  assert.equal(mock.calls.length, 2);
  t.mock.timers.tick(19);
  await turn();
  assert.equal(mock.calls.length, 2);
  t.mock.timers.tick(1);
  await turn();
  assert.equal(mock.calls.length, 3);
  assert.deepEqual(mock.calls.map(({ headers }) => headers.get("Authorization")), [
    "Bearer token-1", "Bearer token-2", "Bearer token-3",
  ]);
  assert.ok(mock.calls.every(({ headers }) => headers.get("Last-Event-ID") === "prior"));
  assert.deepEqual(new URL(mock.calls[0]!.url).searchParams.getAll("types"), [
    "crm.contact.created", "crm.contact.updated", "crm.contact.deleted", "crm.contact.merged",
  ]);
});

for (const atOpen of [true, false]) {
  test(`410 terminates ${atOpen ? "before open" : "inside the stream"}`, async (t) => {
    const code = "FEED_RESYNC_REQUIRED";
    const failure = atOpen ? problem(410, code, { retryable: true })
      : stream(frame("error", "", { ...problemData(410, code), retryable: true })).response;
    const mock = fakeFetch(failure);
    const terminal = deferred<unknown>();
    const subscribe = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).crm.events.subscribe;
    const handle = subscribe(["contact"], { onEvent: unexpected, onError: terminal.resolve }, { cursor: "expired" });
    t.after(() => handle.abort());
    const error = await terminal.promise;
    assert.ok(isAPIError(error, code));
    assert.ok(subscribe.isError(error, code));
    assert.equal(error.status, 410);
    assert.equal(mock.calls.length, 1);
  });
}

for (const field of ["type", "title", "status", "code", "retryable"] as const) {
  test(`a feed error frame without ${field} is terminal`, async (t) => {
    const data = { ...problemData(503, "UNAVAILABLE"), [field]: undefined };
    const mock = fakeFetch(stream(frame("error", "", data)).response);
    const terminal = deferred<unknown>();
    const { subscribe } = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).crm.events;
    const handle = subscribe(["contact"], { onEvent: unexpected, onError: terminal.resolve }, { reconnect: false });
    t.after(() => handle.abort());
    assert.ok(await terminal.promise instanceof InvalidResponseError);
    assert.equal(mock.calls.length, 1);
  });
}

test("the byte watchdog counts comments and resumes from the last handled checkpoint", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const first = stream(frame("checkpoint", "head"), "retry: 5000\n\n");
  const mock = fakeFetch(first.response, stream().response);
  const handle = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).crm.events.subscribe(["contact"], {
    onEvent: unexpected, onError: unexpected,
  }, { reconnect });
  t.after(() => handle.abort());
  await turn();
  t.mock.timers.tick(59_999);
  first.write(": heartbeat\n\n");
  await turn();
  t.mock.timers.tick(59_999);
  await turn();
  assert.equal(first.cancelled(), false);
  t.mock.timers.tick(1);
  await turn();
  assert.equal(first.cancelled(), true);
  t.mock.timers.tick(10);
  await turn();
  assert.equal(mock.calls[1]?.headers.get("Last-Event-ID"), "head");
});

test("reconnect: false reports an idle timeout", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const mock = fakeFetch(stream().response);
  const terminal = deferred<unknown>();
  const handle = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).crm.events.subscribe(["contact"], {
    onEvent: unexpected, onError: terminal.resolve,
  }, { reconnect: false });
  t.after(() => handle.abort());
  await turn();
  t.mock.timers.tick(60_000);
  assert.ok(await terminal.promise instanceof APIConnectionTimeoutError);
  assert.equal(mock.calls.length, 1);
});

test("aborting cancels an active reader or pending retry without a callback", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const first = stream();
  const mock = fakeFetch(first.response, new TypeError("network offline"));
  const client = new GatherDeal({ apiKey: "key", fetch: mock.fetch });
  const handlers = { onEvent: unexpected, onCheckpoint: unexpected, onError: unexpected };
  const active = client.crm.events.subscribe(["contact"], handlers, { reconnect });
  await turn();
  active.abort();
  await turn();
  assert.equal(first.cancelled(), true);
  assert.equal(mock.calls[0]!.init.signal?.aborted, true);

  const external = new AbortController();
  const retrying = client.crm.events.subscribe(["contact"], handlers, { reconnect, signal: external.signal });
  await turn();
  external.abort();
  t.mock.timers.tick(60_000);
  await turn();
  assert.equal(retrying.signal.aborted, true);
  assert.equal(mock.calls.length, 2);
});

test("abort releases the stream while a handler is still pending", async () => {
  const pending = deferred<void>();
  const first = stream(frame("data", "data", event), frame("checkpoint", "unread"));
  const mock = fakeFetch(first.response);
  let handled = false;
  const handle = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).crm.events.subscribe(["contact"], {
    onEvent() { handled = true; return pending.promise; },
    onCheckpoint: unexpected,
    onError: unexpected,
  });
  await turn();
  assert.equal(handled, true);
  handle.abort();
  await turn();
  assert.equal(first.cancelled(), true);
  pending.resolve();
  await turn();
  assert.equal(mock.calls.length, 1);
});

test("patches preserve unknown wire fields and apply JSON Pointer array and scalar operations", () => {
  const raw = { id, revision: 1, misc: { "a/b~": [1, 2], unused: "retain" } };
  const data = {
    id, base_revision: 1, revision: 2,
    patch: [
      { op: "remove", path: "/misc/a~1b~0/0" },
      { op: "add", path: "/misc/a~1b~0/0", value: false },
      { op: "add", path: "/misc/a~1b~0/-", value: null },
      { op: "replace", path: "/misc/a~1b~0/1", value: 0 },
      { op: "add", path: "/misc/text", value: "" },
      { op: "replace", path: "/revision", value: 2 },
    ],
  } as const;
  const schema = { safeParse: () => ({ success: true as const, data: { id, revision: 2 } }) };
  assert.deepEqual(applyEntityPatch(raw, data, schema), {
    raw: { id, revision: 2, misc: { "a/b~": [false, 0, null], unused: "retain", text: "" } },
    value: { id, revision: 2 },
  });
  assert.deepEqual(raw.misc["a/b~"], [1, 2]);
  assert.throws(() => applyEntityPatch(raw, { ...data, id: "other" }, schema), FeedPatchMismatchError);
  assert.throws(() => applyEntityPatch(raw, { ...data, revision: 3 }, schema), FeedPatchMismatchError);
  assert.throws(() => applyEntityPatch(raw, { ...data, patch: [{ op: "replace", path: "/missing", value: 0 }] }, schema),
    FeedPatchMismatchError);
  const cause = new Error("rejected");
  assert.throws(() => applyEntityPatch(raw, data, { safeParse: () => ({ success: false, error: cause }) }), { cause });
});

test("applyContactUpdated validates the patched contact snapshot", () => {
  const raw = { ...event.data, future_field: true };
  const updated: ContactUpdated = {
    ...event, type: "crm.contact.updated",
    data: {
      id, base_revision: 1, revision: 2,
      patch: [
        { op: "replace", path: "/revision", value: 2 },
        { op: "replace", path: "/is_archived", value: true },
      ],
    },
  };
  const value = { ...event.data, revision: 2, is_archived: true };
  assert.deepEqual(applyContactUpdated(raw, updated), { raw: { ...value, future_field: true }, value });
  assert.deepEqual(raw, { ...event.data, future_field: true });

  const mergedValue = { ...value, merge_count: 0 };
  assert.deepEqual(applyContactUpdated(raw, {
    ...updated,
    data: { ...updated.data, patch: [...updated.data.patch, { op: "add", path: "/merge_count", value: 0 }] },
  }), {
    raw: { ...mergedValue, future_field: true }, value: mergedValue,
  });
  assert.throws(() => applyContactUpdated(raw, {
    ...updated,
    data: { ...updated.data, patch: [...updated.data.patch, { op: "add", path: "/merge_count", value: 1.5 }] },
  }), (error: unknown) => error instanceof FeedPatchMismatchError && error.cause instanceof TypeError &&
    error.cause.message === "Invalid ContactSnapshot.merge_count");

  assert.throws(() => applyContactUpdated(raw, {
    ...updated,
    data: { ...updated.data, patch: [...updated.data.patch, { op: "replace", path: "/kind", value: 42 }] },
  }), (error: unknown) => error instanceof FeedPatchMismatchError && error.cause instanceof TypeError &&
    error.cause.message === "Invalid ContactSnapshot.kind");
  assert.throws(() => applyContactUpdated({ ...raw, revision: 0 }, updated), {
    name: "FeedPatchMismatchError", message: "Patch base id or revision does not match",
  });
});

test("applyDealUpdated validates the patched deal snapshot", () => {
  const stage = "757ca5dd-20b4-47db-885c-853d66ad915e";
  const raw = { id, revision: 1, pipeline_id: id, stage_id: id };
  const updated: DealUpdated = {
    ...event, type: "crm.deal.updated",
    data: {
      id, base_revision: 1, revision: 2,
      patch: [
        { op: "replace", path: "/revision", value: 2 },
        { op: "replace", path: "/stage_id", value: stage },
      ],
    },
  };
  const value = { ...raw, revision: 2, stage_id: stage };
  assert.deepEqual(applyDealUpdated(raw, updated), { raw: value, value });

  assert.throws(() => applyDealUpdated(raw, {
    ...updated,
    data: { ...updated.data, patch: [...updated.data.patch, { op: "replace", path: "/stage_id", value: "invalid" }] },
  }), (error: unknown) => error instanceof FeedPatchMismatchError && error.cause instanceof TypeError &&
    error.cause.message === "Invalid DealSnapshot.stage_id");
  assert.throws(() => applyDealUpdated({ ...raw, revision: 0 }, updated), {
    name: "FeedPatchMismatchError", message: "Patch base id or revision does not match",
  });
});
