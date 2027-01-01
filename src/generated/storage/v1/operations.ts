// Generated from the GatherDeal public API contracts. Do not edit.

import type { APIPromise, DelegatedAccessErrorCode, KeyedRequestOptions, Operation, RequestOptions } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

export type FileReadParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.ReadPublicFilesParam;
export type FileReadErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const filesRead = {
  id: "storage.files.read",
  method: "POST",
  path: "/v1/files/public-reads",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "resource", key: "results" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  decode: (data: unknown) => decodeItemResultsFileRead(data) as T.ItemResultsFileRead,
  "~types": undefined as unknown as { readonly args: [params: FileReadParams, options?: RequestOptions]; readonly result: APIPromise<T.ItemResultsFileRead> },
} as const satisfies Operation<[params: FileReadParams, options?: RequestOptions], APIPromise<T.ItemResultsFileRead>, FileReadErrorCode>;

export type FileUploadParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.CreateFileUploadParam;
export type FileUploadResponse = {
  /**
   * FileID names the file in every later operation.
   */
  file_id: string;
  /**
   * Upload is missing once the bytes have arrived.
   */
  upload?: T.FileUploadTarget;
};
export type FileUploadErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "STORAGE_FILE_NOT_FOUND"
  | "STORAGE_SPACE_USAGE_UNVERIFIED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const filesUpload = {
  id: "storage.files.upload",
  method: "POST",
  path: "/v1/files/uploads",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["file_id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "STORAGE_FILE_NOT_FOUND",
    "STORAGE_SPACE_USAGE_UNVERIFIED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: FileUploadParams, options?: KeyedRequestOptions]; readonly result: APIPromise<FileUploadResponse> },
} as const satisfies Operation<[params: FileUploadParams, options?: KeyedRequestOptions], APIPromise<FileUploadResponse>, FileUploadErrorCode>;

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

function decodeItemResultsFileRead(v: unknown): unknown {
  return members({ items: list(decodeItemResultFileRead) })(v);
}

function decodeItemResultFileRead(v: unknown): unknown {
  return members({ data: decodeFileRead })(v);
}

function decodeFileRead(v: unknown): unknown {
  return members({ media: decodeUnionMediaInfo, requested: decodeUnionMediaSelector, resolved: decodeUnionMediaSelector })(v);
}

function decodeUnionMediaInfo(v: unknown): unknown {
  if (!isObject(v)) return v;
  const kind = v["kind"];
  switch (kind) {
    case "audio":
      return same(v);
    case "file":
      return same(v);
    case "image":
      return same(v);
    case "video":
      return same(v);
    default:
      return typeof kind === "string" && kind !== "unknown" ? { kind: "unknown", wire_kind: kind } : v;
  }
}

function decodeUnionMediaSelector(v: unknown): unknown {
  if (!isObject(v)) return v;
  const kind = v["kind"];
  switch (kind) {
    case "audio":
      return same(v);
    case "image":
      return same(v);
    default:
      return typeof kind === "string" && kind !== "unknown" ? { kind: "unknown", wire_kind: kind } : v;
  }
}
