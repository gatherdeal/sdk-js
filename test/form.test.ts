import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { createFormController, renderQuestion, type ActiveForm, type FormController, type FormSnapshot, type KnownQuestion, type TrafficSource } from "../src/form.js";
import { fakeFetch, problem, reply, type Reply } from "./helpers.js";

const textSpec = { kind: "text", max_length: 100 };
const field = (id: string, spec: object = textSpec, extra: object = {}) => ({ id, prompt: `Prompt ${id}`, spec, answerable: true, ...extra });

interface Shape {
  revision?: string;
  fields?: object[];
  visible?: string[];
  required?: string[];
  dependsOn?: string[];
  captureUtm?: string[];
}

const evaluation = (visible: string[], required: string[] = [], violations: object[] = []) =>
  ({ locale: "en", visible, required, discard: [], violations });

/** By default "a" decides whether "b" is shown. */
function rendered({ revision = "r1", fields = [field("a"), field("b")], visible = ["a"], required = [], dependsOn = ["a"], captureUtm = [] }: Shape = {}) {
  return reply(200, { form: {
    code: "Ab12Cd34Ef56", revision_id: revision, title: "Title", locale: "en", locales: ["en"],
    hosted_url: "https://member.example/forms/Ab12Cd34Ef56", depends_on: dependsOn, capture_utm: captureUtm,
    steps: [{ id: "s1", fields }], evaluation: evaluation(visible, required),
  } });
}

const checked = (visible: string[] = ["a"], required: string[] = [], violations: object[] = []) =>
  reply(200, { evaluation: evaluation(visible, required, violations) });
const accepted = () => reply(200, { id: "response-1" });
const offline = new TypeError("fetch failed");

function until(form: FormController, done: (view: FormSnapshot) => boolean): Promise<FormSnapshot> {
  return new Promise((resolve) => {
    const look = () => {
      const view = form.getSnapshot();
      if (!done(view)) return;
      off();
      resolve(view);
    };
    const off = form.subscribe(look);
    look();
  });
}

function create(...replies: Reply[]) {
  const server = fakeFetch(...replies);
  const form = createFormController({ code: "Ab12Cd34Ef56", locale: "en", fetch: server.fetch });
  form.subscribe(() => {});
  return { form, calls: server.calls };
}

async function open(...replies: Reply[]) {
  const created = create(...replies);
  await until(created.form, (view) => view.status !== "loading");
  return created;
}

function active(form: FormController): ActiveForm {
  const view = form.getSnapshot();
  assert.ok("steps" in view, `status is ${view.status}`);
  return view;
}

function question(form: FormController, id: string): KnownQuestion {
  const found = active(form).steps.flatMap((step) => step.questions).find((q) => q.id === id);
  assert.ok(found && found.kind !== "unknown");
  return found;
}

const type = (form: FormController, id: string, value: string) => (question(form, id) as Extract<KnownQuestion, { kind: "text" }>).setValue(value);
const path = (call: { url: string }) => new URL(call.url).pathname;
const sent = (call: { body: string | undefined }) => JSON.parse(call.body!) as { answers: { field_id: string }[] };

