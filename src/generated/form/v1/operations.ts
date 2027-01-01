// Generated from the GatherDeal public API contracts. Do not edit.

import type { APIPromise, DelegatedAccessErrorCode, KeyedRequestOptions, Operation, PagePromise, RequestOptions } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

export type FormRevisionGetParams = {
  /**
   * UUID of the entity.
   */
  id: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type FormRevisionGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "FORM_REVISION_NOT_FOUND"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const definitionRevisionsGet = {
  id: "form.definition_revisions.get",
  method: "GET",
  path: "/v1/definitions/{id}/revisions/{revision_id}",
  positional: "revision_id",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["revision", "status"] },
  result: { kind: "resource", key: "revision" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "FORM_REVISION_NOT_FOUND",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  decode: (data: unknown) => decodeFormRevision(data) as T.FormRevision,
  "~types": undefined as unknown as { readonly args: [revisionId: string, params: FormRevisionGetParams, options?: RequestOptions]; readonly result: APIPromise<T.FormRevision> },
} as const satisfies Operation<[revisionId: string, params: FormRevisionGetParams, options?: RequestOptions], APIPromise<T.FormRevision>, FormRevisionGetErrorCode>;

export type FormDefinitionGetParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type FormDefinitionGetResponse = {
  /**
   * The form.
   */
  definition: T.FormDefinition;
  /**
   * The latest refused visitor upload of the past seven days. Absent when there was none or your permissions do not cover the form's responses.
   */
  last_upload_refusal?: T.UploadRefusalNotice;
};
export type FormDefinitionGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "FORM_DEFINITION_NOT_FOUND"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const definitionsGet = {
  id: "form.definitions.get",
  method: "GET",
  path: "/v1/definitions/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["definition", "status"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "FORM_DEFINITION_NOT_FOUND",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: FormDefinitionGetParams, options?: RequestOptions]; readonly result: APIPromise<FormDefinitionGetResponse> },
} as const satisfies Operation<[id: string, params?: FormDefinitionGetParams, options?: RequestOptions], APIPromise<FormDefinitionGetResponse>, FormDefinitionGetErrorCode>;

export type FormDefinitionListParams = {
  /**
   * Page number (1-based). Selects page mode; mutually exclusive with after
   * and before.
   */
  page?: number;
  /**
   * Items per page. Defaults to 20, max 100 (larger values are clamped and
   * echoed as page_size).
   */
  limit?: number;
  /**
   * Opaque cursor: the page after this position. Pass a previous response's
   * next_cursor.
   */
  after?: string;
  /**
   * Opaque cursor: the page before this position. Pass a previous response's
   * prev_cursor.
   */
  before?: string;
  /**
   * Whether to count matching rows. Default: exact in page mode, none in
   * cursor mode.
   */
  total?: T.TotalMode;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type FormDefinitionListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const definitionsList = {
  id: "form.definitions.list",
  method: "GET",
  path: "/v1/definitions",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["definitions", "status"] },
  result: { kind: "page", key: "definitions", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "definitions",
    itemsField: "data",
    pageField: "page",
    pageSizeField: "page_size",
    hasNextPageField: "has_next_page",
    hasPrevPageField: "has_prev_page",
    nextCursorField: "next_cursor",
    prevCursorField: "prev_cursor",
    totalItemsField: "total_items",
    totalPagesField: "total_pages",
  } },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: FormDefinitionListParams, options?: RequestOptions]; readonly result: PagePromise<T.FormDefinition> },
} as const satisfies Operation<[params?: FormDefinitionListParams, options?: RequestOptions], PagePromise<T.FormDefinition>, FormDefinitionListErrorCode>;

