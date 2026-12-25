// Generated from the GatherDeal public API contracts. Do not edit.

import type { APIPromise, KeyedRequestOptions, Operation, RequestOptions } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

export type RenderedFormEvaluateParams = T.EvaluateFormParam;
export type RenderedFormEvaluateErrorCode =
  | "BAD_REQUEST"
  | typeof delegatedAccessCodes[1]
  | typeof delegatedAccessCodes[14]
  | "FORBIDDEN"
  | "FORM_DEADLINE_PASSED"
  | "FORM_REVISION_CONFLICT"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const publishedFormsEvaluate = {
  id: "form.published_forms.evaluate",
  method: "POST",
  path: "/v1/revisions/{id}/evaluate",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["evaluation", "status"] },
  result: { kind: "resource", key: "evaluation" },
  idempotency: "safe",
  authentication: "none",
  organizationKeys: false,
  errors: [
    "BAD_REQUEST",
    delegatedAccessCodes[1],
    delegatedAccessCodes[14],
    "FORBIDDEN",
    "FORM_DEADLINE_PASSED",
    "FORM_REVISION_CONFLICT",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: RenderedFormEvaluateParams, options?: RequestOptions]; readonly result: APIPromise<T.FormAnswerEvaluation> },
} as const satisfies Operation<[id: string, params: RenderedFormEvaluateParams, options?: RequestOptions], APIPromise<T.FormAnswerEvaluation>, RenderedFormEvaluateErrorCode>;

export type RenderedFormGetParams = {
  locale?: T.Language;
};
export type RenderedFormGetErrorCode =
  | "BAD_REQUEST"
  | typeof delegatedAccessCodes[1]
  | typeof delegatedAccessCodes[14]
  | "FORBIDDEN"
  | "FORM_DEADLINE_PASSED"
  | "FORM_RESPONSE_CAP_REACHED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const publishedFormsGet = {
  id: "form.published_forms.get",
  method: "GET",
  path: "/v1/forms/{code}",
  positional: "code",
  parameters: [
    { member: "locale", name: "locale", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["form", "status"] },
  result: { kind: "resource", key: "form" },
  idempotency: "safe",
  authentication: "none",
  organizationKeys: false,
  errors: [
    "BAD_REQUEST",
    delegatedAccessCodes[1],
    delegatedAccessCodes[14],
    "FORBIDDEN",
    "FORM_DEADLINE_PASSED",
    "FORM_RESPONSE_CAP_REACHED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  decode: (data: unknown) => decodeRenderedForm(data) as T.RenderedForm,
  "~types": undefined as unknown as { readonly args: [code: string, params?: RenderedFormGetParams, options?: RequestOptions]; readonly result: APIPromise<T.RenderedForm> },
} as const satisfies Operation<[code: string, params?: RenderedFormGetParams, options?: RequestOptions], APIPromise<T.RenderedForm>, RenderedFormGetErrorCode>;

export type RenderedFormSubmitParams = T.SubmitResponseParam;
export type RenderedFormSubmitResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type RenderedFormSubmitErrorCode =
  | "BAD_REQUEST"
  | "CONFLICT"
  | typeof delegatedAccessCodes[1]
  | typeof delegatedAccessCodes[14]
  | "FORBIDDEN"
  | "FORM_ANSWERS_INVALID"
  | "FORM_DEADLINE_PASSED"
  | "FORM_RESPONSE_CAP_REACHED"
  | "FORM_REVISION_CONFLICT"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const publishedFormsSubmit = {
  id: "form.published_forms.submit",
  method: "POST",
  path: "/v1/responses",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "none",
  organizationKeys: false,
  errors: [
    "BAD_REQUEST",
    "CONFLICT",
    delegatedAccessCodes[1],
    delegatedAccessCodes[14],
    "FORBIDDEN",
    "FORM_ANSWERS_INVALID",
    "FORM_DEADLINE_PASSED",
    "FORM_RESPONSE_CAP_REACHED",
    "FORM_REVISION_CONFLICT",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: RenderedFormSubmitParams, options?: KeyedRequestOptions]; readonly result: APIPromise<RenderedFormSubmitResponse> },
} as const satisfies Operation<[params: RenderedFormSubmitParams, options?: KeyedRequestOptions], APIPromise<RenderedFormSubmitResponse>, RenderedFormSubmitErrorCode>;

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function same(v: unknown): unknown {
  return v;
}

function list(item: (v: unknown) => unknown): (v: unknown) => unknown {
  return (v) => (Array.isArray(v) ? v.map(item) : v);
}

function members(decoders: Record<string, (v: unknown) => unknown>): (v: unknown) => unknown {
  return (v) => {
    if (!isObject(v)) return v;
    const out = { ...v };
    for (const [name, decode] of Object.entries(decoders)) {
      if (Object.hasOwn(out, name)) out[name] = decode(out[name]);
    }
    return out;
  };
}

function decodeRenderedForm(v: unknown): unknown {
  return members({ steps: list(decodeRenderedStep) })(v);
}

function decodeRenderedStep(v: unknown): unknown {
  return members({ fields: list(decodeRenderedField) })(v);
}

function decodeRenderedField(v: unknown): unknown {
  return members({ spec: decodeUnionSpec })(v);
}

function decodeUnionSpec(v: unknown): unknown {
  if (!isObject(v)) return v;
  const kind = v["kind"];
  switch (kind) {
    case "boolean":
      return same(v);
    case "date":
      return same(v);
    case "datetime":
      return same(v);
    case "decimal":
      return same(v);
    case "email":
      return same(v);
    case "file_upload":
      return same(v);
    case "integer":
      return same(v);
    case "multi_choice":
      return same(v);
    case "note":
      return same(v);
    case "phone":
      return same(v);
    case "single_choice":
      return same(v);
    case "text":
      return same(v);
    default:
      return typeof kind === "string" && kind !== "unknown" ? { kind: "unknown", wire_kind: kind } : v;
  }
}
