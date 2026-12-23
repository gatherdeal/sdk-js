import { APIConnectionError, APIConnectionTimeoutError, APIError, InvalidResponseError, type ErrorContext } from "./errors.js";
import type { FeedHandlers, FeedOptions as GeneratedFeedOptions, Operation } from "./generated/operation.js";
import { serializeRequest } from "./request.js";
import { failure, mediaType, responseMetadata } from "./response.js";
import { sleep } from "./runtime.js";
import { credentialsFor, isHeaderToken, race, type TransportConfig } from "./transport.js";

export interface SSEReconnectOptions {
  enabled?: boolean;
  initialDelayMs?: number;
  maxDelayMs?: number;
  factor?: number;
  jitter?: boolean;
  /** Maximum consecutive reconnects. Zero allows unlimited reconnects. */
  maxRetries?: number;
}

export interface FeedOptions extends Omit<GeneratedFeedOptions, "reconnect" | "timeout" | "maxRetries"> {
  reconnect?: boolean | SSEReconnectOptions;
}

type FeedOperation = Operation & { result: Extract<Operation["result"], { kind: "feed" }> };

const IDLE_TIMEOUT = 60_000;
const MAX_TIMER_DELAY = 2_147_483_647;
const DEFAULT_RECONNECT = {
  enabled: true, initialDelayMs: 1_000, maxDelayMs: 30_000, factor: 2, jitter: true, maxRetries: 0,
};

class Reconnect {
  constructor(readonly error: APIError | APIConnectionError) {}
}

interface Frame {
  event: string;
  id: string;
  data: string;
}

async function* readFrames(
  body: ReadableStream<Uint8Array>,
  read: <T>(fn: () => Promise<T>) => Promise<T>,
): AsyncGenerator<Frame> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let pending = "", event = "", id = "";
  let data: string[] = [];
  let skipLF = false;
  try {
    for (;;) {
      const chunk = await read(async () => {
        let next = await reader.read();
        while (!next.done && next.value.byteLength === 0) next = await reader.read();
        return next;
      });
      if (chunk.done) return;
      const text = decoder.decode(chunk.value, { stream: true });
      if (text === "") continue;
      pending += skipLF && text.startsWith("\n") ? text.slice(1) : text;
      skipLF = false;
      const endings = /\r\n?|\n/g;
      let start = 0;
      for (const ending of pending.matchAll(endings)) {
        const line = pending.slice(start, ending.index);
        start = ending.index! + ending[0].length;
        skipLF = ending[0] === "\r" && start === pending.length;
        if (line === "") {
          if (event || id || data.length) yield { event, id, data: data.join("\n") };
          event = id = "";
          data = [];
          continue;
        }
        const colon = line.indexOf(":");
        const field = colon < 0 ? line : line.slice(0, colon);
        const value = colon < 0 ? "" : line.slice(colon + (line[colon + 1] === " " ? 2 : 1));
        if (field === "event") event = value;
        if (field === "id" && !value.includes("\0")) id = value;
        if (field === "data") data.push(value);
      }
      pending = pending.slice(start);
    }
  } finally {
    reader.releaseLock();
  }
}

function problemFrame(response: Response, frame: Frame, context: ErrorContext): APIError {
  let status: unknown;
  try {
    status = (JSON.parse(frame.data) as { status?: unknown } | null)?.status;
  } catch {
    // The response metadata below identifies the stream that sent the malformed frame.
  }
  const metadata = responseMetadata(response);
  if (typeof status === "number" && Number.isInteger(status) && status >= 400 && status <= 599) {
    metadata.headers.set("Content-Type", "application/problem+json");
    const error = failure({ ...metadata, status }, frame.data, context);
    if (typeof error.problem?.type === "string" && error.problem.type !== "" &&
        typeof error.problem.retryable === "boolean") return error;
  }
  throw new InvalidResponseError("malformed feed problem", metadata, context);
}

function shouldReconnect(error: APIError, opened: boolean): boolean {
  if (error.code === "FEED_RESYNC_REQUIRED" || error.status === 410) return false;
  return error.status === 429 || error.status >= 500 || (opened && (error.status === 401 || error.retryable));
}

