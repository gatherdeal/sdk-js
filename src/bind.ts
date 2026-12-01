import { APIPromise, PagePromise } from "./api-promise.js";
import { parseCRMEvent, selectCRMFeedTypes, type CRMFeedEntities } from "./crm-feed.js";
import { detailsMatch, isAPIError } from "./errors.js";
import { subscribeFeed, type FeedOptions } from "./feed.js";
import type { ErrorGuard, FeedOptions as GeneratedFeedOptions, Method, Operation } from "./generated/operation.js";
import { Page } from "./page.js";
import { serializeRequest } from "./request.js";
import { readBatchRejection, type BatchRejection, type Execution } from "./response.js";
import { checkCallerAbort, invoke, type ProblemTable, type TransportConfig, type TransportOptions } from "./transport.js";

type FeedArgs<A extends readonly unknown[], Schema extends string> = {
  [K in keyof A]: NonNullable<A[K]> extends GeneratedFeedOptions
    ? Omit<NonNullable<A[K]>, keyof GeneratedFeedOptions> & FeedOptions | undefined
    : Schema extends typeof crmEventSchema
      ? A[K] extends readonly string[] ? CRMFeedEntities : A[K]
      : A[K];
};

type BoundMethod<O, PD> = O extends Operation<infer A, infer R, infer C> & { result: { kind: "feed"; schema: infer S extends string } }
  ? ((...args: FeedArgs<A, S>) => R) & ErrorGuard<C, PD>
  : Method<O, PD> & (O extends { batch: { itemErrors: readonly (infer Code extends string)[] } }
    ? { batchRejection(error: unknown): BatchRejection<Code> | undefined }
    : unknown);

export type BoundMethods<T, PD> = {
  readonly [K in keyof T]: T[K] extends Operation ? BoundMethod<T[K], PD> : BoundMethods<T[K], PD>;
};

const crmEventSchema = "#/components/schemas/CRMEvent";
const feedBindings = new Map<string, {
  parse: (data: unknown) => unknown;
  selectTypes?: (selection: unknown) => readonly string[];
}>([
  [crmEventSchema, { parse: parseCRMEvent, selectTypes: selectCRMFeedTypes }],
]);

export interface Binding {
  readonly config: TransportConfig;
  readonly baseUrl: string;
  readonly problems: ProblemTable;
}

function isOperation(node: unknown): node is Operation {
  return typeof node === "object" && node !== null && typeof (node as Partial<Operation>).id === "string";
}

function execute(binding: Binding, op: Operation, args: readonly unknown[]) {
  const result = op.result;
  const offset = op.positional === undefined ? 0 : 1;
  const supplied = args[offset + 1] as TransportOptions | undefined;
  const options = { ...supplied, ...(supplied?.headers === undefined ? {} : { headers: { ...supplied.headers } }) };
  const prepare = async () => {
    checkCallerAbort({ operation: op.id, attempt: 1 }, options.signal);
    if (result.kind === "page" && (!result.pagination.itemsField || !result.pagination.hasNextPageField)) {
      throw new TypeError(`${op.id}: pagination metadata must name the item and continuation fields`);
    }
    const params = args[offset] ?? {};
    if (typeof params !== "object" || Array.isArray(params)) throw new TypeError(`${op.id}: params must be an object`);
    return serializeRequest(op, params, binding.baseUrl, args[0]);
  };

  if (result.kind === "page") {
    const first = prepare().then((request) => {
      const initialAfter = new URL(request.url).searchParams.get(result.pagination.afterParam);
      const seen = new Set(initialAfter === null ? [] : [initialAfter]);
      const next = (url: string, cursors: ReadonlySet<string>): Promise<Execution<Page<unknown>>> =>
        invoke(binding.config, op, binding.problems, { ...request, url }, options, (data, invalid) =>
          new Page(data, result.pagination, url, cursors, next, invalid),
        );
      return next(request.url, seen);
    });
    return new PagePromise(first);
  }
  return new APIPromise(prepare().then((request) =>
    invoke(binding.config, op, binding.problems, request, options, (data) => data),
  ));
}

export function bindOperation<O extends Operation, PD>(op: O, binding: Binding): BoundMethod<O, PD> {
  const method = (...args: readonly unknown[]) => {
    const { result } = op;
    if (result.kind !== "feed") return execute(binding, op, args);
    const feed = feedBindings.get(result.schema);
    if (feed === undefined) throw new TypeError(`${op.id}: missing feed parser for ${result.schema}`);
    return subscribeFeed(binding.config, binding.baseUrl, { ...op, result }, feed.parse, args, feed.selectTypes);
  };
  const { batch } = op;
  return Object.freeze(Object.assign(method, {
    isError: (error: unknown, code?: string) =>
      isAPIError(error) && error.operation === op.id && error.code !== undefined && op.errors.includes(error.code) &&
      (code === undefined || code === error.code) && detailsMatch(binding.problems[error.code], error.details),
    ...(batch === undefined ? {} : { batchRejection: (error: unknown) => readBatchRejection(error, op.id, batch) }),
  })) as unknown as BoundMethod<O, PD>;
}

export function bindTree<T extends object, PD>(tree: T, binding: Binding): BoundMethods<T, PD> {
  const methods = Object.fromEntries(Object.entries(tree).map(([key, node]: [string, unknown]) =>
    [key, isOperation(node) ? bindOperation(node, binding) : bindTree(node as object, binding)],
  ));
  return Object.freeze(methods) as BoundMethods<T, PD>;
}

export function bindService<T extends object, Code extends string, PD>(
  tree: T,
  service: string,
  binding: Binding,
): BoundMethods<T, PD> & ErrorGuard<Code, PD> {
  const isError = (error: unknown, code?: string) =>
    isAPIError(error) && error.operation.startsWith(`${service}.`) && error.code !== undefined &&
    Object.hasOwn(binding.problems, error.code) &&
    (code === undefined || (error.code === code && detailsMatch(binding.problems[code], error.details)));
  return Object.freeze({ ...bindTree<T, PD>(tree, binding), isError }) as BoundMethods<T, PD> & ErrorGuard<Code, PD>;
}