describe("form states", () => {
  it("loads the form, or reports it unavailable", async () => {
    const server = fakeFetch(rendered());
    const form = createFormController({ code: "Ab12Cd34Ef56", locale: "zh-CN", fetch: server.fetch });
    assert.equal(server.calls.length, 0);
    await until(form, (view) => view.status === "editing");
    assert.equal(server.calls[0]!.url, "https://api.gatherdeal.ai/form/v1/forms/Ab12Cd34Ef56?locale=zh-Hans-CN");
    assert.equal(active(form).hostedUrl, "https://member.example/forms/Ab12Cd34Ef56?locale=en");
    assert.equal(form.getSnapshot(), form.getSnapshot());
    assert.throws(() => createFormController({ code: "short", locale: "en" }), TypeError);
    assert.throws(() => createFormController({ code: "Ab12Cd34Ef56", locale: "en_" }), RangeError);

    for (const [answer, reason] of [
      [problem(404, "NOT_FOUND"), "not_found"],
      [problem(409, "FORM_DEADLINE_PASSED"), "deadline_passed"],
      [problem(409, "FORM_DEADLINE_PASSED", { details: { reason: "closed" } }), "closed"],
      [problem(409, "FORM_RESPONSE_CAP_REACHED"), "response_cap_reached"],
    ] as const) {
      const view = (await open(answer)).form.getSnapshot();
      assert.ok(view.status === "unavailable" && view.reason === reason);
    }
  });

  it("offers a retry when the form cannot be loaded", async () => {
    const broken = reply(200, { form: { title: "Title" } });
    for (const failure of [offline, problem(429, "RATE_LIMITED"), problem(503, "UNAVAILABLE"), broken]) {
      const { form, calls } = await open(failure, rendered());
      assert.equal(form.getSnapshot().status, "load_failed");
      form.retry();
      await until(form, (view) => view.status === "editing");
      assert.equal(calls.length, 2);
    }
  });

  it("checks only after a change to a question others depend on", async () => {
    const { form, calls } = await open(rendered({ visible: ["a", "b"] }), checked(["a", "b"]));
    type(form, "b", "private");
    await delay(300);
    assert.equal(calls.length, 1);
    type(form, "a", "o");
    type(form, "a", "on");
    await until(form, (view) => "checking" in view && view.checking);
    await until(form, (view) => "checking" in view && !view.checking);
    assert.equal(calls.length, 2);
    assert.deepEqual(sent(calls[1]!).answers, [{ field_id: "a", value: { kind: "text", value: "on" } }]);
  });

  it("waits before it checks an edit", async () => {
    const { form, calls } = await open(rendered(), checked());
    type(form, "a", "x");
    await delay(150);
    assert.equal(calls.length, 1);
    await until(form, () => calls.length === 2 && !active(form).checking);
  });

  it("applies what a check returns without showing violations", async () => {
    const violations = [{ field_id: "a", code: "invalid_answer" }];
    const { form } = await open(rendered({ visible: ["a", "b"] }), checked(["a"], ["a"], violations), checked(["a", "b"]));
    type(form, "b", "gone");
    type(form, "a", "x");
    await until(form, () => active(form).steps[0]!.questions.length === 1);
    assert.equal(question(form, "a").required, true);
    assert.deepEqual(question(form, "a").violations, []);
    type(form, "a", "back");
    await until(form, () => active(form).steps[0]!.questions.length === 2);
    assert.equal(question(form, "b").value, undefined);
  });

  it("keeps the answers when a check fails, and checks again on submit", async () => {
    const { form, calls } = await open(rendered(), problem(429, "RATE_LIMITED"), checked(), accepted());
    type(form, "a", "x");
    await until(form, () => active(form).notice?.code === "rate_limited");
    assert.equal(question(form, "a").value, "x");
    await form.submit();
    assert.equal(form.getSnapshot().status, "submitted");
    assert.equal(calls.length, 4);
  });

  it("locks the inputs and checks formats and size before sending", async () => {
    const fields = [field("n", { kind: "decimal", max_scale: 2 }), field("t")];
    const shape = { fields, visible: ["n", "t"], dependsOn: [] };
    const { form, calls } = await open(rendered(shape), checked(["n", "t"]));
    (question(form, "n") as Extract<KnownQuestion, { kind: "decimal" }>).setValue("12.");
    const first = form.submit();
    assert.equal(form.submit(), first);
    assert.equal(active(form).status, "submitting");
    assert.equal(question(form, "n").disabled, true);
    assert.deepEqual(await first, { focusId: "n" });
    assert.equal(question(form, "n").violations[0]!.scalarCode, "invalid_decimal");
    assert.deepEqual(sent(calls[1]!).answers, []);

    type(form, "t", "x".repeat(70_000));
    await form.submit();
    assert.equal(active(form).notice!.code, "answers_too_long");
    assert.equal(calls.length, 2);
  });

  it("sends nothing when the check shows something new", async () => {
    const { form, calls } = await open(rendered({ required: ["a"] }), checked(["a"], ["a"]), checked(["a", "b"]));
    assert.deepEqual(await form.submit(), { focusId: "a" });
    assert.equal(active(form).notice!.code, "review_answers");
    assert.equal(question(form, "a").violations[0]!.code, "missing_answer");
    type(form, "a", "x");
    assert.deepEqual(await form.submit(), { focusId: "b" });
    assert.ok(calls.every((call) => path(call) !== "/form/v1/responses"));
  });

  it("checks every answer before sending", async () => {
    const { form, calls } = await open(rendered({ visible: ["a", "b"] }), checked(["a", "b"]), accepted());
    type(form, "b", "private");
    await form.submit();
    assert.deepEqual(sent(calls[1]!).answers, [{ field_id: "b", value: { kind: "text", value: "private" } }]);
  });

  it("sends a checked response once, with a key", async () => {
    const { form, calls } = await open(rendered(), checked(), problem(503, "UNAVAILABLE"));
    await form.submit();
    assert.equal(calls.length, 3);
    assert.equal(path(calls[2]!), "/form/v1/responses");
    assert.match(calls[2]!.headers.get("Idempotency-Key")!, /^[0-9a-f-]{36}$/);
    assert.equal(calls[2]!.headers.get("Authorization"), null);
    assert.equal(calls[2]!.init.credentials, "omit");
  });

  it("sends the source of the visit, without a value the API could not read", async () => {
    for (const [given, wire] of [
      [{ pageId: "p1", code: "ig-bio", referrerHost: "l.instagram.com" }, { page_id: "p1", code: "ig-bio", referrer_host: "l.instagram.com" }],
      [{ pageId: "p1", code: 7, referrerHost: "\ud800.example" }, { page_id: "p1" }],
      [{ code: "ig-bio" }, undefined],
    ] as const) {
      const server = fakeFetch(rendered(), checked(), accepted());
      const trafficSource = given as unknown as TrafficSource;
      const form = createFormController({ code: "Ab12Cd34Ef56", locale: "en", fetch: server.fetch, trafficSource });
      form.subscribe(() => {});
      await until(form, (view) => view.status === "editing");
      await form.submit();
      assert.deepEqual((JSON.parse(server.calls[2]!.body!) as { traffic_source?: object }).traffic_source, wire);
    }
  });

  it("says in Malay and English what is recorded beside the answers", async () => {
    const texts = {
      campaign: [/kami merekodkan parameter kempen/, /we record campaign parameters/],
      traffic: [/halaman tempat anda menghantarnya/, /the page you sent it from/],
    };
    for (const [captureUtm, trafficSource] of [
      [[], undefined], [["utm_source"], undefined], [[], { pageId: "p1" }], [["utm_source"], { pageId: "p1" }],
    ] as const) {
      const server = fakeFetch(rendered({ captureUtm: [...captureUtm] }));
      const form = createFormController({ code: "Ab12Cd34Ef56", locale: "zh-CN", fetch: server.fetch, trafficSource });
      await until(form, (view) => view.status === "editing");
      const notice = active(form).campaignNotice;
      assert.equal(notice === undefined, captureUtm.length === 0 && trafficSource === undefined);
      for (const text of texts.campaign) assert.equal(text.test(notice ?? ""), captureUtm.length > 0);
      for (const text of texts.traffic) assert.equal(text.test(notice ?? ""), trafficSource !== undefined);
    }
  });

  it("finishes when the response is accepted", async () => {
    const { form } = await open(rendered(), checked(), accepted());
    await form.submit();
    const view = form.getSnapshot();
    assert.ok(view.status === "submitted" && view.responseId === "response-1");
  });

  it("shows the violations of a refused response and sends the next with a new key", async () => {
    const refused = problem(422, "FORM_ANSWERS_INVALID", {
      details: { violations: [{ field_id: "a", code: "invalid_answer", message: "Ask us" }, { code: "later_rule" }] },
    });
    const { form, calls } = await open(rendered(), checked(), refused, checked(), accepted());
    assert.deepEqual(await form.submit(), { focusId: "a" });
    assert.equal(question(form, "a").violations[0]!.message, "Ask us");
    assert.equal(active(form).violations[0]!.message, "Check this answer.");
    await form.submit();
    assert.notEqual(calls[4]!.headers.get("Idempotency-Key"), calls[2]!.headers.get("Idempotency-Key"));
  });

  it("repeats an unconfirmed submission with the same body and key, after the wait", async () => {
    const limited = problem(429, "RATE_LIMITED", {}, { "Retry-After": "1" });
    for (const failure of [offline, problem(500, "INTERNAL_ERROR"), problem(409, "CONFLICT"), limited]) {
      const { form, calls } = await open(rendered(), checked(), failure, accepted());
      await form.submit();
      assert.equal(active(form).status, "unconfirmed");
      assert.equal(question(form, "a").disabled, true);
      const before = Date.now();
      form.retry();
      await until(form, (view) => view.status === "submitted");
      if (failure === limited) assert.ok(Date.now() - before >= 900);
      assert.equal(calls[3]!.body, calls[2]!.body);
      assert.equal(calls[3]!.headers.get("Idempotency-Key"), calls[2]!.headers.get("Idempotency-Key"));
    }
  });

  it("leaves a second response to the visitor when a retry is refused", async () => {
    for (const refusal of [problem(409, "FORM_REVISION_CONFLICT"), problem(404, "NOT_FOUND")]) {
      const { form, calls } = await open(rendered(), checked(), offline, refusal.clone(), refusal, rendered({ revision: "r2" }), checked());
      await form.submit();
      form.sendAsNew();
      assert.equal(calls.length, 3);
      form.retry();
      await until(form, () => active(form).canSendAsNew);
      await delay(0);
      assert.equal(active(form).status, "unconfirmed");
      assert.equal(active(form).notice!.code, "maybe_received");
      form.retry();
      await until(form, () => active(form).status === "unconfirmed" && calls.length === 5);
      assert.equal(calls[4]!.headers.get("Idempotency-Key"), calls[2]!.headers.get("Idempotency-Key"));
      await delay(0);
      form.sendAsNew();
      await until(form, () => active(form).notice?.code === "form_updated" && !active(form).checking);
      assert.equal(active(form).canSendAsNew, false);
    }
  });

  it("becomes unavailable on the deadline or the response cap", async () => {
    const closed = problem(409, "FORM_DEADLINE_PASSED");
    const full = problem(409, "FORM_RESPONSE_CAP_REACHED");
    for (const replies of [[rendered(), closed.clone()], [rendered(), checked(), full], [rendered(), checked(), offline, closed]]) {
      const { form } = await open(...replies);
      await form.submit();
      if (form.getSnapshot().status === "unconfirmed") form.retry();
      await until(form, (view) => view.status === "unavailable");
    }
  });

  it("shows the violations when a retry is refused for its answers", async () => {
    const refused = problem(422, "FORM_ANSWERS_INVALID", { details: { violations: [{ field_id: "a", code: "invalid_answer" }] } });
    const { form, calls } = await open(rendered(), checked(), offline, refused, checked(), accepted());
    await form.submit();
    form.retry();
    await until(form, () => active(form).status !== "submitting");
    assert.equal(active(form).status, "editing");
    assert.equal(active(form).notice!.code, "review_answers");
    assert.equal(question(form, "a").violations[0]!.code, "invalid_answer");
    await delay(0);
    await form.submit();
    assert.notEqual(calls[5]!.headers.get("Idempotency-Key"), calls[2]!.headers.get("Idempotency-Key"));
  });

  it("becomes unavailable when a check while typing is refused as closed or full", async () => {
    for (const code of ["FORM_DEADLINE_PASSED", "FORM_RESPONSE_CAP_REACHED"]) {
      const { form } = await open(rendered(), problem(409, code));
      type(form, "a", "x");
      await until(form, (view) => view.status === "unavailable" || ("checking" in view && !view.checking && view.notice !== undefined));
      assert.equal(form.getSnapshot().status, "unavailable");
    }
  });

  it("moves the answers to a new revision and sends only after they were seen", async () => {
    const choice = { kind: "single_choice", options: ["o1", "o2"] };
    const consent = { kind: "boolean", is_true_required: true };
    const options = [{ id: "o1", label: "One" }, { id: "o2", label: "Two" }];
    const before = [field("keep"), field("reword"), field("choice", choice, { options }), field("consent", consent), field("removed")];
    const after = [
      field("keep"), field("reword", textSpec, { prompt: "Other words" }),
      field("choice", { ...choice, options: ["o2"] }, { options: options.slice(1) }),
      field("consent", consent, { help: "New terms" }), field("added"),
    ];
    const ids = (list: { id: string }[]) => list.map((f) => f.id);
    const all = (list: object[]) => ids(list as { id: string }[]);
    const conflict = problem(409, "FORM_REVISION_CONFLICT");
    const { form, calls } = await open(
      rendered({ fields: before, visible: all(before), dependsOn: [] }), conflict,
      rendered({ revision: "r2", fields: after, visible: all(after), dependsOn: [] }),
      checked(all(after)), checked(all(after)), accepted(),
    );
    for (const id of ["keep", "reword", "removed"]) type(form, id, "text");
    type(form, "choice", "o1");
    (question(form, "consent") as Extract<KnownQuestion, { kind: "boolean" }>).setValue(true);

    assert.deepEqual(await form.submit(), { focusId: "reword" });
    assert.deepEqual(
      after.map((f) => [f.id, question(form, f.id).change, question(form, f.id).value]),
      [["keep", undefined, "text"], ["reword", "review", "text"], ["choice", "cleared", undefined], ["consent", "cleared", undefined], ["added", "added", undefined]],
    );
    assert.equal(active(form).notice!.code, "form_updated");
    assert.deepEqual(active(form).notice!.removed, ["Prompt removed"]);
    assert.equal(calls.length, 4);
    await form.submit();
    assert.equal(form.getSnapshot().status, "submitted");
  });

  it("points to the hosted form after any other refusal", async () => {
    const errors: Error[] = [];
    const server = fakeFetch(rendered(), checked(), problem(403, "FORBIDDEN", {}, { "X-Correlation-Id": "req-1" }));
    const form = createFormController({ code: "Ab12Cd34Ef56", locale: "en", fetch: server.fetch, onError: (e) => errors.push(e) });
    await until(form, (view) => view.status === "editing");
    type(form, "a", "secret");
    await delay(0);
    server.calls.length = 0;
    await form.submit();
    assert.equal(active(form).notice!.code, "cannot_submit_here");
    assert.ok(active(form).hostedUrl);
    assert.equal(question(form, "a").value, "secret");
    assert.ok(errors.length > 0 && errors.every((e) => !/secret/.test(`${e.message}${JSON.stringify(e)}`)));
  });
});