export function subscribeFeed(
  config: TransportConfig,
  baseUrl: string,
  op: FeedOperation,
  parse: (data: unknown) => unknown,
  args: readonly unknown[],
  selectTypes?: (selection: unknown) => readonly string[],
): AbortController {
  const pathParams = op.parameters.filter((p) => p.in === "path");
  const pathCount = pathParams.length + Number(op.positional !== undefined);
  const handlers = args[pathCount + 1] as FeedHandlers<unknown>;
  const suppliedOptions = args[pathCount + 2] as FeedOptions | undefined;
  const options = {
    ...suppliedOptions,
    ...(suppliedOptions?.headers === undefined ? {} : { headers: { ...suppliedOptions.headers } }),
  };
  const reconnect = {
    ...DEFAULT_RECONNECT,
    ...(typeof options.reconnect === "object" ? options.reconnect : {}),
  };
  const controller = new AbortController();
  const { signal } = controller;
  const callerSignal = options.signal;
  const stop = () => controller.abort(callerSignal?.reason);
  if (callerSignal?.aborted) stop();
  else callerSignal?.addEventListener("abort", stop, { once: true });

  let cursor = options.cursor;
  let retries = 0;

  const consume = async (url: string, headers: Headers, context: ErrorContext) => {
    const connection = new AbortController();
    const connectionSignal = connection.signal;
    const stopConnection = () => connection.abort(signal.reason);
    signal.addEventListener("abort", stopConnection, { once: true });
    let response: Response | undefined;
    const read = async <T>(fn: () => Promise<T>): Promise<T> => {
      const timer = setTimeout(() => connection.abort(new APIConnectionTimeoutError(
        `${op.id}: feed idle for ${IDLE_TIMEOUT} ms`, context,
      )), IDLE_TIMEOUT);
      try {
        return await race(fn(), connectionSignal);
      } finally {
        clearTimeout(timer);
      }
    };
    const transportFailure = (cause: unknown) => new Reconnect(connection.signal.reason instanceof APIConnectionTimeoutError
      ? connection.signal.reason
      : new APIConnectionError(`${op.id}: feed connection interrupted`, context, { cause }));
    try {
      const attemptHeaders = new Headers(headers);
      if (cursor) attemptHeaders.set(op.result.cursorHeader, cursor);
      const credentials = credentialsFor(config, op, attemptHeaders);
      if (credentials.authorization !== undefined) attemptHeaders.set("Authorization", credentials.authorization);
      if (credentials.accessToken !== undefined) {
        const token = await race(Promise.resolve(credentials.accessToken()), connectionSignal);
        if (!isHeaderToken(token)) throw new TypeError("accessToken provider returned an unusable token");
        attemptHeaders.set("Authorization", `Bearer ${token}`);
      }
      if (signal.aborted) return;
      try {
        response = await read(() => config.fetch(url, {
          method: "GET", headers: attemptHeaders, redirect: "manual", credentials: "omit", signal: connectionSignal,
        }));
      } catch (cause) {
        throw transportFailure(cause);
      }
      if (signal.aborted) return;
      const metadata = responseMetadata(response);
      const invalid = (message: string) => new InvalidResponseError(message, metadata, context);
      if (response.status === 0 || response.redirected || response.type === "opaqueredirect" ||
          (response.status >= 300 && response.status < 400)) throw invalid("redirect refused");
      if (!response.ok) {
        const text = await read(() => response!.text()).catch(() => "");
        const error = failure(metadata, text, context);
        throw shouldReconnect(error, false) ? new Reconnect(error) : error;
      }
      if (response.status !== op.success.status || mediaType(metadata) !== "text/event-stream" || !response.body) {
        throw invalid("expected an event stream");
      }
      handlers.onOpen?.();
      if (signal.aborted) return;
      for await (const frame of readFrames(response.body, (fn) => read(fn).catch((cause: unknown) => {
        throw transportFailure(cause);
      }))) {
        if (signal.aborted) return;
        if (frame.event === "error") {
          const error = problemFrame(response, frame, context);
          throw shouldReconnect(error, true) ? new Reconnect(error) : error;
        }
        if (!frame.id || (frame.event !== "checkpoint" && frame.event !== "data")) continue;
        retries = 0;
        let handled: void | Promise<void>;
        if (frame.event === "checkpoint") {
          handled = handlers.onCheckpoint?.(frame.id);
        } else {
          const data: unknown = JSON.parse(frame.data);
          const type = (data as { type?: unknown } | null)?.type;
          handled = typeof type === "string" && !op.result.types.includes(type)
            ? handlers.onCheckpoint?.(frame.id)
            : handlers.onEvent(parse(data), frame.id);
        }
        await race(Promise.resolve(handled), signal);
        if (signal.aborted) return;
        cursor = frame.id;
      }
      throw new Reconnect(new APIConnectionError(`${op.id}: feed closed`, context));
    } finally {
      if (response?.body && !response.body.locked) void response.body.cancel().catch(() => undefined);
      signal.removeEventListener("abort", stopConnection);
      connection.abort();
    }
  };

  const run = async () => {
    if (signal.aborted) return;
    const selection = args[pathCount];
    const types = selectTypes === undefined ? selection : selectTypes(selection);
    const params = Object.fromEntries(op.parameters.map((p) => [
      p.member, p.in === "path" ? args[pathParams.indexOf(p) + Number(op.positional !== undefined)]
        : p.name === "types" ? types : (options as Record<string, unknown>)[p.name],
    ]));
    const url = serializeRequest(op, params, baseUrl, args[0]).url;
    const headers = new Headers(config.requestHeaders?.(options));
    headers.set("Accept", "text/event-stream");
    headers.delete(op.result.cursorHeader);

    for (let attempt = 1; !signal.aborted; attempt++) {
      try {
        await consume(url, headers, { operation: op.id, attempt });
      } catch (error) {
        if (signal.aborted) return;
        if (!(error instanceof Reconnect)) throw error;
        if (options.reconnect === false || !reconnect.enabled ||
            (reconnect.maxRetries > 0 && retries >= reconnect.maxRetries)) throw error.error;
        const base = Math.min(reconnect.initialDelayMs * reconnect.factor ** retries++, reconnect.maxDelayMs);
        const hint = error.error instanceof APIError ? error.error.retryAfterMs : undefined;
        const backoff = reconnect.jitter ? Math.round(base * (0.5 + Math.random() * 0.5)) : base;
        let delay = Math.max(backoff, hint !== undefined && Number.isFinite(hint) ? hint : 0);
        while (delay > MAX_TIMER_DELAY) {
          await sleep(MAX_TIMER_DELAY, signal);
          delay -= MAX_TIMER_DELAY;
        }
        await sleep(delay, signal);
      }
    }
  };

  void run().finally(() => callerSignal?.removeEventListener("abort", stop)).catch((error: unknown) => {
    if (!signal.aborted) handlers.onError?.(error);
  });
  return controller;
}