export type PublishedFormUploadContinueParams = T.ContinueUploadParam;
export type PublishedFormUploadContinueResponse = {
  /**
   * Current upload state and next action.
   */
  upload: T.CheckingUpload | T.GoneUpload | T.ReadyUpload | T.RefusedUpload | T.SendUpload | T.UnknownUploadStep;
};
export type PublishedFormUploadContinueErrorCode =
  | "BAD_REQUEST"
  | "CONFLICT"
  | typeof delegatedAccessCodes[1]
  | typeof delegatedAccessCodes[14]
  | "FORBIDDEN"
  | "FORM_FILE_UNAVAILABLE"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const publishedFormUploadsContinue = {
  id: "form.published_form_uploads.continue",
  method: "POST",
  path: "/v1/uploads/continue",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["status", "upload"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "none",
  organizationKeys: false,
  errors: [
    "BAD_REQUEST",
    "CONFLICT",
    delegatedAccessCodes[1],
    delegatedAccessCodes[14],
    "FORBIDDEN",
    "FORM_FILE_UNAVAILABLE",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  decode: (data: unknown) => members({ upload: decodeUnionUploadStep })(data) as PublishedFormUploadContinueResponse,
  "~types": undefined as unknown as { readonly args: [params: PublishedFormUploadContinueParams, options?: RequestOptions]; readonly result: APIPromise<PublishedFormUploadContinueResponse> },
} as const satisfies Operation<[params: PublishedFormUploadContinueParams, options?: RequestOptions], APIPromise<PublishedFormUploadContinueResponse>, PublishedFormUploadContinueErrorCode>;

export type PublishedFormUploadCreateParams = T.CreateUploadParam;
export type PublishedFormUploadCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type PublishedFormUploadCreateErrorCode =
  | "BAD_REQUEST"
  | "CONFLICT"
  | typeof delegatedAccessCodes[1]
  | typeof delegatedAccessCodes[14]
  | "FORBIDDEN"
  | "FORM_DEADLINE_PASSED"
  | "FORM_FILE_NOT_ALLOWED"
  | "FORM_RESPONSE_CAP_REACHED"
  | "FORM_REVISION_CONFLICT"
  | "FORM_UPLOADS_PAUSED"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const publishedFormUploadsCreate = {
  id: "form.published_form_uploads.create",
  method: "POST",
  path: "/v1/uploads",
  parameters: [],
  body: "required",
  success: { status: 201, body: "json", required: ["id", "status"] },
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
    "FORM_DEADLINE_PASSED",
    "FORM_FILE_NOT_ALLOWED",
    "FORM_RESPONSE_CAP_REACHED",
    "FORM_REVISION_CONFLICT",
    "FORM_UPLOADS_PAUSED",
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
  "~types": undefined as unknown as { readonly args: [params: PublishedFormUploadCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<PublishedFormUploadCreateResponse> },
} as const satisfies Operation<[params: PublishedFormUploadCreateParams, options?: KeyedRequestOptions], APIPromise<PublishedFormUploadCreateResponse>, PublishedFormUploadCreateErrorCode>;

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
  | "UNAVAILABLE"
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
    "UNAVAILABLE",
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

export type FormResponseListItemCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.CreateResponseParam;
export type FormResponseListItemCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type FormResponseListItemCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "FORM_ANSWERS_INVALID"
  | "FORM_DEADLINE_PASSED"
  | "FORM_RESPONSE_CAP_REACHED"
  | "FORM_REVISION_CONFLICT"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const responsesCreate = {
  id: "form.responses.create",
  method: "POST",
  path: "/v1/organization-responses",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 201, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "FORM_ANSWERS_INVALID",
    "FORM_DEADLINE_PASSED",
    "FORM_RESPONSE_CAP_REACHED",
    "FORM_REVISION_CONFLICT",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: FormResponseListItemCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<FormResponseListItemCreateResponse> },
} as const satisfies Operation<[params: FormResponseListItemCreateParams, options?: KeyedRequestOptions], APIPromise<FormResponseListItemCreateResponse>, FormResponseListItemCreateErrorCode>;

export type FormResponseListItemGetParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type FormResponseListItemGetResponse = {
  /**
   * Answers in the order of the questions. A question without an answer is left out.
   */
  answers: T.LabeledAnswer[];
  /**
   * True when the form has no published revision now.
   */
  form_withdrawn: boolean;
  /**
   * Who answered which form and when. The answers are in the answers member.
   */
  response: T.FormResponse;
  /**
   * Submitted revision’s IANA zone for datetime answers.
   */
  time_zone?: string;
};
export type FormResponseListItemGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "FORM_RESPONSE_NOT_FOUND"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const responsesGet = {
  id: "form.responses.get",
  method: "GET",
  path: "/v1/responses/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["answers", "form_withdrawn", "response", "status"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "FORM_RESPONSE_NOT_FOUND",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  decode: (data: unknown) => members({ answers: list(decodeLabeledAnswer) })(data) as FormResponseListItemGetResponse,
  "~types": undefined as unknown as { readonly args: [id: string, params?: FormResponseListItemGetParams, options?: RequestOptions]; readonly result: APIPromise<FormResponseListItemGetResponse> },
} as const satisfies Operation<[id: string, params?: FormResponseListItemGetParams, options?: RequestOptions], APIPromise<FormResponseListItemGetResponse>, FormResponseListItemGetErrorCode>;

export type FormResponseListItemListParams = {
  /**
   * Page number (1-based). Selects page mode; mutually exclusive with after
   * and before.
   */
  page?: number;
  /**
   * Items per page. Defaults to 20, max 100 (larger values are clamped and
   * echoed as page_size).
   */
  limit?: number;
  /**
   * Opaque cursor: the page after this position. Pass a previous response's
   * next_cursor.
   */
  after?: string;
  /**
   * Opaque cursor: the page before this position. Pass a previous response's
   * prev_cursor.
   */
  before?: string;
  /**
   * Whether to count matching rows. Default: exact in page mode, none in
   * cursor mode.
   */
  total?: T.TotalMode;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
  /**
   * Only responses whose lead is in this state. Responses to a form that creates no leads are left out.
   */
  lead_delivery?: T.LeadDeliveryStateParam;
  form_id?: string | null;
  "submitted_at[gte]"?: string | null;
  "submitted_at[lt]"?: string | null;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type FormResponseListItemListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const responsesList = {
  id: "form.responses.list",
  method: "GET",
  path: "/v1/responses",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "lead_delivery", name: "lead_delivery", in: "query", required: false, encoding: "scalar" },
    { member: "form_id", name: "form_id", in: "query", required: false, encoding: "scalar" },
    { member: "submitted_at[gte]", name: "submitted_at[gte]", in: "query", required: false, encoding: "scalar" },
    { member: "submitted_at[lt]", name: "submitted_at[lt]", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["responses", "status"] },
  result: { kind: "page", key: "responses", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "responses",
    itemsField: "data",
    pageField: "page",
    pageSizeField: "page_size",
    hasNextPageField: "has_next_page",
    hasPrevPageField: "has_prev_page",
    nextCursorField: "next_cursor",
    prevCursorField: "prev_cursor",
    totalItemsField: "total_items",
    totalPagesField: "total_pages",
  } },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: FormResponseListItemListParams, options?: RequestOptions]; readonly result: PagePromise<T.FormResponseListItem> },
} as const satisfies Operation<[params?: FormResponseListItemListParams, options?: RequestOptions], PagePromise<T.FormResponseListItem>, FormResponseListItemListErrorCode>;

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