describe("form failures", () => {
  const unknown = { kind: "file_upload" };

  it("hands a question without a component to unsupported, and blocks only when required", async () => {
    const fields = [field("a"), field("f", unknown)];
    const shape = { fields, visible: ["a", "f"], required: ["f"], dependsOn: [] };
    const { form } = await open(rendered(shape), checked(["a", "f"], ["f"]));
    const view = active(form);
    const drawn = view.steps[0]!.questions.map((q) => renderQuestion<string>({ unsupported: (u) => `${u.reason} ${u.wireKind} ${u.hostedUrl}` }, q, view));
    assert.deepEqual(drawn, [`no_component text ${view.hostedUrl}`, `unknown_kind file_upload ${view.hostedUrl}`]);
    type(form, "a", "x");
    assert.deepEqual(await form.submit(), { focusId: "f" });
  });

  it("shows an unknown item that takes no answer without a link", async () => {
    const { form } = await open(rendered({ fields: [field("h", unknown, { answerable: false })], visible: ["h"] }));
    const view = active(form);
    const item = renderQuestion({ unsupported: (u) => u }, view.steps[0]!.questions[0]!, view);
    assert.equal(item.answerable, false);
    assert.equal(item.hostedUrl, undefined);
    assert.equal(item.message, undefined);
  });

  it("finds the receipt once a withdrawn form is back", async () => {
    const { form, calls } = await open(rendered(), checked(), offline, problem(404, "NOT_FOUND"), accepted());
    await form.submit();
    form.retry();
    await until(form, () => active(form).notice?.code === "maybe_received");
    await delay(0);
    form.retry();
    await until(form, (view) => view.status === "submitted");
    assert.equal(calls[4]!.headers.get("Idempotency-Key"), calls[2]!.headers.get("Idempotency-Key"));
  });

  it("keeps nothing in the browser, so a reloaded page starts a new response", async () => {
    const first = await open(rendered(), checked(), offline);
    await first.form.submit();
    const second = await open(rendered(), checked(), accepted());
    await second.form.submit();
    assert.notEqual(second.calls[2]!.headers.get("Idempotency-Key"), first.calls[2]!.headers.get("Idempotency-Key"));
  });

  it("says how long to wait when the address is rate limited, and stays editable", async () => {
    // Longer than one timer can run.
    const server = fakeFetch(rendered(), problem(429, "RATE_LIMITED", {}, { "Retry-After": "3000000" }), checked());
    const form = createFormController({ code: "Ab12Cd34Ef56", locale: "en", fetch: server.fetch });
    const off = form.subscribe(() => {});
    await until(form, (view) => view.status === "editing");
    await form.submit();
    assert.equal(active(form).notice!.message, "Too many attempts. Try again in 3000000 seconds.");
    await form.submit();
    assert.equal(active(form).status, "editing");
    assert.equal(active(form).notice!.code, "rate_limited");
    form.retry();
    await delay(20);
    assert.equal(server.calls.length, 2);
    off();

    const short = await open(rendered(), problem(429, "RATE_LIMITED", {}, { "Retry-After": "1" }));
    await short.form.submit();
    await until(short.form, () => active(short.form).notice === undefined);
  });

  it("checks again only after the wait", async () => {
    const { form, calls } = await open(rendered(), problem(429, "RATE_LIMITED", {}, { "Retry-After": "1" }), checked());
    type(form, "a", "x");
    await until(form, () => active(form).notice?.code === "rate_limited");
    const before = Date.now();
    form.retry();
    await until(form, () => calls.length === 3 && !active(form).checking);
    assert.ok(Date.now() - before >= 900);
  });

  it("connects to the API origin only", async () => {
    const { form, calls } = await open(rendered(), checked(), accepted());
    await form.submit();
    assert.deepEqual([...new Set(calls.map((call) => new URL(call.url).origin))], ["https://api.gatherdeal.ai"]);
  });
});

