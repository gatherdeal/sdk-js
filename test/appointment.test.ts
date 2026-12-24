import assert from "node:assert/strict";
import { it } from "node:test";
import type { BookingCreateParams } from "../src/appointment.js";
import { GatherDeal } from "../src/index.js";
import { fakeFetch, problem, reply } from "./helpers.js";

it("creates a booking from a preview and keeps the key and body across retries", async () => {
  const writeInputs = {
    accepted_terms: { price: { basis: "per_party", currency: "SGD", lines: [], total: "80.00" } },
    expected_review_digest: "digest-1",
  };
  const mock = fakeFetch(
    reply(200, { labels: [], review: {}, terms: {}, write_inputs: writeInputs }),
    new TypeError("connection lost"),
    reply(201, { id: "b1", warnings: [] }),
  );
  const { bookings } = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).appointment;
  const input = {
    contact_id: "c1",
    destination: { kind: "scheduled" as const, occurrence_id: "s1" },
    places: [{ quantity: 1 }],
  };

  const preview = await bookings.previewCreate(input);
  const params = { ...input, ...preview.write_inputs } as BookingCreateParams;
  const created = await bookings.create(params, { idempotencyKey: "booking-key" });

  assert.equal(created.id, "b1");
  assert.deepEqual(mock.calls.map((call) => new URL(call.url).pathname), [
    "/appointment/v1/bookings/preview", "/appointment/v1/bookings", "/appointment/v1/bookings",
  ]);
  for (const call of mock.calls.slice(1)) {
    assert.equal(call.headers.get("Idempotency-Key"), "booking-key");
    assert.deepEqual(JSON.parse(call.body!), { ...input, ...writeInputs });
  }
});

it("narrows the findings of a refused move", async () => {
  const findings = [{ code: "APPOINTMENT_LEAD", enforcement: "block", key: "k1" }];
  const mock = fakeFetch(problem(409, "FINDINGS_BLOCKED", { details: { findings } }));
  const { bookings } = new GatherDeal({ apiKey: "key", fetch: mock.fetch }).appointment;
  await assert.rejects(
    bookings.reschedule("b1", {
      destination: { kind: "scheduled", occurrence_id: "s2" },
      expected_version: 1,
      requested_by: "business",
    }),
    (error) => bookings.reschedule.isError(error, "FINDINGS_BLOCKED") && error.details.findings[0]!.code === "APPOINTMENT_LEAD",
  );
});