function decodeFormRevision(v: unknown): unknown {
  return members({ document: decodePublishedDocument })(v);
}

function decodePublishedDocument(v: unknown): unknown {
  return members({ steps: list(decodePublishedStep) })(v);
}

function decodePublishedStep(v: unknown): unknown {
  return members({ fields: list(decodePublishedField) })(v);
}

function decodePublishedField(v: unknown): unknown {
  return members({ required_when: decodeUnionCondition, rules: list(decodeRuleOutput), spec: decodeUnionSpec, visible_when: decodeUnionCondition })(v);
}

function decodeUnionCondition(v: unknown): unknown {
  if (!isObject(v)) return v;
  const kind = v["kind"];
  switch (kind) {
    case "all":
      return decodeAllOutput(v);
    case "any":
      return decodeAnyOutput(v);
    case "boolean_is":
      return same(v);
    case "choice_contains":
      return same(v);
    case "choice_is":
      return same(v);
    case "compare":
      return decodeCompareOutput(v);
    case "not":
      return decodeNotOutput(v);
    case "present":
      return same(v);
    default:
      return typeof kind === "string" && kind !== "unknown" ? { kind: "unknown", wire_kind: kind } : v;
  }
}

function decodeAllOutput(v: unknown): unknown {
  return members({ conditions: list(decodeUnionCondition) })(v);
}

function decodeAnyOutput(v: unknown): unknown {
  return members({ conditions: list(decodeUnionCondition) })(v);
}

function decodeCompareOutput(v: unknown): unknown {
  return members({ operand: decodeUnionOperand })(v);
}

function decodeUnionOperand(v: unknown): unknown {
  if (!isObject(v)) return v;
  const kind = v["kind"];
  switch (kind) {
    case "field":
      return same(v);
    case "now":
      return same(v);
    case "today":
      return same(v);
    case "value":
      return decodeValueOperandOutput(v);
    default:
      return typeof kind === "string" && kind !== "unknown" ? { kind: "unknown", wire_kind: kind } : v;
  }
}

function decodeValueOperandOutput(v: unknown): unknown {
  return members({ value: decodeUnionValue })(v);
}

function decodeUnionValue(v: unknown): unknown {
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

function decodeNotOutput(v: unknown): unknown {
  return members({ condition: decodeUnionCondition })(v);
}

function decodeRuleOutput(v: unknown): unknown {
  return members({ require: decodeUnionCondition })(v);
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

function decodeUnionUploadStep(v: unknown): unknown {
  if (!isObject(v)) return v;
  const kind = v["kind"];
  switch (kind) {
    case "checking":
      return same(v);
    case "gone":
      return same(v);
    case "ready":
      return same(v);
    case "refused":
      return same(v);
    case "send":
      return same(v);
    default:
      return typeof kind === "string" && kind !== "unknown" ? { kind: "unknown", wire_kind: kind } : v;
  }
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

function decodeLabeledAnswer(v: unknown): unknown {
  return members({ value: decodeUnionValue })(v);
}