describe("form interruptions and updates", () => {
  const conflict = () => problem(409, "FORM_REVISION_CONFLICT");
  const both = { visible: ["a", "b"], dependsOn: [] };
  /** A reply that waits for release(). */
  function held(response: Response) {
    let release = () => {};
    const gate = new Promise<Response>((resolve) => { release = () => resolve(response); });
    return { reply: () => gate, release: () => release() };
  }
  const settled = (form: FormController, code: string) =>
    until(form, () => active(form).notice?.code === code && !active(form).checking);
  const reworded = [field("a", textSpec, { prompt: "Other words" }), field("b")];
  /** Answers "a", meets a conflict on send, and moves to a revision that rewords it. */
  async function updated(...after: Reply[]) {
    const created = await open(rendered(both), conflict(), rendered({ ...both, revision: "r2", fields: reworded }), ...after);
    type(created.form, "a", "kept");
    await created.form.submit();
    return created;
  }

  it("drops a check answer that arrives after a newer edit", async () => {
    const late = held(checked(["a", "b"]));
    const { form, calls } = await open(rendered(), late.reply, checked(["a"]));
    type(form, "a", "x");
    await until(form, () => active(form).checking);
    type(form, "a", "xy");
    await until(form, () => calls.length === 3 && !active(form).checking);
    late.release();
    await delay(0);
    assert.equal(active(form).steps[0]!.questions.length, 1);
  });

  it("stops requests when the last subscriber leaves", async () => {
    const late = held(rendered());
    const server = fakeFetch(late.reply);
    const form = createFormController({ code: "Ab12Cd34Ef56", locale: "en", fetch: server.fetch });
    const off = form.subscribe(() => {});
    const before = form.getSnapshot();
    off();
    assert.equal(server.calls[0]!.init.signal!.aborted, true);
    late.release();
    await delay(0);
    assert.equal(form.getSnapshot(), before);
  });

  it("tells an unchanged revision after a conflict from one after sending as new", async () => {
    const first = await open(rendered(both), conflict(), rendered(both));
    await first.form.submit();
    assert.equal(active(first.form).notice!.code, "check_failed");

    const { form, calls } = await open(rendered(both), checked(["a", "b"]), offline, conflict(), rendered(both), checked(["a", "b"]), accepted());
    await form.submit();
    form.retry();
    await until(form, () => active(form).canSendAsNew);
    await delay(0);
    form.sendAsNew();
    await settled(form, "review_answers");
    await form.submit();
    assert.equal(form.getSnapshot().status, "submitted");
    assert.equal(calls.length, 7);
    assert.notEqual(calls[6]!.headers.get("Idempotency-Key"), calls[2]!.headers.get("Idempotency-Key"));
  });

  it("drops a pending update once a send has checked the current revision", async () => {
    const server = fakeFetch(rendered(both), conflict(), rendered(both), checked(["a", "b"], ["a"]));
    const form = createFormController({ code: "Ab12Cd34Ef56", locale: "en", fetch: server.fetch });
    const off = form.subscribe(() => {});
    await until(form, (view) => view.status === "editing");
    await form.submit();
    await form.submit();
    assert.equal(active(form).notice!.code, "review_answers");
    off();
    form.subscribe(() => {});
    assert.equal(active(form).checking, false);
    await delay(0);
    assert.equal(server.calls.length, 4);
  });

  it("keeps the answers when the new revision cannot be rendered, unless the form is closed", async () => {
    const failed = await open(rendered(both), conflict(), offline);
    type(failed.form, "a", "kept");
    await failed.form.submit();
    assert.equal(active(failed.form).notice!.code, "check_failed");
    assert.equal(question(failed.form, "a").value, "kept");
    for (const [answer, reason] of [[problem(404, "NOT_FOUND"), "not_found"], [problem(409, "FORM_DEADLINE_PASSED"), "deadline_passed"]] as const) {
      const { form } = await open(rendered(both), conflict(), answer);
      await form.submit();
      const view = form.getSnapshot();
      assert.ok(view.status === "unavailable" && view.reason === reason);
    }
  });

  it("updates when a check while typing meets a new revision", async () => {
    const { form } = await open(rendered(), conflict(), rendered({ revision: "r2" }), checked());
    type(form, "a", "x");
    await settled(form, "form_updated");
    assert.equal(question(form, "a").value, "x");
  });

  it("asks to check marked answers only when an answer is marked", async () => {
    const same = await open(rendered(both), conflict(), rendered({ ...both, revision: "r2" }), checked(["a", "b"]));
    await same.form.submit();
    assert.equal(active(same.form).notice!.message, "This form was changed. Check your answers, then send again.");
    const { form } = await updated(checked(["a", "b"]));
    assert.match(active(form).notice!.message, /marked answers/);
  });

  it("keeps answers and marks when the check after an update fails", async () => {
    const { form } = await updated(offline);
    assert.equal(active(form).notice!.code, "check_failed");
    assert.equal(question(form, "a").value, "kept");
    assert.equal(question(form, "a").change, "review");
  });

  it("keeps the marks until the confirming check succeeds", async () => {
    const { form, calls } = await updated(checked(["a", "b"]), offline, checked(["a", "b"]), accepted());
    await form.submit();
    assert.equal(question(form, "a").change, "review");
    await form.submit();
    assert.equal(form.getSnapshot().status, "submitted");
    assert.equal(calls.length, 7);
  });

  it("sends nothing on the first send after an update that marked an answer", async () => {
    const { form, calls } = await open(
      rendered(), conflict(), rendered({ revision: "r2", fields: reworded }), checked(), checked(), accepted(),
    );
    type(form, "a", "kept");
    await settled(form, "form_updated");
    assert.deepEqual(await form.submit(), { focusId: "a" });
    assert.equal(calls.length, 4);
    await form.submit();
    assert.equal(form.getSnapshot().status, "submitted");
  });

  it("repeats an update that could not be rendered", async () => {
    for (const [failure, code] of [[offline, "check_failed"], [problem(429, "RATE_LIMITED"), "rate_limited"]] as const) {
      const { form } = await open(rendered(both), conflict(), failure, rendered({ ...both, revision: "r2" }), checked(["a", "b"]));
      await form.submit();
      assert.equal(active(form).notice!.code, code);
      form.retry();
      await settled(form, "form_updated");
    }
  });

  it("marks an answer when its option, spec or help text changed", async () => {
    const choice = { kind: "single_choice", options: ["o1"] };
    const option = (label: string) => ({ options: [{ id: "o1", label }] });
    const fields = [field("label", choice, option("One")), field("spec"), field("help", textSpec, { help: "Old" })];
    const changed = [
      field("label", choice, option("Uno")), field("spec", { ...textSpec, max_length: 50 }),
      field("help", textSpec, { help: "New" }),
    ];
    const shape = { visible: ["label", "spec", "help"], dependsOn: [] };
    const { form } = await open(
      rendered({ ...shape, fields }), conflict(),
      rendered({ ...shape, revision: "r2", fields: changed }), checked(shape.visible),
    );
    (question(form, "label") as Extract<KnownQuestion, { kind: "single_choice" }>).setValue("o1");
    type(form, "spec", "kept");
    type(form, "help", "kept");
    await form.submit();
    assert.deepEqual(shape.visible.map((id) => question(form, id).change), ["review", "review", "review"]);
  });

  it("keeps the other options of a multiple choice", async () => {
    const options = [{ id: "o1", label: "One" }, { id: "o2", label: "Two" }];
    const multi = (list: typeof options) =>
      field("m", { kind: "multi_choice", options: list.map((o) => o.id) }, { options: list });
    const shape = { visible: ["m"], dependsOn: [] };
    const { form } = await open(
      rendered({ ...shape, fields: [multi(options)] }), conflict(),
      rendered({ ...shape, revision: "r2", fields: [multi(options.slice(1))] }), checked(["m"]),
    );
    (question(form, "m") as Extract<KnownQuestion, { kind: "multi_choice" }>).setValue(["o1", "o2"]);
    await form.submit();
    assert.deepEqual(question(form, "m").value, ["o2"]);
    assert.equal(question(form, "m").change, "review");
  });

  it("points to the hosted form when the answers are not in the expected form", async () => {
    const { form } = await open(rendered(both), problem(422, "VALIDATION_FAILED"));
    type(form, "a", "kept");
    await form.submit();
    assert.equal(active(form).notice!.code, "cannot_submit_here");
    assert.equal(question(form, "a").value, "kept");
  });

  it("leaves out a presentation it does not know", async () => {
    const { form } = await open(rendered({ fields: [field("a", textSpec, { presentation: "wheel" })] }));
    assert.equal("presentation" in question(form, "a"), false);
  });

  it("does not change a violation list it has handed out", async () => {
    const refused = () => problem(422, "FORM_ANSWERS_INVALID", { details: { violations: [{ code: "later_rule" }] } });
    const { form } = await open(rendered(both), checked(["a", "b"]), refused());
    const done = form.submit();
    assert.equal(active(form).status, "submitting");
    const before = active(form).violations;
    await done;
    assert.equal(active(form).violations.length, 1);
    assert.equal(before.length, 0);
  });

  it("keeps the snapshot when stopping changes nothing", async () => {
    const server = fakeFetch(rendered());
    const form = createFormController({ code: "Ab12Cd34Ef56", locale: "en", fetch: server.fetch });
    const off = form.subscribe(() => {});
    await until(form, (view) => view.status === "editing");
    const view = form.getSnapshot();
    off();
    assert.equal(form.getSnapshot(), view);
  });

  it("treats a refusal it cannot read as an unknown result", async () => {
    const refused = problem(422, "FORM_ANSWERS_INVALID", { details: { violations: [null] } });
    const { form } = await open(rendered(both), checked(["a", "b"]), refused);
    await form.submit();
    assert.equal(active(form).status, "unconfirmed");
  });
});
