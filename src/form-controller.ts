import { checkBaseURL } from "./base-url.js";
import { APIError, type InvalidResponseError } from "./errors.js";
import { readDocument, readEvaluation, readViolation, type Document, type Evaluation, type Field, type ServerViolation, type Value } from "./form-document.js";
import { prepareLanguage, textLanguage, type TextLanguage } from "./form-language.js";
import { campaignNotice, texts, trafficNotice, type Texts } from "./form-texts.js";
import type { ActiveForm, FormController, FormNotice, FormSnapshot, Question, TrafficSource, Violation } from "./form-types.js";
import type { Operation } from "./generated/operation.js";
import { publishedFormsEvaluate, publishedFormsGet, publishedFormsSubmit } from "./generated/form/v1/operations.js";
import { serializeRequest, type SerializedRequest } from "./request.js";
import { isBrowserLike, longSleep, randomId } from "./runtime.js";
import { invoke, type TransportConfig } from "./transport.js";
import { VERSION } from "./version.js";

const BASE_URL = "https://api.gatherdeal.ai";
const CHECK_DELAY = 250;
const MAX_BODY_BYTES = 64 * 1024;

type SubmitResult = { readonly focusId?: string };
type NoticeCode = FormNotice["code"];

/** The language of the built-in texts of each snapshot, for renderQuestion. */
export const snapshotLanguage = new WeakMap<ActiveForm, TextLanguage>();

/**
 * The source as the API takes it. The API leaves out a badly written value by
 * itself, but refuses the whole response for one that is not readable text.
 */
function trafficOf(source: TrafficSource | undefined) {
  // Every value the API stores is short, visible ASCII.
  const text = (value: unknown) => typeof value === "string" && /^[!-~]{1,253}$/.test(value) ? value : undefined;
  const page = text(source?.pageId);
  if (page === undefined) return undefined;
  const code = text(source!.code);
  const host = text(source!.referrerHost);
  return { page_id: page, ...(code === undefined ? {} : { code }), ...(host === undefined ? {} : { referrer_host: host }) };
}

function closedReason(error: unknown): "deadline_passed" | "closed" | "response_cap_reached" | undefined {
  if (!(error instanceof APIError)) return undefined;
  if (error.code === "FORM_DEADLINE_PASSED") {
    return (error.details as { reason?: unknown } | undefined)?.reason === "closed" ? "closed" : "deadline_passed";
  }
  return error.code === "FORM_RESPONSE_CAP_REACHED" ? "response_cap_reached" : undefined;
}

const isConflict = (error: unknown) => error instanceof APIError && error.code === "FORM_REVISION_CONFLICT";

/** True when the server answered that it did not accept the request. */
function isRefusal(error: unknown): error is APIError {
  return error instanceof APIError && error.status >= 400 && error.status < 500 &&
    error.status !== 408 && error.status !== 429 && error.code !== "CONFLICT";
}

function checkNotice(error: unknown): NoticeCode {
  if (error instanceof APIError && error.status === 429) return "rate_limited";
  return isRefusal(error) ? "cannot_submit_here" : "check_failed";
}

/** A number or date that is not yet written in the form the API takes. */
function unfinished(field: Field, value: Value): "invalid_integer" | "invalid_decimal" | "invalid_date" | undefined {
  switch (field.kind) {
    case "integer":
      return Number.isSafeInteger(value) ? undefined : "invalid_integer";
    case "decimal":
      return /^-?(0|[1-9]\d*)(\.\d+)?$/.test(String(value)) ? undefined : "invalid_decimal";
    case "date": {
      const written = String(value);
      const time = /^\d{4}-\d{2}-\d{2}$/.test(written) ? Date.parse(written) : Number.NaN;
      return !Number.isNaN(time) && new Date(time).toISOString().startsWith(written) ? undefined : "invalid_date";
    }
    default:
      return undefined;
  }
}

function fieldsOf(form: Document): Field[] {
  return form.steps.flatMap((step) => step.fields);
}

export function createFormController(options: {
  code: string;
  locale: string;
  baseURL?: string;
  fetch?: typeof fetch;
  onError?: (error: Error) => void;
  trafficSource?: TrafficSource | undefined;
}): FormController {
  const { code, onError, fetch: fetchImpl } = options;
  if (typeof code !== "string" || !/^[0-9A-Za-z]{12}$/.test(code)) {
    throw new TypeError("GatherDeal: code must be the 12 characters of a form link");
  }
  const traffic = trafficOf(options.trafficSource);
  const locale = prepareLanguage(options.locale);
  const language = textLanguage(locale);
  const say: Texts = texts[language];
  const baseUrl = `${checkBaseURL("baseURL", options.baseURL ?? BASE_URL, false)}/form`;
  const config: TransportConfig = {
    fetch: (input, init) => fetchImpl === undefined ? globalThis.fetch(input, init) : fetchImpl(input, init),
    maxRetries: 0,
    timeout: 60_000,
    requestHeaders: () => ({
      "X-GatherDeal-Client": `sdk-js/${VERSION}`,
      ...(isBrowserLike() ? {} : { "User-Agent": `GatherDeal/JS ${VERSION}` }),
    }),
  };

  const listeners = new Set<() => void>();
  let snapshot: FormSnapshot | undefined;

  let phase: "loading" | "load_failed" | "active" | "unavailable" | "submitted" = "loading";
  let unavailable: "not_found" | "deadline_passed" | "closed" | "response_cap_reached" = "not_found";
  let responseId = "";

  let form: Document | undefined;
  let fields = new Map<string, Field>();
  let visible: ReadonlySet<string> = new Set();
  let required: ReadonlySet<string> = new Set();
  let utm: Record<string, string> = {};
  const answers = new Map<string, Value>();
  const problems = new Map<string, Violation[]>();
  let formProblems: Violation[] = [];
  const marks = new Map<string, "added" | "review" | "cleared">();
  let notice: FormNotice | undefined;
  let honeypot = "";

  let status: ActiveForm["status"] = "editing";
  let checking = false;
  let canSendAsNew = false;
  /** Set after an update until the visitor was shown what changed. */
  let unseen = false;
  let attempt: { readonly request: SerializedRequest; readonly key: string; retryAt: number } | undefined;
  let running: Promise<SubmitResult> | undefined;

  let loading: AbortController | undefined;
  /** The submission or update in progress. */
  let work: AbortController | undefined;
  let checker: AbortController | undefined;
  let checkTimer: ReturnType<typeof setTimeout> | undefined;
  let updating = false;
  /** True while an update waits for the new revision. */
  let rendering = false;
  let needsUpdate = false;
  /** Set by sendAsNew() until its update has its answer: the same revision is then expected. */
  let sendingAsNew = false;
  let loadWaitMs: number | undefined;
  let needsCheck = false;
  let dependencyVersion = 0;
  /** When the API accepts the next check, after it limited one. */
  let checkRetryAt = 0;
  /** The notice that says so, cleared when the wait ends. */
  let waitNotice: FormNotice | undefined;
  let expiry: AbortController | undefined;

  function emit(): void {
    snapshot = undefined;
    for (const listener of listeners) listener();
  }

  function report(error: unknown): void {
    if (onError === undefined || !(error instanceof Error)) return;
    // A new Error: the original carries the response body, which may repeat what was sent.
    const requestID = (error as Partial<APIError>).requestID;
    const what = error instanceof APIError ? `${error.operation}: ${error.code ?? "HTTP"} (${error.status})` : error.message;
    const safe = new Error(requestID === undefined ? what : `${what}, request ${requestID}`);
    safe.name = error.name;
    onError(safe);
  }

  async function call<T>(
    op: Operation,
    request: SerializedRequest,
    signal: AbortSignal,
    read: (data: unknown, invalid: (message: string) => InvalidResponseError) => T,
    idempotencyKey?: string,
  ): Promise<T> {
    try {
      const options = { signal, ...(idempotencyKey === undefined ? {} : { idempotencyKey }) };
      return (await invoke(config, op, {}, request, options, read)).data;
    } catch (error) {
      if (!signal.aborted) report(error);
      throw error;
    }
  }

  const render = (signal: AbortSignal) =>
    call(publishedFormsGet, serializeRequest(publishedFormsGet, { locale }, baseUrl, code), signal, readDocument);

  /** The wait out of a Retry-After, or nothing when there is none left. */
  function waitUntil(time: number, signal: AbortSignal): Promise<void> | undefined {
    const wait = time - Date.now();
    return wait > 0 ? longSleep(wait, signal) : undefined;
  }

  async function evaluate(ids: Iterable<string>, signal: AbortSignal): Promise<Evaluation> {
    const wait = waitUntil(checkRetryAt, signal);
    if (wait) await wait;
    const body = { locale: form!.locale, answers: wire(ids) };
    const request = serializeRequest(publishedFormsEvaluate, body, baseUrl, form!.revisionId);
    return call(publishedFormsEvaluate, request, signal, readEvaluation);
  }

  /** The finished answers among ids, in form order. Answers to hidden questions are dropped by apply(). */
  function wire(ids: Iterable<string>) {
    const wanted = new Set(ids);
    return [...fields.values()].flatMap((field) => {
      const value = answers.get(field.id);
      if (value === undefined || !wanted.has(field.id) || unfinished(field, value)) return [];
      return [{ field_id: field.id, value: { kind: field.kind, value } }];
    });
  }

  function close(reason: typeof unavailable): void {
    phase = "unavailable";
    unavailable = reason;
    stop();
    answers.clear();
    attempt = undefined;
  }

  function campaign(captured: readonly string[]): Record<string, string> {
    const query = new URLSearchParams((globalThis as { location?: { search?: string } }).location?.search ?? "");
    const values: Record<string, string> = {};
    for (const key of captured) {
      // Values the API would refuse are dropped rather than blocking the response.
      const value = query.get(key)?.trim();
      if (value && !/\p{Cc}/u.test(value) && Array.from(value).length <= 128) values[key] = value;
    }
    return values;
  }

  function install(next: Document): void {
    form = next;
    fields = new Map(fieldsOf(next).map((field) => [field.id, field]));
    visible = next.evaluation.visible;
    required = next.evaluation.required;
    utm = campaign(next.captureUtm);
  }

  /** Applies visibility and requiredness; true when an answer was dropped. */
  function apply(evaluation: Evaluation): boolean {
    visible = evaluation.visible;
    required = evaluation.required;
    let dropped = false;
    for (const id of [...answers.keys()]) {
      if (visible.has(id)) continue;
      answers.delete(id);
      problems.delete(id);
      dropped = true;
    }
    return dropped;
  }

  const violation = (code: string, scalarCode?: string, message?: string): Violation => {
    const own = (name: string | undefined) =>
      name !== undefined && Object.hasOwn(say, name) ? say[name as keyof Texts] : undefined;
    return {
      code,
      ...(scalarCode === undefined ? {} : { scalarCode }),
      message: message ?? own(scalarCode) ?? own(code) ?? say.invalid_answer,
    };
  };

  function addProblem(id: string | undefined, problem: Violation): void {
    if (id === undefined || !fields.has(id) || !visible.has(id)) formProblems = [...formProblems, problem];
    else problems.set(id, [...(problems.get(id) ?? []), problem]);
  }

  function showViolations(list: readonly ServerViolation[]): void {
    for (const item of list) addProblem(item.fieldId, violation(item.code, item.scalarCode, item.message));
  }

  function firstField(concerns: (id: string) => boolean): SubmitResult {
    for (const id of fields.keys()) if (visible.has(id) && concerns(id)) return { focusId: id };
    return {};
  }

  const waitMessage = (ms: number) => say.wait.replace("{n}", String(Math.ceil(ms / 1000)));

  function setNotice(code: NoticeCode, extra: { removed?: readonly string[] | undefined; waitMs?: number | undefined } = {}): void {
    const message = extra.waitMs === undefined ? say[code] : waitMessage(extra.waitMs);
    notice = { code, message, ...(extra.removed?.length ? { removed: extra.removed } : {}) };
  }

  function expireWaitNotice(): void {
    expiry?.abort();
    const limited = waitNotice;
    if (limited === undefined || notice !== limited || listeners.size === 0) return;
    const { signal } = expiry = new AbortController();
    void longSleep(Math.max(0, checkRetryAt - Date.now()), signal).then(() => {
      if (notice !== limited) return;
      notice = undefined;
      emit();
    }, () => {});
  }

  /** Says how long checks stay limited. */
  function setWaitNotice(waitMs: number): void {
    setNotice("rate_limited", { removed: notice?.removed, waitMs });
    waitNotice = notice;
    expireWaitNotice();
  }

  function failedCheck(error: unknown): void {
    const code = checkNotice(error);
    const waitMs = code === "rate_limited" ? (error as APIError).retryAfterMs : undefined;
    if (waitMs === undefined) {
      setNotice(code, { removed: notice?.removed });
      return;
    }
    checkRetryAt = Date.now() + waitMs;
    setWaitNotice(waitMs);
  }

  async function load(): Promise<void> {
    const controller = loading = new AbortController();
    loadWaitMs = undefined;
    try {
      const next = await render(controller.signal);
      if (controller.signal.aborted) return;
      install(next);
      phase = "active";
    } catch (error) {
      if (controller.signal.aborted) return;
      const reason = closedReason(error) ?? (error instanceof APIError && error.status === 404 ? "not_found" : undefined);
      if (reason !== undefined) close(reason);
      else {
        phase = "load_failed";
        if (error instanceof APIError && error.status === 429) loadWaitMs = error.retryAfterMs;
      }
    }
    loading = undefined;
    emit();
  }

  function cancelCheck(): void {
    clearTimeout(checkTimer);
    checkTimer = undefined;
    needsCheck = false;
    if (checker === undefined) return;
    checker.abort();
    checker = undefined;
    checking = false;
  }

  function scheduleCheck(): void {
    cancelCheck();
    needsCheck = true;
    checkTimer = setTimeout(() => void runCheck(), CHECK_DELAY);
  }

  async function runCheck(): Promise<void> {
    cancelCheck();
    needsUpdate = false;
    sendingAsNew = false;
    const controller = checker = new AbortController();
    needsCheck = true;
    checking = true;
    emit();
    try {
      const evaluation = await evaluate(form!.dependsOn, controller.signal);
      if (controller.signal.aborted) return;
      apply(evaluation);
      if (notice?.code === "check_failed" || notice?.code === "rate_limited") notice = undefined;
    } catch (error) {
      if (controller.signal.aborted) return;
      const reason = closedReason(error);
      if (reason !== undefined) close(reason);
      else if (isConflict(error)) {
        void update(false);
        return;
      } else failedCheck(error);
    }
    checker = undefined;
    needsCheck = false;
    checking = false;
    emit();
  }

  /** Moves the answers onto a new revision and returns the prompts of answered questions that are gone. */
  function carryOver(previous: ReadonlyMap<string, Field>): string[] {
    const removed: string[] = [];
    for (const [id, old] of previous) {
      const value = answers.get(id);
      const field = fields.get(id);
      if (value === undefined) continue;
      if (field === undefined) {
        answers.delete(id);
        removed.push(old.prompt);
        continue;
      }
      const chosen = old.options.length === 0 ? [] : typeof value === "string" ? [value] : value as readonly string[];
      const label = (of: Field, option: string) => of.options.find((item) => item.id === option)?.label;
      const kept = chosen.filter((option) => label(field, option) !== undefined);
      const textChanged = field.prompt !== old.prompt || field.help !== old.help ||
        chosen.some((option) => label(field, option) !== label(old, option));
      const consent = field.extra.mustBeTrue === true || old.extra.mustBeTrue === true;
      if ((chosen.length > 0 && kept.length === 0) || (consent && textChanged)) {
        answers.delete(id);
        marks.set(id, "cleared");
      } else if (textChanged || field.spec !== old.spec) {
        if (field.kind === "multi_choice") answers.set(id, kept);
        marks.set(id, "review");
      }
    }
    for (const id of fields.keys()) if (!previous.has(id)) marks.set(id, "added");
    for (const id of [...marks.keys()]) if (!fields.has(id)) marks.delete(id);
    return removed;
  }

  async function update(fromSend: boolean): Promise<SubmitResult> {
    cancelCheck();
    const controller = work = new AbortController();
    const signal = controller.signal;
    updating = true;
    rendering = true;
    needsUpdate = false;
    status = "editing";
    checking = true;
    emit();
    let result: SubmitResult = {};
    try {
      const next = await render(signal);
      if (signal.aborted) return result;
      rendering = false;
      const expected = sendingAsNew;
      sendingAsNew = false;
      if (next.revisionId === form!.revisionId) {
        setNotice(expected ? "review_answers" : "check_failed");
        needsUpdate = !expected;
      } else {
        const previous = fields;
        install(next);
        problems.clear();
        formProblems = [];
        const removed = carryOver(previous);
        setNotice("form_updated", { removed });
        unseen = marks.size > 0;
        const version = dependencyVersion;
        try {
          const evaluation = await evaluate(fields.keys(), signal);
          if (signal.aborted) return result;
          apply(evaluation);
          if (version !== dependencyVersion) scheduleCheck();
        } catch (error) {
          if (signal.aborted) return result;
          const reason = closedReason(error);
          if (reason !== undefined) close(reason);
          else failedCheck(error);
        }
        if (fromSend) {
          unseen = false;
          result = firstField((id) => marks.has(id));
        }
      }
    } catch (error) {
      if (signal.aborted) return result;
      const reason = closedReason(error) ?? (error instanceof APIError && error.status === 404 ? "not_found" : undefined);
      if (reason !== undefined) close(reason);
      else {
        const limited = error instanceof APIError && error.status === 429;
        setNotice(limited ? "rate_limited" : "check_failed", {
          removed: notice?.removed,
          waitMs: limited ? error.retryAfterMs : undefined,
        });
        needsUpdate = true;
      }
    }
    work = undefined;
    updating = false;
    checking = checker !== undefined;
    emit();
    return result;
  }

  async function send(retried: boolean): Promise<SubmitResult> {
    const controller = work = new AbortController();
    const sent = attempt!;
    status = "submitting";
    emit();
    try {
      const wait = waitUntil(sent.retryAt, controller.signal);
      if (wait) await wait;
      const id = await call(publishedFormsSubmit, sent.request, controller.signal, (data, invalid) => {
        const { id } = data as { id?: unknown };
        if (typeof id !== "string") throw invalid("id is missing");
        return id;
      }, sent.key);
      phase = "submitted";
      responseId = id;
      answers.clear();
      attempt = undefined;
      work = undefined;
      emit();
      return {};
    } catch (error) {
      work = undefined;
      // Stopped while waiting or sending: the attempt is kept.
      if (controller.signal.aborted) return keepAttempt(undefined);
      const reason = closedReason(error);
      if (reason !== undefined) {
        close(reason);
        emit();
        return {};
      }
      const refused = isRefusal(error);
      if (refused && error.status === 422) {
        const invalid = error.code === "FORM_ANSWERS_INVALID";
        const list = invalid ? (error.details as { violations?: unknown } | undefined)?.violations : [];
        // A reply that cannot be read says nothing about the submission.
        if (!Array.isArray(list) || !list.every((item) => typeof item === "object" && item !== null)) {
          return keepAttempt(undefined);
        }
        dropAttempt();
        if (!invalid) return refuse();
        showViolations(list.map(readViolation));
        setNotice("review_answers");
        emit();
        return firstField((id) => problems.has(id));
      }
      if (!refused) return keepAttempt(error);
      if (retried) {
        status = "unconfirmed";
        canSendAsNew = true;
        setNotice("maybe_received");
        emit();
        return {};
      }
      dropAttempt();
      return isConflict(error) ? update(true) : refuse();
    }
  }

  /** The result is unknown: only the same attempt may be repeated. */
  function keepAttempt(error: unknown): SubmitResult {
    const limited = error instanceof APIError && error.status === 429;
    const waitMs = error instanceof APIError ? error.retryAfterMs : undefined;
    if (waitMs !== undefined) attempt!.retryAt = Date.now() + waitMs;
    status = "unconfirmed";
    if (canSendAsNew) setNotice("maybe_received");
    else if (limited) setNotice("rate_limited", { waitMs });
    else setNotice("unconfirmed");
    emit();
    return {};
  }

  function dropAttempt(): void {
    attempt = undefined;
    canSendAsNew = false;
    status = "editing";
  }

  function refuse(): SubmitResult {
    setNotice("cannot_submit_here");
    emit();
    return {};
  }

  async function check(): Promise<SubmitResult> {
    cancelCheck();
    status = "submitting";
    notice = undefined;
    problems.clear();
    formProblems = [];
    emit();

    const shown = visible;
    const body = {
      revision_id: form!.revisionId,
      locale: form!.locale,
      answers: wire(fields.keys()),
      honeypot,
      ...(Object.keys(utm).length > 0 ? { utm } : {}),
      ...(traffic === undefined ? {} : { traffic_source: traffic }),
    };
    const request = serializeRequest(publishedFormsSubmit, body, baseUrl, undefined);
    if (new TextEncoder().encode(request.body).length > MAX_BODY_BYTES) {
      status = "editing";
      setNotice("answers_too_long");
      emit();
      return {};
    }

    needsUpdate = false;
    sendingAsNew = false;
    const controller = work = new AbortController();
    let evaluation: Evaluation;
    try {
      evaluation = await evaluate(fields.keys(), controller.signal);
    } catch (error) {
      work = undefined;
      status = "editing";
      const reason = closedReason(error);
      if (controller.signal.aborted) emit();
      else if (reason !== undefined) {
        close(reason);
        emit();
      } else if (isConflict(error)) return update(true);
      else {
        failedCheck(error);
        emit();
      }
      return {};
    }
    work = undefined;
    if (controller.signal.aborted) {
      status = "editing";
      emit();
      return {};
    }

    marks.clear();
    const dropped = apply(evaluation);
    const changed = dropped || visible.size !== shown.size || [...visible].some((id) => !shown.has(id));
    const halfWritten = new Map<string, string>();
    for (const [id, value] of answers) {
      const problem = unfinished(fields.get(id)!, value);
      if (problem !== undefined) halfWritten.set(id, problem);
    }
    showViolations(evaluation.violations.filter((item) => item.fieldId === undefined || !halfWritten.has(item.fieldId)));
    for (const [id, problem] of halfWritten) addProblem(id, violation("invalid_answer", problem));
    for (const id of required) {
      if (visible.has(id) && !answers.has(id) && !problems.has(id)) addProblem(id, violation("missing_answer"));
    }

    if (changed || problems.size > 0 || formProblems.length > 0) {
      status = "editing";
      setNotice("review_answers");
      emit();
      return firstField((id) => problems.has(id) || !shown.has(id));
    }
    attempt = { request, key: randomId(), retryAt: 0 };
    return send(false);
  }

  /** Runs one submission; submit() returns it until it settles. */
  function start(task: () => Promise<SubmitResult>): Promise<SubmitResult> {
    const promise = task().finally(() => {
      if (running === promise) running = undefined;
    });
    running = promise;
    return promise;
  }

  function stop(): void {
    const wasChecking = checking;
    loading?.abort();
    loading = undefined;
    const interrupted = needsCheck;
    cancelCheck();
    needsCheck = interrupted;
    expiry?.abort();
    work?.abort();
    work = undefined;
    if (updating) {
      updating = false;
      checking = false;
      if (rendering) needsUpdate = true;
      else needsCheck = true;
    }
    if (checking !== wasChecking) snapshot = undefined;
  }

  function resume(): void {
    expireWaitNotice();
    if (phase === "loading") void load();
    else if (phase !== "active" || status !== "editing" || running !== undefined) return;
    else if (needsUpdate) void update(false);
    else if (needsCheck) scheduleCheck();
  }

  function setValue(id: string, input: Value | undefined): void {
    if (phase !== "active" || status !== "editing" || !visible.has(id) || fields.get(id)?.kind === undefined) return;
    const value = input === "" || (Array.isArray(input) && input.length === 0) ? undefined
      : Array.isArray(input) ? [...input] : input;
    if (Object.is(value, answers.get(id))) return;
    if (value === undefined) answers.delete(id);
    else answers.set(id, value);
    problems.delete(id);
    // During an update the check that ends it reads the newest answers.
    if (form!.dependsOn.has(id)) {
      dependencyVersion++;
      if (!updating) scheduleCheck();
    }
    emit();
  }

  function question(field: Field): Question {
    const change = marks.get(field.id);
    const common = {
      id: field.id,
      prompt: field.prompt,
      ...(field.help === undefined ? {} : { help: field.help }),
      required: required.has(field.id),
      disabled: status !== "editing",
      violations: problems.get(field.id) ?? [],
      ...(change === undefined ? {} : { change }),
    };
    if (field.kind === undefined) {
      return { ...common, kind: "unknown", wireKind: field.wireKind, answerable: field.answerable };
    }
    return {
      ...common,
      ...field.extra,
      kind: field.kind,
      ...(field.kind === "single_choice" || field.kind === "multi_choice" ? { options: field.options } : {}),
      value: answers.get(field.id),
      setValue: (value: Value | undefined) => setValue(field.id, value),
    } as Question;
  }

  /** What is recorded beside the answers, or nothing. */
  function recordedNotice(current: Document): string {
    return [
      ...(current.captureUtm.length > 0 ? [campaignNotice, current.captureUtm.join(", ")] : []),
      ...(traffic === undefined ? [] : [trafficNotice]),
    ].join("\n");
  }

  function hostedUrl(current: Document): string {
    const url = new URL(current.hostedUrl);
    url.searchParams.set("locale", current.locale);
    for (const [key, value] of Object.entries(utm)) url.searchParams.set(key, value);
    return url.href;
  }

  /** An update may leave no question marked, and the text must not say otherwise. */
  function shownNotice(current: FormNotice): FormNotice {
    if (current.code !== "form_updated" || [...marks.keys()].some((id) => visible.has(id))) return current;
    return { ...current, message: say.form_updated_unmarked };
  }

  function build(): FormSnapshot {
    switch (phase) {
      case "loading":
        return { status: "loading" };
      case "load_failed":
        return { status: "load_failed", message: loadWaitMs === undefined ? say.load_failed : waitMessage(loadWaitMs) };
      case "unavailable":
        return { status: "unavailable", reason: unavailable, message: say[unavailable] };
      case "submitted":
        return { status: "submitted", responseId, message: say.submitted };
      case "active": {
        const current = form!;
        const recorded = recordedNotice(current);
        const active: ActiveForm = {
          status,
          checking,
          canSendAsNew: canSendAsNew && status === "unconfirmed",
          title: current.title,
          locale: current.locale,
          locales: current.locales,
          hostedUrl: hostedUrl(current),
          ...(recorded === "" ? {} : { campaignNotice: recorded }),
          ...(notice === undefined ? {} : { notice: shownNotice(notice) }),
          violations: formProblems,
          steps: current.steps.flatMap((step) => {
            const questions = step.fields.filter((field) => visible.has(field.id)).map(question);
            return questions.length === 0 ? [] : [{ ...(step.title === undefined ? {} : { title: step.title }), questions }];
          }),
        };
        snapshotLanguage.set(active, language);
        return active;
      }
    }
  }

  return {
    subscribe(listener) {
      const first = listeners.size === 0;
      listeners.add(listener);
      if (first) resume();
      return () => {
        if (listeners.delete(listener) && listeners.size === 0) stop();
      };
    },
    getSnapshot: () => snapshot ??= build(),
    submit() {
      if (running !== undefined) return running;
      if (phase !== "active" || status !== "editing" || updating) return Promise.resolve({});
      if (unseen) {
        unseen = false;
        const result = firstField((id) => marks.has(id));
        if (result.focusId !== undefined) return Promise.resolve(result);
      }
      // A limited check: say how long is left and keep the form editable.
      const waitMs = checkRetryAt - Date.now();
      if (waitMs > 0) {
        setWaitNotice(waitMs);
        emit();
        return Promise.resolve({});
      }
      return start(check);
    },
    retry() {
      if (running !== undefined || updating) return;
      if (phase === "load_failed") {
        phase = "loading";
        emit();
        void load();
      } else if (phase !== "active") {
        return;
      } else if (status === "unconfirmed") {
        void start(() => send(true));
      } else if (needsUpdate) {
        void update(false);
      } else if (notice?.code === "check_failed" || notice?.code === "rate_limited") {
        void runCheck();
      }
    },
    sendAsNew() {
      if (running !== undefined || !canSendAsNew || status !== "unconfirmed") return;
      dropAttempt();
      notice = undefined;
      sendingAsNew = true;
      void update(false);
    },
    setHoneypot(value) {
      honeypot = value;
    },
  };
}
