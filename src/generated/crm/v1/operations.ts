// Generated from the GatherDeal public API contracts. Do not edit.

import type { APIErrorShape, APIPromise, ConditionalRequestOptions, DelegatedAccessErrorCode, EmptyParams, FeedHandlers, FeedOptions, KeyedRequestOptions, Operation, OptionalConditionalRequestOptions, PagePromise, RequestOptions } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

export type ContactDuplicateDismissParams = T.DismissContactDuplicateParam;
export type ContactDuplicateDismissResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactDuplicateDismissErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactDuplicatesDismiss = {
  id: "crm.contact_duplicates.dismiss",
  method: "POST",
  path: "/v1/contact-duplicates/{id}/dismiss",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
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
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: ContactDuplicateDismissParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactDuplicateDismissResponse> },
} as const satisfies Operation<[id: string, params?: ContactDuplicateDismissParams, options?: KeyedRequestOptions], APIPromise<ContactDuplicateDismissResponse>, ContactDuplicateDismissErrorCode>;

export type ContactDuplicateGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactDuplicatesGet = {
  id: "crm.contact_duplicates.get",
  method: "GET",
  path: "/v1/contact-duplicates/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["contact_duplicate", "status"] },
  result: { kind: "resource", key: "contact_duplicate" },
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
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.ContactDuplicate> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.ContactDuplicate>, ContactDuplicateGetErrorCode>;

export type ContactDuplicateListParams = {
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
   * Filter by review state; open when absent.
   */
  status?: T.ContactDuplicateStatusParam;
  /**
   * Filter by why the pair was recorded.
   */
  reason?: T.ContactDuplicateReasonParam;
  /**
   * Only pairs with this contact.
   */
  contact_id?: string;
};
export type ContactDuplicateListErrorCode =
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
export const contactDuplicatesList = {
  id: "crm.contact_duplicates.list",
  method: "GET",
  path: "/v1/contact-duplicates",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "status", name: "status", in: "query", required: false, encoding: "scalar" },
    { member: "reason", name: "reason", in: "query", required: false, encoding: "scalar" },
    { member: "contact_id", name: "contact_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["contact_duplicates", "status"] },
  result: { kind: "page", key: "contact_duplicates", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "contact_duplicates",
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
  "~types": undefined as unknown as { readonly args: [params?: ContactDuplicateListParams, options?: RequestOptions]; readonly result: PagePromise<T.ContactDuplicate> },
} as const satisfies Operation<[params?: ContactDuplicateListParams, options?: RequestOptions], PagePromise<T.ContactDuplicate>, ContactDuplicateListErrorCode>;

export type ContactExternalEventCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.RecordContactExternalEventParam;
export type ContactExternalEventCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactExternalEventCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_EXTERNAL_EVENT_CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactExternalEventsCreate = {
  id: "crm.contact_external_events.create",
  method: "POST",
  path: "/v1/contact-external-events",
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
    "CRM_CONTACT_EXTERNAL_EVENT_CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactExternalEventCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactExternalEventCreateResponse> },
} as const satisfies Operation<[params: ContactExternalEventCreateParams, options?: KeyedRequestOptions], APIPromise<ContactExternalEventCreateResponse>, ContactExternalEventCreateErrorCode>;

export type ContactExternalEventListParams = {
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
   * Live CRM contact whose external events to list.
   */
  contact_id: string;
  /**
   * Include events with occurred_at at or after this RFC 3339 instant.
   */
  "occurred_at[gte]"?: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ContactExternalEventListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_CONTACT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactExternalEventsList = {
  id: "crm.contact_external_events.list",
  method: "GET",
  path: "/v1/contact-external-events",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "contact_id", name: "contact_id", in: "query", required: true, encoding: "scalar" },
    { member: "occurred_at[gte]", name: "occurred_at[gte]", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["external_events", "status"] },
  result: { kind: "page", key: "external_events", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "external_events",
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
    "CRM_CONTACT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactExternalEventListParams, options?: RequestOptions]; readonly result: PagePromise<T.ContactExternalEvent> },
} as const satisfies Operation<[params: ContactExternalEventListParams, options?: RequestOptions], PagePromise<T.ContactExternalEvent>, ContactExternalEventListErrorCode>;

export type ContactLinkConflictListParams = {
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
};
export type ContactLinkConflictListErrorCode =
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
export const contactLinkConflictsList = {
  id: "crm.contact_link_conflicts.list",
  method: "GET",
  path: "/v1/contact-link-conflicts",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["contact_link_conflicts", "status"] },
  result: { kind: "page", key: "contact_link_conflicts", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "contact_link_conflicts",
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
  "~types": undefined as unknown as { readonly args: [params?: ContactLinkConflictListParams, options?: RequestOptions]; readonly result: PagePromise<T.ContactLinkConflict> },
} as const satisfies Operation<[params?: ContactLinkConflictListParams, options?: RequestOptions], PagePromise<T.ContactLinkConflict>, ContactLinkConflictListErrorCode>;

export type ContactLinkConflictResolveParams = T.ResolveContactLinkConflictParam;
export type ContactLinkConflictResolveResponse = {
  /**
   * Link conflict identifier.
   */
  id: string;
  /**
   * Whether this decision ended a granted consent of the number.
   */
  is_consent_ended: boolean;
  /**
   * Whether this decision left the account's phone on a contact of another
   * account that still has the number.
   */
  is_phone_kept: boolean;
  /**
   * Whether this decision moved the account's phone from one contact to
   * another.
   */
  is_phone_moved: boolean;
};
export type ContactLinkConflictResolveErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_ACCOUNT_NAME_MISSING"
  | "CRM_CONTACT_MASTER_OUTLET_MISSING"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_PHONE_OCCUPIED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactLinkConflictsResolve = {
  id: "crm.contact_link_conflicts.resolve",
  method: "POST",
  path: "/v1/contact-link-conflicts/{id}/resolve",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "is_consent_ended", "is_phone_kept", "is_phone_moved", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_ACCOUNT_NAME_MISSING",
    "CRM_CONTACT_MASTER_OUTLET_MISSING",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_PHONE_OCCUPIED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: ContactLinkConflictResolveParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactLinkConflictResolveResponse> },
} as const satisfies Operation<[id: string, params: ContactLinkConflictResolveParams, options?: KeyedRequestOptions], APIPromise<ContactLinkConflictResolveResponse>, ContactLinkConflictResolveErrorCode>;

export type ContactLogBatchCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchCreateContactLogItem[];
};
export type ContactLogBatchCreateResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.KeyedAcknowledgment[];
};
export type ContactLogBatchCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_LOG_NOT_FOUND"
  | "CRM_CONTACT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.contact_logs.batch_create BATCH_REJECTED lists by index. */
export type ContactLogBatchCreateItemErrorCode = "CRM_CONTACT_NOT_FOUND" | "FORBIDDEN" | "VALIDATION_FAILED";
export const contactLogsBatchCreate = {
  id: "crm.contact_logs.batch_create",
  method: "POST",
  path: "/v1/contact-logs/batch-create",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "create", maxItems: 100, itemErrors: ["CRM_CONTACT_NOT_FOUND", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_LOG_NOT_FOUND",
    "CRM_CONTACT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactLogBatchCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactLogBatchCreateResponse> },
} as const satisfies Operation<[params: ContactLogBatchCreateParams, options?: KeyedRequestOptions], APIPromise<ContactLogBatchCreateResponse>, ContactLogBatchCreateErrorCode>;

export type ContactLogCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.CreateContactLogParam;
export type ContactLogCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactLogCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_LOG_NOT_FOUND"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_FILE_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactLogsCreate = {
  id: "crm.contact_logs.create",
  method: "POST",
  path: "/v1/contact-logs",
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
    "CRM_CONTACT_LOG_NOT_FOUND",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_FILE_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactLogCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactLogCreateResponse> },
} as const satisfies Operation<[params: ContactLogCreateParams, options?: KeyedRequestOptions], APIPromise<ContactLogCreateResponse>, ContactLogCreateErrorCode>;

export type ContactLogListParams = {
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
   * Filter is the client-supplied filter group. Query and form parameters
   * use unpadded base64url-encoded JSON; JSON bodies use an object.
   */
  filter?: T.GroupParam | null;
  /**
   * Contact whose notes to list.
   */
  contact_id: string;
  /**
   * Case-insensitive substring of note content.
   */
  q?: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ContactLogListErrorCode =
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
export const contactLogsList = {
  id: "crm.contact_logs.list",
  method: "GET",
  path: "/v1/contact-logs",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
    { member: "contact_id", name: "contact_id", in: "query", required: true, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["contact_logs", "status"] },
  result: { kind: "page", key: "contact_logs", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "contact_logs",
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
  "~types": undefined as unknown as { readonly args: [params: ContactLogListParams, options?: RequestOptions]; readonly result: PagePromise<T.ContactLog> },
} as const satisfies Operation<[params: ContactLogListParams, options?: RequestOptions], PagePromise<T.ContactLog>, ContactLogListErrorCode>;

export type ContactMergeCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.CreateContactMergeRequest;
export type ContactMergeCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactMergeCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFIRMATION_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_IDENTIFIER_NOT_APPLICABLE"
  | "CRM_CONTACT_MERGE_ACCOUNT_CONFLICT"
  | "CRM_CONTACT_MERGE_HOLDS_VALUE"
  | "CRM_CONTACT_MERGE_IDENTIFIER_CONFLICT"
  | "CRM_CONTACT_MERGE_IN_PROGRESS"
  | "CRM_CONTACT_MERGE_KIND_MISMATCH"
  | "CRM_CONTACT_MERGE_OWN_CONTACT"
  | "CRM_CONTACT_MERGE_PREVIEW_STALE"
  | "CRM_CONTACT_MERGE_PREVIEW_UNAVAILABLE"
  | "CRM_CONTACT_MERGE_RECORDS_STAY"
  | "CRM_CONTACT_MERGE_SURVIVOR_NOT_LINKED"
  | "CRM_CONTACT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FINDINGS_BLOCKED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactMergesCreate = {
  id: "crm.contact_merges.create",
  method: "POST",
  path: "/v1/contact-merges",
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
    "CONFIRMATION_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_IDENTIFIER_NOT_APPLICABLE",
    "CRM_CONTACT_MERGE_ACCOUNT_CONFLICT",
    "CRM_CONTACT_MERGE_HOLDS_VALUE",
    "CRM_CONTACT_MERGE_IDENTIFIER_CONFLICT",
    "CRM_CONTACT_MERGE_IN_PROGRESS",
    "CRM_CONTACT_MERGE_KIND_MISMATCH",
    "CRM_CONTACT_MERGE_OWN_CONTACT",
    "CRM_CONTACT_MERGE_PREVIEW_STALE",
    "CRM_CONTACT_MERGE_PREVIEW_UNAVAILABLE",
    "CRM_CONTACT_MERGE_RECORDS_STAY",
    "CRM_CONTACT_MERGE_SURVIVOR_NOT_LINKED",
    "CRM_CONTACT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FINDINGS_BLOCKED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactMergeCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactMergeCreateResponse>; readonly findings: ContactMergeCreateFindingsDetails },
} as const satisfies Operation<[params: ContactMergeCreateParams, options?: KeyedRequestOptions], APIPromise<ContactMergeCreateResponse>, ContactMergeCreateErrorCode>;

/** A finding crm.contact_merges.create reports in CONFIRMATION_REQUIRED and FINDINGS_BLOCKED, discriminated by code. */
export type ContactMergeCreateFinding = T.CreateContactMergeFinding;
/** The details of crm.contact_merges.create's CONFIRMATION_REQUIRED and FINDINGS_BLOCKED. */
export interface ContactMergeCreateFindingsDetails {
  findings: ContactMergeCreateFinding[];
}
const contactMergesCreateFindingCodes: ReadonlySet<unknown> = new Set(["CRM_CONTACT_MERGE_NEW_OUTLETS", "CRM_CONTACT_MERGE_VALUES_DROPPED"]);
/** Narrows error to crm.contact_merges.create's CONFIRMATION_REQUIRED or FINDINGS_BLOCKED whose findings are a non-empty list of declared variants. */
export function isContactMergeCreateFindingsError(error: unknown): error is APIErrorShape<"CONFIRMATION_REQUIRED" | "FINDINGS_BLOCKED", ContactMergeCreateFindingsDetails> {
  if (!(error instanceof Error) || !("code" in error) || !("details" in error)) return false;
  if (error.code !== "CONFIRMATION_REQUIRED" && error.code !== "FINDINGS_BLOCKED") return false;
  const details = error.details;
  if (typeof details !== "object" || details === null || !("findings" in details) || !Array.isArray(details.findings) || details.findings.length === 0) return false;
  return details.findings.every((f: unknown) => typeof f === "object" && f !== null && "code" in f && contactMergesCreateFindingCodes.has(f.code));
}

export type ContactMergeGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactMergesGet = {
  id: "crm.contact_merges.get",
  method: "GET",
  path: "/v1/contact-merges/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["contact_merge", "status"] },
  result: { kind: "resource", key: "contact_merge" },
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
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.ContactMerge> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.ContactMerge>, ContactMergeGetErrorCode>;

export type ContactMergeListParams = {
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
   * Filter by processing state.
   */
  status?: T.ContactMergeStatusParam;
  /**
   * Only merges that kept or merged away this contact.
   */
  contact_id?: string;
  /**
   * Only blocked merges and those whose late check found records.
   */
  is_attention_needed?: boolean;
};
export type ContactMergeListErrorCode =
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
export const contactMergesList = {
  id: "crm.contact_merges.list",
  method: "GET",
  path: "/v1/contact-merges",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "status", name: "status", in: "query", required: false, encoding: "scalar" },
    { member: "contact_id", name: "contact_id", in: "query", required: false, encoding: "scalar" },
    { member: "is_attention_needed", name: "is_attention_needed", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["contact_merges", "status"] },
  result: { kind: "page", key: "contact_merges", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "contact_merges",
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
  "~types": undefined as unknown as { readonly args: [params?: ContactMergeListParams, options?: RequestOptions]; readonly result: PagePromise<T.ContactMerge> },
} as const satisfies Operation<[params?: ContactMergeListParams, options?: RequestOptions], PagePromise<T.ContactMerge>, ContactMergeListErrorCode>;

export type ContactOutletShareGrantAccessParams = {
  /**
   * Authorized receiving outlet.
   */
  outlet_id: string;
} & T.ShareOutletContactParam;
export type ContactOutletShareGrantAccessResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactOutletShareGrantAccessErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_PHONE_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactOutletSharesGrantAccess = {
  id: "crm.contact_outlet_shares.grant_access",
  method: "POST",
  path: "/v1/outlets/{outlet_id}/share-contact",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "path", required: true, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_PHONE_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactOutletShareGrantAccessParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactOutletShareGrantAccessResponse> },
} as const satisfies Operation<[params: ContactOutletShareGrantAccessParams, options?: KeyedRequestOptions], APIPromise<ContactOutletShareGrantAccessResponse>, ContactOutletShareGrantAccessErrorCode>;

export type ContactSnapshotListParams = {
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
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ContactSnapshotListErrorCode =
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
export const contactSnapshotsList = {
  id: "crm.contact_snapshots.list",
  method: "GET",
  path: "/v1/events/contacts",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["contacts", "status"] },
  result: { kind: "page", key: "contacts", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "contacts",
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
  "~types": undefined as unknown as { readonly args: [params?: ContactSnapshotListParams, options?: RequestOptions]; readonly result: PagePromise<T.ContactSnapshot> },
} as const satisfies Operation<[params?: ContactSnapshotListParams, options?: RequestOptions], PagePromise<T.ContactSnapshot>, ContactSnapshotListErrorCode>;

export type ContactTagAssignmentAddParams = {
  /**
   * Contact to receive the tag.
   */
  contact_id: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ContactTagAssignmentAddErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_MERGED"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_TAG_GROUP_ARCHIVED"
  | "CRM_CONTACT_TAG_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactTagAssignmentsAdd = {
  id: "crm.contact_tag_assignments.add",
  method: "PUT",
  path: "/v1/contacts/{contact_id}/tags/{tag_id}",
  positional: "tag_id",
  parameters: [
    { member: "contact_id", name: "contact_id", in: "path", required: true, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_MERGED",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_TAG_GROUP_ARCHIVED",
    "CRM_CONTACT_TAG_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [tagId: string, params: ContactTagAssignmentAddParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[tagId: string, params: ContactTagAssignmentAddParams, options?: RequestOptions], APIPromise<void>, ContactTagAssignmentAddErrorCode>;

export type ContactTagAssignmentBatchAddParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchAddContactTagAssignmentItem[];
};
export type ContactTagAssignmentBatchAddResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.ContactTagAddResult[];
};
export type ContactTagAssignmentBatchAddErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_TAG_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.contact_tag_assignments.batch_add BATCH_REJECTED lists by index. */
export type ContactTagAssignmentBatchAddItemErrorCode = "CRM_CONTACT_NOT_FOUND" | "CRM_CONTACT_TAG_GROUP_ARCHIVED" | "CRM_CONTACT_TAG_NOT_FOUND" | "FORBIDDEN" | "VALIDATION_FAILED";
export const contactTagAssignmentsBatchAdd = {
  id: "crm.contact_tag_assignments.batch_add",
  method: "POST",
  path: "/v1/contact-tag-assignments/batch-add",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "add", maxItems: 100, itemErrors: ["CRM_CONTACT_NOT_FOUND", "CRM_CONTACT_TAG_GROUP_ARCHIVED", "CRM_CONTACT_TAG_NOT_FOUND", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_TAG_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactTagAssignmentBatchAddParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactTagAssignmentBatchAddResponse> },
} as const satisfies Operation<[params: ContactTagAssignmentBatchAddParams, options?: KeyedRequestOptions], APIPromise<ContactTagAssignmentBatchAddResponse>, ContactTagAssignmentBatchAddErrorCode>;

export type ContactTagAssignmentBatchRemoveParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchRemoveContactTagAssignmentItem[];
};
export type ContactTagAssignmentBatchRemoveResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.ContactTagRemoveResult[];
};
export type ContactTagAssignmentBatchRemoveErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_TAG_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.contact_tag_assignments.batch_remove BATCH_REJECTED lists by index. */
export type ContactTagAssignmentBatchRemoveItemErrorCode = "CRM_CONTACT_NOT_FOUND" | "CRM_CONTACT_TAG_NOT_FOUND" | "FORBIDDEN" | "VALIDATION_FAILED";
export const contactTagAssignmentsBatchRemove = {
  id: "crm.contact_tag_assignments.batch_remove",
  method: "POST",
  path: "/v1/contact-tag-assignments/batch-remove",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "remove", maxItems: 100, itemErrors: ["CRM_CONTACT_NOT_FOUND", "CRM_CONTACT_TAG_NOT_FOUND", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_TAG_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactTagAssignmentBatchRemoveParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactTagAssignmentBatchRemoveResponse> },
} as const satisfies Operation<[params: ContactTagAssignmentBatchRemoveParams, options?: KeyedRequestOptions], APIPromise<ContactTagAssignmentBatchRemoveResponse>, ContactTagAssignmentBatchRemoveErrorCode>;

export type ContactTagAssignmentRemoveParams = {
  /**
   * Contact whose membership to remove.
   */
  contact_id: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ContactTagAssignmentRemoveErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_MERGED"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_TAG_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactTagAssignmentsRemove = {
  id: "crm.contact_tag_assignments.remove",
  method: "DELETE",
  path: "/v1/contacts/{contact_id}/tags/{tag_id}",
  positional: "tag_id",
  parameters: [
    { member: "contact_id", name: "contact_id", in: "path", required: true, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_MERGED",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_TAG_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [tagId: string, params: ContactTagAssignmentRemoveParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[tagId: string, params: ContactTagAssignmentRemoveParams, options?: RequestOptions], APIPromise<void>, ContactTagAssignmentRemoveErrorCode>;

export type ContactTagGroupCreateParams = T.CreateContactTagGroupParam;
export type ContactTagGroupCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactTagGroupCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_TAG_GROUP_ALREADY_EXISTS"
  | "CRM_CONTACT_TAG_GROUP_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactTagGroupsCreate = {
  id: "crm.contact_tag_groups.create",
  method: "POST",
  path: "/v1/contact-tag-groups",
  parameters: [],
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
    "CRM_CONTACT_TAG_GROUP_ALREADY_EXISTS",
    "CRM_CONTACT_TAG_GROUP_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactTagGroupCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactTagGroupCreateResponse> },
} as const satisfies Operation<[params: ContactTagGroupCreateParams, options?: KeyedRequestOptions], APIPromise<ContactTagGroupCreateResponse>, ContactTagGroupCreateErrorCode>;

export type ContactTagGroupDeleteErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_TAG_GROUP_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactTagGroupsDelete = {
  id: "crm.contact_tag_groups.delete",
  method: "DELETE",
  path: "/v1/contact-tag-groups/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_TAG_GROUP_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<void>, ContactTagGroupDeleteErrorCode>;

export type ContactTagGroupGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_CONTACT_TAG_GROUP_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactTagGroupsGet = {
  id: "crm.contact_tag_groups.get",
  method: "GET",
  path: "/v1/contact-tag-groups/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["group", "status"] },
  result: { kind: "resource", key: "group" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CRM_CONTACT_TAG_GROUP_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.ContactTagGroup> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.ContactTagGroup>, ContactTagGroupGetErrorCode>;

export type ContactTagGroupListParams = {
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
};
export type ContactTagGroupListErrorCode =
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
export const contactTagGroupsList = {
  id: "crm.contact_tag_groups.list",
  method: "GET",
  path: "/v1/contact-tag-groups",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["groups", "status"] },
  result: { kind: "page", key: "groups", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "groups",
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
  "~types": undefined as unknown as { readonly args: [params?: ContactTagGroupListParams, options?: RequestOptions]; readonly result: PagePromise<T.ContactTagGroup> },
} as const satisfies Operation<[params?: ContactTagGroupListParams, options?: RequestOptions], PagePromise<T.ContactTagGroup>, ContactTagGroupListErrorCode>;

export type ContactTagGroupUpdateParams = T.UpdateContactTagGroupParam;
export type ContactTagGroupUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_TAG_GROUP_ALREADY_EXISTS"
  | "CRM_CONTACT_TAG_GROUP_CONFLICT"
  | "CRM_CONTACT_TAG_GROUP_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactTagGroupsUpdate = {
  id: "crm.contact_tag_groups.update",
  method: "PATCH",
  path: "/v1/contact-tag-groups/{id}",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_TAG_GROUP_ALREADY_EXISTS",
    "CRM_CONTACT_TAG_GROUP_CONFLICT",
    "CRM_CONTACT_TAG_GROUP_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: ContactTagGroupUpdateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: ContactTagGroupUpdateParams, options?: KeyedRequestOptions], APIPromise<void>, ContactTagGroupUpdateErrorCode>;

export type ContactTagBatchCreateParams = {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchCreateContactTagItem[];
};
export type ContactTagBatchCreateResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.KeyedAcknowledgment[];
};
export type ContactTagBatchCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_TAG_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.contact_tags.batch_create BATCH_REJECTED lists by index. */
export type ContactTagBatchCreateItemErrorCode = "CRM_CONTACT_TAG_ALREADY_EXISTS" | "CRM_CONTACT_TAG_GROUP_ARCHIVED" | "CRM_CONTACT_TAG_GROUP_NOT_FOUND" | "FORBIDDEN" | "VALIDATION_FAILED";
export const contactTagsBatchCreate = {
  id: "crm.contact_tags.batch_create",
  method: "POST",
  path: "/v1/contact-tags/batch-create",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "create", maxItems: 100, itemErrors: ["CRM_CONTACT_TAG_ALREADY_EXISTS", "CRM_CONTACT_TAG_GROUP_ARCHIVED", "CRM_CONTACT_TAG_GROUP_NOT_FOUND", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_TAG_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactTagBatchCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactTagBatchCreateResponse> },
} as const satisfies Operation<[params: ContactTagBatchCreateParams, options?: KeyedRequestOptions], APIPromise<ContactTagBatchCreateResponse>, ContactTagBatchCreateErrorCode>;

export type ContactTagCreateParams = T.CreateContactTagParam;
export type ContactTagCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactTagCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_TAG_ALREADY_EXISTS"
  | "CRM_CONTACT_TAG_GROUP_ARCHIVED"
  | "CRM_CONTACT_TAG_GROUP_NOT_FOUND"
  | "CRM_CONTACT_TAG_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactTagsCreate = {
  id: "crm.contact_tags.create",
  method: "POST",
  path: "/v1/contact-tags",
  parameters: [],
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
    "CRM_CONTACT_TAG_ALREADY_EXISTS",
    "CRM_CONTACT_TAG_GROUP_ARCHIVED",
    "CRM_CONTACT_TAG_GROUP_NOT_FOUND",
    "CRM_CONTACT_TAG_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactTagCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactTagCreateResponse> },
} as const satisfies Operation<[params: ContactTagCreateParams, options?: KeyedRequestOptions], APIPromise<ContactTagCreateResponse>, ContactTagCreateErrorCode>;

export type ContactTagListParams = {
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
   * Free-text search query matched against searchable fields.
   */
  q?: string;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
  /**
   * Filter is the client-supplied filter group. Query and form parameters
   * use unpadded base64url-encoded JSON; JSON bodies use an object.
   */
  filter?: T.GroupParam | null;
};
export type ContactTagListErrorCode =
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
export const contactTagsList = {
  id: "crm.contact_tags.list",
  method: "GET",
  path: "/v1/contact-tags",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "tags"] },
  result: { kind: "page", key: "tags", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "tags",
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
  "~types": undefined as unknown as { readonly args: [params?: ContactTagListParams, options?: RequestOptions]; readonly result: PagePromise<T.ContactTag> },
} as const satisfies Operation<[params?: ContactTagListParams, options?: RequestOptions], PagePromise<T.ContactTag>, ContactTagListErrorCode>;

export type ContactBatchCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchCreateContactItem[];
};
export type ContactBatchCreateResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.KeyedAcknowledgment[];
};
export type ContactBatchCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_MASTER_OUTLET_MISSING"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_OUTLET_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.contacts.batch_create BATCH_REJECTED lists by index. */
export type ContactBatchCreateItemErrorCode = "CRM_CONTACT_CHILD_KIND_MISMATCH" | "CRM_CONTACT_FIELD_ARCHIVED" | "CRM_CONTACT_FIELD_VALUE_OCCUPIED" | "CRM_CONTACT_NOT_FOUND" | "CRM_CONTACT_PHONE_OCCUPIED" | "CRM_CONTACT_REFERRER_NOT_ALLOWED" | "CRM_CONTACT_TAG_GROUP_ARCHIVED" | "CRM_CONTACT_TAG_NOT_FOUND" | "FORBIDDEN" | "VALIDATION_FAILED";
export const contactsBatchCreate = {
  id: "crm.contacts.batch_create",
  method: "POST",
  path: "/v1/contacts/batch-create",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "create", maxItems: 100, itemErrors: ["CRM_CONTACT_CHILD_KIND_MISMATCH", "CRM_CONTACT_FIELD_ARCHIVED", "CRM_CONTACT_FIELD_VALUE_OCCUPIED", "CRM_CONTACT_NOT_FOUND", "CRM_CONTACT_PHONE_OCCUPIED", "CRM_CONTACT_REFERRER_NOT_ALLOWED", "CRM_CONTACT_TAG_GROUP_ARCHIVED", "CRM_CONTACT_TAG_NOT_FOUND", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_MASTER_OUTLET_MISSING",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_OUTLET_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactBatchCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactBatchCreateResponse> },
} as const satisfies Operation<[params: ContactBatchCreateParams, options?: KeyedRequestOptions], APIPromise<ContactBatchCreateResponse>, ContactBatchCreateErrorCode>;

export type ContactCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.CreateContactParam;
export type ContactCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_CHILD_KIND_MISMATCH"
  | "CRM_CONTACT_EMAIL_OCCUPIED"
  | "CRM_CONTACT_FIELD_ARCHIVED"
  | "CRM_CONTACT_FIELD_VALUE_OCCUPIED"
  | "CRM_CONTACT_IDENTIFIER_NOT_APPLICABLE"
  | "CRM_CONTACT_MASTER_OUTLET_MISSING"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_OUTLET_REQUIRED"
  | "CRM_CONTACT_PHONE_OCCUPIED"
  | "CRM_CONTACT_REFERRER_NOT_ALLOWED"
  | "CRM_CONTACT_TAG_GROUP_ARCHIVED"
  | "CRM_CONTACT_TAG_NOT_FOUND"
  | "CRM_FILE_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactsCreate = {
  id: "crm.contacts.create",
  method: "POST",
  path: "/v1/contacts",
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
    "CRM_CONTACT_CHILD_KIND_MISMATCH",
    "CRM_CONTACT_EMAIL_OCCUPIED",
    "CRM_CONTACT_FIELD_ARCHIVED",
    "CRM_CONTACT_FIELD_VALUE_OCCUPIED",
    "CRM_CONTACT_IDENTIFIER_NOT_APPLICABLE",
    "CRM_CONTACT_MASTER_OUTLET_MISSING",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_OUTLET_REQUIRED",
    "CRM_CONTACT_PHONE_OCCUPIED",
    "CRM_CONTACT_REFERRER_NOT_ALLOWED",
    "CRM_CONTACT_TAG_GROUP_ARCHIVED",
    "CRM_CONTACT_TAG_NOT_FOUND",
    "CRM_FILE_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactCreateResponse> },
} as const satisfies Operation<[params: ContactCreateParams, options?: KeyedRequestOptions], APIPromise<ContactCreateResponse>, ContactCreateErrorCode>;

export type ContactFindOrCreateParams = {
  /**
   * Home outlet for a new contact.
   */
  outlet_id: string;
} & T.ResolveOutletContactParam;
export type ContactFindOrCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactFindOrCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_FIELD_ARCHIVED"
  | "CRM_CONTACT_FIELD_VALUE_OCCUPIED"
  | "CRM_CONTACT_MASTER_OUTLET_MISSING"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_OUTLET_REQUIRED"
  | "CRM_CONTACT_PHONE_OCCUPIED"
  | "CRM_CONTACT_PHONE_OCCUPIED_SHARE_AVAILABLE"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactsFindOrCreate = {
  id: "crm.contacts.find_or_create",
  method: "POST",
  path: "/v1/outlets/{outlet_id}/resolve-contact",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "path", required: true, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_FIELD_ARCHIVED",
    "CRM_CONTACT_FIELD_VALUE_OCCUPIED",
    "CRM_CONTACT_MASTER_OUTLET_MISSING",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_OUTLET_REQUIRED",
    "CRM_CONTACT_PHONE_OCCUPIED",
    "CRM_CONTACT_PHONE_OCCUPIED_SHARE_AVAILABLE",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: ContactFindOrCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactFindOrCreateResponse> },
} as const satisfies Operation<[params: ContactFindOrCreateParams, options?: KeyedRequestOptions], APIPromise<ContactFindOrCreateResponse>, ContactFindOrCreateErrorCode>;

export type ContactGetParams = {
  /**
   * Include the contact's phones, the primary first.
   */
  with_phones?: boolean;
  /**
   * Include the contact's emails, the primary first.
   */
  with_emails?: boolean;
  /**
   * Include the contact's tags and assignment details.
   */
  with_tags?: boolean;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ContactGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_CONTACT_EXPANSION_LIMIT"
  | "CRM_CONTACT_MERGED"
  | "CRM_CONTACT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactsGet = {
  id: "crm.contacts.get",
  method: "GET",
  path: "/v1/contacts/{id}",
  positional: "id",
  parameters: [
    { member: "with_phones", name: "with_phones", in: "query", required: false, encoding: "scalar" },
    { member: "with_emails", name: "with_emails", in: "query", required: false, encoding: "scalar" },
    { member: "with_tags", name: "with_tags", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["contact", "status"] },
  result: { kind: "resource", key: "contact" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CRM_CONTACT_EXPANSION_LIMIT",
    "CRM_CONTACT_MERGED",
    "CRM_CONTACT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: ContactGetParams, options?: RequestOptions]; readonly result: APIPromise<T.Contact> },
} as const satisfies Operation<[id: string, params?: ContactGetParams, options?: RequestOptions], APIPromise<T.Contact>, ContactGetErrorCode>;

export type ContactListParams = {
  /**
   * Include only these contact identifiers.
   */
  id?: string[] | null;
  /**
   * Exclude these contact identifiers.
   */
  exclude_id?: string[] | null;
  /**
   * Filter by contact kind.
   */
  kind?: T.ContactKindParam;
  /**
   * Filter by whether the contact is linked to a verified account.
   */
  is_verified?: boolean | null;
  /**
   * Match contacts whose name contains this text.
   */
  name?: string | null;
  /**
   * Match primary phone numbers containing this text.
   */
  phone?: string | null;
  /**
   * Match the normalized primary phone exactly.
   */
  phone_exact?: string | null;
  /**
   * Filter by whether a contact has any phone records.
   */
  has_phone?: boolean | null;
  /**
   * Match primary email addresses containing this text.
   */
  email?: string | null;
  /**
   * Match contacts assigned one or more of these tag identifiers.
   */
  tag_id?: string[] | null;
  /**
   * Combine tag identifiers with OR or AND.
   */
  tag_id_conjunction?: T.ConjunctionParam | null;
  /**
   * Match contacts that now hold any of these numbers, primary or not.
   */
  held_phone?: Array<string | null> | null;
  /**
   * Free-text search query matched against searchable fields.
   */
  q?: string;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
  /**
   * Filter is the client-supplied filter group. Query and form parameters
   * use unpadded base64url-encoded JSON; JSON bodies use an object.
   */
  filter?: T.GroupParam | null;
  /**
   * Include contacts created at or after this instant.
   */
  start_at?: string;
  /**
   * Include contacts created at or before this instant.
   */
  end_at?: string;
  /**
   * Include only members of this segment. Needs crm.segment.read.
   */
  segment_id?: string;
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
   * Include each contact's primary phone.
   */
  with_phones?: boolean;
  /**
   * Include each contact's primary email.
   */
  with_emails?: boolean;
  /**
   * Include each contact's tags and assignment details.
   */
  with_tags?: boolean;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ContactListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_CONTACT_EXPANSION_LIMIT"
  | "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactsList = {
  id: "crm.contacts.list",
  method: "GET",
  path: "/v1/contacts",
  parameters: [
    { member: "id", name: "id", in: "query", required: false, encoding: "repeated" },
    { member: "exclude_id", name: "exclude_id", in: "query", required: false, encoding: "repeated" },
    { member: "kind", name: "kind", in: "query", required: false, encoding: "scalar" },
    { member: "is_verified", name: "is_verified", in: "query", required: false, encoding: "scalar" },
    { member: "name", name: "name", in: "query", required: false, encoding: "scalar" },
    { member: "phone", name: "phone", in: "query", required: false, encoding: "scalar" },
    { member: "phone_exact", name: "phone_exact", in: "query", required: false, encoding: "scalar" },
    { member: "has_phone", name: "has_phone", in: "query", required: false, encoding: "scalar" },
    { member: "email", name: "email", in: "query", required: false, encoding: "scalar" },
    { member: "tag_id", name: "tag_id", in: "query", required: false, encoding: "repeated" },
    { member: "tag_id_conjunction", name: "tag_id_conjunction", in: "query", required: false, encoding: "scalar" },
    { member: "held_phone", name: "held_phone", in: "query", required: false, encoding: "repeated" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
    { member: "start_at", name: "start_at", in: "query", required: false, encoding: "scalar" },
    { member: "end_at", name: "end_at", in: "query", required: false, encoding: "scalar" },
    { member: "segment_id", name: "segment_id", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "with_phones", name: "with_phones", in: "query", required: false, encoding: "scalar" },
    { member: "with_emails", name: "with_emails", in: "query", required: false, encoding: "scalar" },
    { member: "with_tags", name: "with_tags", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["contacts", "status"] },
  result: { kind: "page", key: "contacts", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "contacts",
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
    "CRM_CONTACT_EXPANSION_LIMIT",
    "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: ContactListParams, options?: RequestOptions]; readonly result: PagePromise<T.Contact> },
} as const satisfies Operation<[params?: ContactListParams, options?: RequestOptions], PagePromise<T.Contact>, ContactListErrorCode>;

export type ContactUnlinkAccountParams = T.UnlinkContactAccountParam;
export type ContactUnlinkAccountResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type ContactUnlinkAccountErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactsUnlinkAccount = {
  id: "crm.contacts.unlink_account",
  method: "POST",
  path: "/v1/contacts/{id}/unlink-account",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: ContactUnlinkAccountParams, options?: KeyedRequestOptions]; readonly result: APIPromise<ContactUnlinkAccountResponse> },
} as const satisfies Operation<[id: string, params: ContactUnlinkAccountParams, options?: KeyedRequestOptions], APIPromise<ContactUnlinkAccountResponse>, ContactUnlinkAccountErrorCode>;

export type ContactUpdateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.PartialUpdateContactByIDParam;
export type ContactUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_CHILD_KIND_MISMATCH"
  | "CRM_CONTACT_EMAIL_OCCUPIED"
  | "CRM_CONTACT_FIELD_ARCHIVED"
  | "CRM_CONTACT_FIELD_VALUE_OCCUPIED"
  | "CRM_CONTACT_IDENTIFIER_NOT_APPLICABLE"
  | "CRM_CONTACT_MERGED"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_CONTACT_PHONE_OCCUPIED"
  | "CRM_CONTACT_REFERRAL_CIRCULAR"
  | "CRM_CONTACT_REFERRER_NOT_ALLOWED"
  | "CRM_CONTACT_VERIFIED_IMMUTABLE"
  | "CRM_FILE_NOT_FOUND"
  | "CRM_RELATED_CONTACT_NOT_ALLOWED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "PRECONDITION_FAILED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const contactsUpdate = {
  id: "crm.contacts.update",
  method: "PATCH",
  path: "/v1/contacts/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "keyed",
  optionalConditional: { read: "crm.contacts.get" },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_CHILD_KIND_MISMATCH",
    "CRM_CONTACT_EMAIL_OCCUPIED",
    "CRM_CONTACT_FIELD_ARCHIVED",
    "CRM_CONTACT_FIELD_VALUE_OCCUPIED",
    "CRM_CONTACT_IDENTIFIER_NOT_APPLICABLE",
    "CRM_CONTACT_MERGED",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_CONTACT_PHONE_OCCUPIED",
    "CRM_CONTACT_REFERRAL_CIRCULAR",
    "CRM_CONTACT_REFERRER_NOT_ALLOWED",
    "CRM_CONTACT_VERIFIED_IMMUTABLE",
    "CRM_FILE_NOT_FOUND",
    "CRM_RELATED_CONTACT_NOT_ALLOWED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "PRECONDITION_FAILED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: ContactUpdateParams, options?: OptionalConditionalRequestOptions & KeyedRequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: ContactUpdateParams, options?: OptionalConditionalRequestOptions & KeyedRequestOptions], APIPromise<void>, ContactUpdateErrorCode>;

export type DealContactListParams = {
  /**
   * Deal identifier.
   */
  id: string;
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
export type DealContactListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_SALES_PIPELINE_DEAL_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const dealContactsList = {
  id: "crm.deal_contacts.list",
  method: "GET",
  path: "/v1/deals/{id}/contacts",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["contacts", "status"] },
  result: { kind: "page", key: "contacts", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "contacts",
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
    "CRM_SALES_PIPELINE_DEAL_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: DealContactListParams, options?: RequestOptions]; readonly result: PagePromise<T.DealContact> },
} as const satisfies Operation<[params: DealContactListParams, options?: RequestOptions], PagePromise<T.DealContact>, DealContactListErrorCode>;

export type DealSnapshotListParams = {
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
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type DealSnapshotListErrorCode =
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
export const dealSnapshotsList = {
  id: "crm.deal_snapshots.list",
  method: "GET",
  path: "/v1/events/deals",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["deals", "status"] },
  result: { kind: "page", key: "deals", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "deals",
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
  "~types": undefined as unknown as { readonly args: [params?: DealSnapshotListParams, options?: RequestOptions]; readonly result: PagePromise<T.DealSnapshot> },
} as const satisfies Operation<[params?: DealSnapshotListParams, options?: RequestOptions], PagePromise<T.DealSnapshot>, DealSnapshotListErrorCode>;

export type DealCreateParams = T.CreateSalesPipelineDealParam;
export type DealCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type DealCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_DEAL_CONTACT_NOT_FOUND"
  | "CRM_DEAL_CURRENCY_INVALID"
  | "CRM_DEAL_OUTLET_REQUIRED"
  | "CRM_FILE_NOT_FOUND"
  | "CRM_SALES_PIPELINE_DEAL_CONTACT_ALREADY_EXISTS"
  | "CRM_SALES_PIPELINE_DEAL_NOT_FOUND"
  | "CRM_SALES_PIPELINE_NOT_FOUND"
  | "CRM_SALES_PIPELINE_STAGE_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const dealsCreate = {
  id: "crm.deals.create",
  method: "POST",
  path: "/v1/deals",
  parameters: [],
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
    "CRM_DEAL_CONTACT_NOT_FOUND",
    "CRM_DEAL_CURRENCY_INVALID",
    "CRM_DEAL_OUTLET_REQUIRED",
    "CRM_FILE_NOT_FOUND",
    "CRM_SALES_PIPELINE_DEAL_CONTACT_ALREADY_EXISTS",
    "CRM_SALES_PIPELINE_DEAL_NOT_FOUND",
    "CRM_SALES_PIPELINE_NOT_FOUND",
    "CRM_SALES_PIPELINE_STAGE_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: DealCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<DealCreateResponse> },
} as const satisfies Operation<[params: DealCreateParams, options?: KeyedRequestOptions], APIPromise<DealCreateResponse>, DealCreateErrorCode>;

export type DealGetParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type DealGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_SALES_PIPELINE_DEAL_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const dealsGet = {
  id: "crm.deals.get",
  method: "GET",
  path: "/v1/deals/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["deal", "status"] },
  result: { kind: "resource", key: "deal" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CRM_SALES_PIPELINE_DEAL_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: DealGetParams, options?: RequestOptions]; readonly result: APIPromise<T.Deal> },
} as const satisfies Operation<[id: string, params?: DealGetParams, options?: RequestOptions], APIPromise<T.Deal>, DealGetErrorCode>;

export type DealListParams = {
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
   * Filter is the client-supplied filter group. Query and form parameters
   * use unpadded base64url-encoded JSON; JSON bodies use an object.
   */
  filter?: T.GroupParam | null;
  /**
   * List deals in this pipeline. Supply at most once.
   */
  pipeline_id?: string | null;
  /**
   * List deals in this stage. Supply at most once.
   */
  stage_id?: string | null;
  /**
   * Case-insensitive substring of the deal, visible pipeline or visible stage name, or a contact search of the linked contacts.
   */
  q?: string;
  /**
   * Keep the deals with an open follow-up the caller may read, or with none.
   */
  has_next_task?: boolean | null;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type DealListErrorCode =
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
export const dealsList = {
  id: "crm.deals.list",
  method: "GET",
  path: "/v1/deals",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
    { member: "pipeline_id", name: "pipeline_id", in: "query", required: false, encoding: "scalar" },
    { member: "stage_id", name: "stage_id", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "has_next_task", name: "has_next_task", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["deals", "status"] },
  result: { kind: "page", key: "deals", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "deals",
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
  "~types": undefined as unknown as { readonly args: [params?: DealListParams, options?: RequestOptions]; readonly result: PagePromise<T.DealSummary> },
} as const satisfies Operation<[params?: DealListParams, options?: RequestOptions], PagePromise<T.DealSummary>, DealListErrorCode>;

export type DealUpdateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.UpdateDealParam;
export type DealUpdateResponse = {
  /**
   * The deal's revision after the request, for the next If-Match.
   */
  revision: string;
};
export type DealUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_DEAL_CONTACT_NOT_FOUND"
  | "CRM_DEAL_CURRENCY_IMMUTABLE"
  | "CRM_FILE_NOT_FOUND"
  | "CRM_SALES_PIPELINE_DEAL_NOT_FOUND"
  | "CRM_SALES_PIPELINE_NOT_FOUND"
  | "CRM_SALES_PIPELINE_STAGE_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "PRECONDITION_FAILED"
  | "PRECONDITION_REQUIRED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const dealsUpdate = {
  id: "crm.deals.update",
  method: "PATCH",
  path: "/v1/deals/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["revision", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  conditional: { read: "crm.deals.get" },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_DEAL_CONTACT_NOT_FOUND",
    "CRM_DEAL_CURRENCY_IMMUTABLE",
    "CRM_FILE_NOT_FOUND",
    "CRM_SALES_PIPELINE_DEAL_NOT_FOUND",
    "CRM_SALES_PIPELINE_NOT_FOUND",
    "CRM_SALES_PIPELINE_STAGE_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "PRECONDITION_FAILED",
    "PRECONDITION_REQUIRED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: DealUpdateParams | undefined, options: ConditionalRequestOptions & KeyedRequestOptions]; readonly result: APIPromise<DealUpdateResponse> },
} as const satisfies Operation<[id: string, params: DealUpdateParams | undefined, options: ConditionalRequestOptions & KeyedRequestOptions], APIPromise<DealUpdateResponse>, DealUpdateErrorCode>;

export type EventSubscribeErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FEED_RESYNC_REQUIRED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const eventsSubscribe = {
  id: "crm.events.subscribe",
  method: "GET",
  path: "/v1/events",
  parameters: [
    { member: "types", name: "types", in: "query", required: true, encoding: "repeated" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "sse", required: [] },
  result: { kind: "feed", types: ["crm.contact.created", "crm.contact.deleted", "crm.contact.merged", "crm.contact.updated", "crm.deal.created", "crm.deal.deleted", "crm.deal.updated", "crm.segment_membership.created", "crm.segment_membership.deleted", "crm.segment_membership.updated", "crm.task.changed"], cursorHeader: "Last-Event-ID", schema: "#/components/schemas/CRMEvent" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FEED_RESYNC_REQUIRED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [types: readonly T.CRMEvent["type"][], handlers: FeedHandlers<T.CRMEvent>, options?: FeedOptions & { outlet_id?: string }]; readonly result: AbortController },
} as const satisfies Operation<[types: readonly T.CRMEvent["type"][], handlers: FeedHandlers<T.CRMEvent>, options?: FeedOptions & { outlet_id?: string }], AbortController, EventSubscribeErrorCode>;

export type FieldDefinitionArchiveErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_FIELD_DEFINITION_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const fieldDefinitionsArchive = {
  id: "crm.field_definitions.archive",
  method: "POST",
  path: "/v1/field-definitions/{id}/archive",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_FIELD_DEFINITION_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: KeyedRequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: KeyedRequestOptions], APIPromise<void>, FieldDefinitionArchiveErrorCode>;

export type FieldDefinitionCreateParams = T.CreateFieldDefinitionParam;
export type FieldDefinitionCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type FieldDefinitionCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_FIELD_DEFINITION_LIMIT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const fieldDefinitionsCreate = {
  id: "crm.field_definitions.create",
  method: "POST",
  path: "/v1/field-definitions",
  parameters: [],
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
    "CRM_FIELD_DEFINITION_LIMIT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: FieldDefinitionCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<FieldDefinitionCreateResponse> },
} as const satisfies Operation<[params: FieldDefinitionCreateParams, options?: KeyedRequestOptions], APIPromise<FieldDefinitionCreateResponse>, FieldDefinitionCreateErrorCode>;

export type FieldDefinitionUnarchiveErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_FIELD_DEFINITION_LIMIT"
  | "CRM_FIELD_DEFINITION_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const fieldDefinitionsUnarchive = {
  id: "crm.field_definitions.unarchive",
  method: "POST",
  path: "/v1/field-definitions/{id}/unarchive",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_FIELD_DEFINITION_LIMIT",
    "CRM_FIELD_DEFINITION_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: KeyedRequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: KeyedRequestOptions], APIPromise<void>, FieldDefinitionUnarchiveErrorCode>;

export type FieldDefinitionUpdateParams = T.UpdateFieldDefinitionParam;
export type FieldDefinitionUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_FIELD_DEFINITION_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const fieldDefinitionsUpdate = {
  id: "crm.field_definitions.update",
  method: "PATCH",
  path: "/v1/field-definitions/{id}",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_FIELD_DEFINITION_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: FieldDefinitionUpdateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: FieldDefinitionUpdateParams, options?: KeyedRequestOptions], APIPromise<void>, FieldDefinitionUpdateErrorCode>;

export type FieldSchemaGetParams = {
  /**
   * Also return archived definitions. Requires crm.field_schema.read.
   */
  with_archived?: boolean;
};
export type FieldSchemaGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const fieldSchemasGet = {
  id: "crm.field_schemas.get",
  method: "GET",
  path: "/v1/field-schemas/{object_type}",
  positional: "object_type",
  parameters: [
    { member: "with_archived", name: "with_archived", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["schema", "status"] },
  result: { kind: "resource", key: "schema" },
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
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [objectType: T.FieldObjectTypeParam, params?: FieldSchemaGetParams, options?: RequestOptions]; readonly result: APIPromise<T.FieldSchema> },
} as const satisfies Operation<[objectType: T.FieldObjectTypeParam, params?: FieldSchemaGetParams, options?: RequestOptions], APIPromise<T.FieldSchema>, FieldSchemaGetErrorCode>;

export type LeadDetailBatchUpdateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchUpdateLeadItem[];
};
export type LeadDetailBatchUpdateResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.KeyedAcknowledgment[];
};
export type LeadDetailBatchUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.leads.batch_update BATCH_REJECTED lists by index. */
export type LeadDetailBatchUpdateItemErrorCode = "CRM_LEAD_HAS_DEAL" | "CRM_LEAD_NOT_FOUND" | "CRM_LEAD_TRANSITION_INVALID" | "CRM_LEAD_UNRESOLVED" | "FORBIDDEN" | "VALIDATION_FAILED";
export const leadsBatchUpdate = {
  id: "crm.leads.batch_update",
  method: "POST",
  path: "/v1/leads/batch-update",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "update", maxItems: 100, itemErrors: ["CRM_LEAD_HAS_DEAL", "CRM_LEAD_NOT_FOUND", "CRM_LEAD_TRANSITION_INVALID", "CRM_LEAD_UNRESOLVED", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: LeadDetailBatchUpdateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<LeadDetailBatchUpdateResponse> },
} as const satisfies Operation<[params: LeadDetailBatchUpdateParams, options?: KeyedRequestOptions], APIPromise<LeadDetailBatchUpdateResponse>, LeadDetailBatchUpdateErrorCode>;

export type LeadDetailClaimParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type LeadDetailClaimErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_LEAD_ALREADY_OWNED"
  | "CRM_LEAD_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const leadsClaim = {
  id: "crm.leads.claim",
  method: "POST",
  path: "/v1/leads/{id}/claim",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_LEAD_ALREADY_OWNED",
    "CRM_LEAD_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: LeadDetailClaimParams, options?: KeyedRequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: LeadDetailClaimParams, options?: KeyedRequestOptions], APIPromise<void>, LeadDetailClaimErrorCode>;

export type LeadDetailConvertParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.ConvertLeadParam;
export type LeadDetailConvertResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type LeadDetailConvertErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_DEAL_CURRENCY_INVALID"
  | "CRM_LEAD_CONTACT_NOT_PERSON"
  | "CRM_LEAD_CONTACT_NOT_VISIBLE"
  | "CRM_LEAD_HAS_DEAL"
  | "CRM_LEAD_NOT_FOUND"
  | "CRM_LEAD_NOT_QUALIFIED"
  | "CRM_LEAD_UNRESOLVED"
  | "CRM_SALES_PIPELINE_DEAL_CONTACT_ALREADY_EXISTS"
  | "CRM_SALES_PIPELINE_DEAL_NOT_FOUND"
  | "CRM_SALES_PIPELINE_NOT_FOUND"
  | "CRM_SALES_PIPELINE_STAGE_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const leadsConvert = {
  id: "crm.leads.convert",
  method: "POST",
  path: "/v1/leads/{id}/convert",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_DEAL_CURRENCY_INVALID",
    "CRM_LEAD_CONTACT_NOT_PERSON",
    "CRM_LEAD_CONTACT_NOT_VISIBLE",
    "CRM_LEAD_HAS_DEAL",
    "CRM_LEAD_NOT_FOUND",
    "CRM_LEAD_NOT_QUALIFIED",
    "CRM_LEAD_UNRESOLVED",
    "CRM_SALES_PIPELINE_DEAL_CONTACT_ALREADY_EXISTS",
    "CRM_SALES_PIPELINE_DEAL_NOT_FOUND",
    "CRM_SALES_PIPELINE_NOT_FOUND",
    "CRM_SALES_PIPELINE_STAGE_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: LeadDetailConvertParams, options?: KeyedRequestOptions]; readonly result: APIPromise<LeadDetailConvertResponse> },
} as const satisfies Operation<[id: string, params: LeadDetailConvertParams, options?: KeyedRequestOptions], APIPromise<LeadDetailConvertResponse>, LeadDetailConvertErrorCode>;

export type LeadDetailGetParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type LeadDetailGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_LEAD_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const leadsGet = {
  id: "crm.leads.get",
  method: "GET",
  path: "/v1/leads/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["lead", "status"] },
  result: { kind: "resource", key: "lead" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CRM_LEAD_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: LeadDetailGetParams, options?: RequestOptions]; readonly result: APIPromise<T.LeadDetail> },
} as const satisfies Operation<[id: string, params?: LeadDetailGetParams, options?: RequestOptions], APIPromise<T.LeadDetail>, LeadDetailGetErrorCode>;

export type LeadDetailListParams = {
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
   * Search name, phone and email, submitted or of the contact.
   */
  q?: string;
  /**
   * Include leads submitted at or after this RFC 3339 instant.
   */
  "submitted_at[gte]"?: string;
  /**
   * Include leads submitted before this RFC 3339 instant.
   */
  "submitted_at[lt]"?: string;
  /**
   * Only leads that need someone, as in is_attention_needed.
   */
  is_attention_needed?: boolean;
  /**
   * Only leads without an owner.
   */
  is_unassigned?: boolean;
  /**
   * Filter by work status.
   */
  status?: T.LeadStatusParam;
  /**
   * Filter by the reason staff marked a lead invalid.
   */
  invalid_reason?: T.LeadInvalidReasonParam;
  /**
   * Filter by contact resolution.
   */
  resolution?: T.LeadResolutionParam;
  /**
   * Filter by owner.
   */
  owner_id?: string | null;
  /**
   * Filter by outlet.
   */
  outlet_id?: string | null;
  /**
   * Filter by contact.
   */
  contact_id?: string | null;
  /**
   * Filter by form.
   */
  source_definition_id?: string | null;
};
export type LeadDetailListErrorCode =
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
export const leadsList = {
  id: "crm.leads.list",
  method: "GET",
  path: "/v1/leads",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "submitted_at[gte]", name: "submitted_at[gte]", in: "query", required: false, encoding: "scalar" },
    { member: "submitted_at[lt]", name: "submitted_at[lt]", in: "query", required: false, encoding: "scalar" },
    { member: "is_attention_needed", name: "is_attention_needed", in: "query", required: false, encoding: "scalar" },
    { member: "is_unassigned", name: "is_unassigned", in: "query", required: false, encoding: "scalar" },
    { member: "status", name: "status", in: "query", required: false, encoding: "scalar" },
    { member: "invalid_reason", name: "invalid_reason", in: "query", required: false, encoding: "scalar" },
    { member: "resolution", name: "resolution", in: "query", required: false, encoding: "scalar" },
    { member: "owner_id", name: "owner_id", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
    { member: "contact_id", name: "contact_id", in: "query", required: false, encoding: "scalar" },
    { member: "source_definition_id", name: "source_definition_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["leads", "status"] },
  result: { kind: "page", key: "leads", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "leads",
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
  organizationKeys: false,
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
  "~types": undefined as unknown as { readonly args: [params?: LeadDetailListParams, options?: RequestOptions]; readonly result: PagePromise<T.Lead> },
} as const satisfies Operation<[params?: LeadDetailListParams, options?: RequestOptions], PagePromise<T.Lead>, LeadDetailListErrorCode>;

export type LeadDetailResolveContactParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.ResolveLeadContactParam;
export type LeadDetailResolveContactResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type LeadDetailResolveContactErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_EMAIL_OCCUPIED"
  | "CRM_CONTACT_FIELD_ARCHIVED"
  | "CRM_CONTACT_FIELD_VALUE_OCCUPIED"
  | "CRM_CONTACT_PHONE_OCCUPIED"
  | "CRM_CONTACT_PHONE_OCCUPIED_SHARE_AVAILABLE"
  | "CRM_LEAD_CONTACT_NOT_VISIBLE"
  | "CRM_LEAD_HAS_DEAL"
  | "CRM_LEAD_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const leadsResolveContact = {
  id: "crm.leads.resolve_contact",
  method: "POST",
  path: "/v1/leads/{id}/resolve-contact",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_EMAIL_OCCUPIED",
    "CRM_CONTACT_FIELD_ARCHIVED",
    "CRM_CONTACT_FIELD_VALUE_OCCUPIED",
    "CRM_CONTACT_PHONE_OCCUPIED",
    "CRM_CONTACT_PHONE_OCCUPIED_SHARE_AVAILABLE",
    "CRM_LEAD_CONTACT_NOT_VISIBLE",
    "CRM_LEAD_HAS_DEAL",
    "CRM_LEAD_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: LeadDetailResolveContactParams, options?: KeyedRequestOptions]; readonly result: APIPromise<LeadDetailResolveContactResponse> },
} as const satisfies Operation<[id: string, params?: LeadDetailResolveContactParams, options?: KeyedRequestOptions], APIPromise<LeadDetailResolveContactResponse>, LeadDetailResolveContactErrorCode>;

export type LeadDetailUpdateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.UpdateLeadParam;
export type LeadDetailUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_LEAD_HAS_DEAL"
  | "CRM_LEAD_NOT_FOUND"
  | "CRM_LEAD_TRANSITION_INVALID"
  | "CRM_LEAD_UNRESOLVED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const leadsUpdate = {
  id: "crm.leads.update",
  method: "PATCH",
  path: "/v1/leads/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_LEAD_HAS_DEAL",
    "CRM_LEAD_NOT_FOUND",
    "CRM_LEAD_TRANSITION_INVALID",
    "CRM_LEAD_UNRESOLVED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: LeadDetailUpdateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: LeadDetailUpdateParams, options?: KeyedRequestOptions], APIPromise<void>, LeadDetailUpdateErrorCode>;

export type SalesPipelineListParams = {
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
   * Filter is the client-supplied filter group. Query and form parameters
   * use unpadded base64url-encoded JSON; JSON bodies use an object.
   */
  filter?: T.GroupParam | null;
  /**
   * Case-insensitive substring of the pipeline name.
   */
  q?: string;
  /**
   * Include up to 50 stages per pipeline.
   */
  with_stages?: boolean;
};
export type SalesPipelineListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_SALES_PIPELINE_STAGE_LIMIT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const salesPipelinesList = {
  id: "crm.sales_pipelines.list",
  method: "GET",
  path: "/v1/sales-pipelines",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "with_stages", name: "with_stages", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["sales_pipelines", "status"] },
  result: { kind: "page", key: "sales_pipelines", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "sales_pipelines",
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
    "CRM_SALES_PIPELINE_STAGE_LIMIT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: SalesPipelineListParams, options?: RequestOptions]; readonly result: PagePromise<T.SalesPipeline> },
} as const satisfies Operation<[params?: SalesPipelineListParams, options?: RequestOptions], PagePromise<T.SalesPipeline>, SalesPipelineListErrorCode>;

export type SegmentMembershipBatchAddParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchAddSegmentMembershipItem[];
};
export type SegmentMembershipBatchAddResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.SegmentMembershipAddResult[];
};
export type SegmentMembershipBatchAddErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED"
  | "CRM_SEGMENT_KIND_MISMATCH"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.segment_memberships.batch_add BATCH_REJECTED lists by index. */
export type SegmentMembershipBatchAddItemErrorCode = "CRM_CONTACT_NOT_FOUND" | "CRM_SEGMENT_KIND_MISMATCH" | "CRM_SEGMENT_NOT_FOUND" | "FORBIDDEN" | "VALIDATION_FAILED";
export const segmentMembershipsBatchAdd = {
  id: "crm.segment_memberships.batch_add",
  method: "POST",
  path: "/v1/segment-memberships/batch-add",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "add", maxItems: 100, itemErrors: ["CRM_CONTACT_NOT_FOUND", "CRM_SEGMENT_KIND_MISMATCH", "CRM_SEGMENT_NOT_FOUND", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED",
    "CRM_SEGMENT_KIND_MISMATCH",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: SegmentMembershipBatchAddParams, options?: KeyedRequestOptions]; readonly result: APIPromise<SegmentMembershipBatchAddResponse> },
} as const satisfies Operation<[params: SegmentMembershipBatchAddParams, options?: KeyedRequestOptions], APIPromise<SegmentMembershipBatchAddResponse>, SegmentMembershipBatchAddErrorCode>;

export type SegmentMembershipSnapshotBatchRemoveParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchRemoveSegmentMembershipItem[];
};
export type SegmentMembershipSnapshotBatchRemoveResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.SegmentMembershipRemoveResult[];
};
export type SegmentMembershipSnapshotBatchRemoveErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED"
  | "CRM_SEGMENT_KIND_MISMATCH"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.segment_memberships.batch_remove BATCH_REJECTED lists by index. */
export type SegmentMembershipSnapshotBatchRemoveItemErrorCode = "CRM_CONTACT_NOT_FOUND" | "CRM_SEGMENT_KIND_MISMATCH" | "CRM_SEGMENT_NOT_FOUND" | "FORBIDDEN" | "VALIDATION_FAILED";
export const segmentMembershipsBatchRemove = {
  id: "crm.segment_memberships.batch_remove",
  method: "POST",
  path: "/v1/segment-memberships/batch-remove",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "remove", maxItems: 100, itemErrors: ["CRM_CONTACT_NOT_FOUND", "CRM_SEGMENT_KIND_MISMATCH", "CRM_SEGMENT_NOT_FOUND", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED",
    "CRM_SEGMENT_KIND_MISMATCH",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: SegmentMembershipSnapshotBatchRemoveParams, options?: KeyedRequestOptions]; readonly result: APIPromise<SegmentMembershipSnapshotBatchRemoveResponse> },
} as const satisfies Operation<[params: SegmentMembershipSnapshotBatchRemoveParams, options?: KeyedRequestOptions], APIPromise<SegmentMembershipSnapshotBatchRemoveResponse>, SegmentMembershipSnapshotBatchRemoveErrorCode>;

export type SegmentMembershipSnapshotListParams = {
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
   * Only memberships of this segment.
   */
  segment_id?: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type SegmentMembershipSnapshotListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentMembershipsList = {
  id: "crm.segment_memberships.list",
  method: "GET",
  path: "/v1/segment-memberships",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "segment_id", name: "segment_id", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["memberships", "status"] },
  result: { kind: "page", key: "memberships", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "memberships",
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
    "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: SegmentMembershipSnapshotListParams, options?: RequestOptions]; readonly result: PagePromise<T.SegmentMembershipSnapshot> },
} as const satisfies Operation<[params?: SegmentMembershipSnapshotListParams, options?: RequestOptions], PagePromise<T.SegmentMembershipSnapshot>, SegmentMembershipSnapshotListErrorCode>;

export type SegmentSnapshotMemberListParams = {
  /**
   * Ready snapshot whose members to list.
   */
  snapshot_id: string;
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
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type SegmentSnapshotMemberListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED"
  | "CRM_SEGMENT_SNAPSHOT_NOT_FOUND"
  | "CRM_SEGMENT_SNAPSHOT_NOT_READY"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentSnapshotMembersList = {
  id: "crm.segment_snapshot_members.list",
  method: "GET",
  path: "/v1/segment-snapshots/{snapshot_id}/members",
  parameters: [
    { member: "snapshot_id", name: "snapshot_id", in: "path", required: true, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["members", "status"] },
  result: { kind: "page", key: "members", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "members",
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
    "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED",
    "CRM_SEGMENT_SNAPSHOT_NOT_FOUND",
    "CRM_SEGMENT_SNAPSHOT_NOT_READY",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: SegmentSnapshotMemberListParams, options?: RequestOptions]; readonly result: PagePromise<T.SegmentSnapshotMember> },
} as const satisfies Operation<[params: SegmentSnapshotMemberListParams, options?: RequestOptions], PagePromise<T.SegmentSnapshotMember>, SegmentSnapshotMemberListErrorCode>;

export type SegmentSnapshotCreateParams = T.CreateSegmentSnapshotParam;
export type SegmentSnapshotCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type SegmentSnapshotCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_SEGMENT_INVALID"
  | "CRM_SEGMENT_NOT_FOUND"
  | "CRM_SEGMENT_SNAPSHOT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentSnapshotsCreate = {
  id: "crm.segment_snapshots.create",
  method: "POST",
  path: "/v1/segment-snapshots",
  parameters: [],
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
    "CRM_SEGMENT_INVALID",
    "CRM_SEGMENT_NOT_FOUND",
    "CRM_SEGMENT_SNAPSHOT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: SegmentSnapshotCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<SegmentSnapshotCreateResponse> },
} as const satisfies Operation<[params: SegmentSnapshotCreateParams, options?: KeyedRequestOptions], APIPromise<SegmentSnapshotCreateResponse>, SegmentSnapshotCreateErrorCode>;

export type SegmentSnapshotGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED"
  | "CRM_SEGMENT_SNAPSHOT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentSnapshotsGet = {
  id: "crm.segment_snapshots.get",
  method: "GET",
  path: "/v1/segment-snapshots/{snapshot_id}",
  positional: "snapshot_id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["snapshot", "status"] },
  result: { kind: "resource", key: "snapshot" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED",
    "CRM_SEGMENT_SNAPSHOT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [snapshotId: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.SegmentSnapshot> },
} as const satisfies Operation<[snapshotId: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.SegmentSnapshot>, SegmentSnapshotGetErrorCode>;

export type SegmentSnapshotListParams = {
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
   * Only snapshots of this segment.
   */
  segment_id?: string;
};
export type SegmentSnapshotListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentSnapshotsList = {
  id: "crm.segment_snapshots.list",
  method: "GET",
  path: "/v1/segment-snapshots",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "segment_id", name: "segment_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["snapshots", "status"] },
  result: { kind: "page", key: "snapshots", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "snapshots",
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
    "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: SegmentSnapshotListParams, options?: RequestOptions]; readonly result: PagePromise<T.SegmentSnapshot> },
} as const satisfies Operation<[params?: SegmentSnapshotListParams, options?: RequestOptions], PagePromise<T.SegmentSnapshot>, SegmentSnapshotListErrorCode>;

export type SegmentCreateParams = T.CreateSegmentParam;
export type SegmentCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type SegmentCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_SEGMENT_LIMIT_REACHED"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentsCreate = {
  id: "crm.segments.create",
  method: "POST",
  path: "/v1/segments",
  parameters: [],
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
    "CRM_SEGMENT_LIMIT_REACHED",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: SegmentCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<SegmentCreateResponse> },
} as const satisfies Operation<[params: SegmentCreateParams, options?: KeyedRequestOptions], APIPromise<SegmentCreateResponse>, SegmentCreateErrorCode>;

export type SegmentDeleteErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentsDelete = {
  id: "crm.segments.delete",
  method: "DELETE",
  path: "/v1/segments/{segment_id}",
  positional: "segment_id",
  parameters: [],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [segmentId: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[segmentId: string, params?: EmptyParams, options?: RequestOptions], APIPromise<void>, SegmentDeleteErrorCode>;

export type SegmentGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentsGet = {
  id: "crm.segments.get",
  method: "GET",
  path: "/v1/segments/{segment_id}",
  positional: "segment_id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["segment", "status"] },
  result: { kind: "resource", key: "segment" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [segmentId: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.Segment> },
} as const satisfies Operation<[segmentId: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.Segment>, SegmentGetErrorCode>;

export type SegmentListParams = {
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
   * Free-text search query matched against searchable fields.
   */
  q?: string;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
  /**
   * Only segments of this kind.
   */
  kind?: T.SegmentKindParam;
};
export type SegmentListErrorCode =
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
export const segmentsList = {
  id: "crm.segments.list",
  method: "GET",
  path: "/v1/segments",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "kind", name: "kind", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["segments", "status"] },
  result: { kind: "page", key: "segments", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "segments",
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
  "~types": undefined as unknown as { readonly args: [params?: SegmentListParams, options?: RequestOptions]; readonly result: PagePromise<T.Segment> },
} as const satisfies Operation<[params?: SegmentListParams, options?: RequestOptions], PagePromise<T.Segment>, SegmentListErrorCode>;

export type SegmentUpdateParams = T.UpdateSegmentParam;
export type SegmentUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_SEGMENT_KIND_MISMATCH"
  | "CRM_SEGMENT_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const segmentsUpdate = {
  id: "crm.segments.update",
  method: "PATCH",
  path: "/v1/segments/{segment_id}",
  positional: "segment_id",
  parameters: [],
  body: "required",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_SEGMENT_KIND_MISMATCH",
    "CRM_SEGMENT_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [segmentId: string, params?: SegmentUpdateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[segmentId: string, params?: SegmentUpdateParams, options?: KeyedRequestOptions], APIPromise<void>, SegmentUpdateErrorCode>;

export type TaskBatchUpdateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & {
  /**
   * The items to write; all commit or none does. Results and item errors use their index.
   */
  items: T.BatchUpdateTaskItem[];
};
export type TaskBatchUpdateResponse = {
  /**
   * One result per submitted item in input order.
   */
  results: T.KeyedAcknowledgment[];
};
export type TaskBatchUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "BATCH_REJECTED"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
/** Codes of the items a crm.tasks.batch_update BATCH_REJECTED lists by index. */
export type TaskBatchUpdateItemErrorCode = "CRM_CONTACT_NOT_FOUND" | "CRM_TASK_INVALID_STATE" | "CRM_TASK_NOT_FOUND" | "FORBIDDEN" | "VALIDATION_FAILED";
export const tasksBatchUpdate = {
  id: "crm.tasks.batch_update",
  method: "POST",
  path: "/v1/tasks/batch-update",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["results", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  batch: { verb: "update", maxItems: 100, itemErrors: ["CRM_CONTACT_NOT_FOUND", "CRM_TASK_INVALID_STATE", "CRM_TASK_NOT_FOUND", "FORBIDDEN", "VALIDATION_FAILED"] },
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "BATCH_REJECTED",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: TaskBatchUpdateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<TaskBatchUpdateResponse> },
} as const satisfies Operation<[params: TaskBatchUpdateParams, options?: KeyedRequestOptions], APIPromise<TaskBatchUpdateResponse>, TaskBatchUpdateErrorCode>;

export type TaskCancelParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type TaskCancelResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type TaskCancelErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_TASK_INVALID_STATE"
  | "CRM_TASK_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const tasksCancel = {
  id: "crm.tasks.cancel",
  method: "POST",
  path: "/v1/tasks/{id}/cancel",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_TASK_INVALID_STATE",
    "CRM_TASK_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: TaskCancelParams, options?: KeyedRequestOptions]; readonly result: APIPromise<TaskCancelResponse> },
} as const satisfies Operation<[id: string, params?: TaskCancelParams, options?: KeyedRequestOptions], APIPromise<TaskCancelResponse>, TaskCancelErrorCode>;

export type TaskCompleteParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.CompleteTaskParam;
export type TaskCompleteResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type TaskCompleteErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_TASK_INVALID_STATE"
  | "CRM_TASK_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const tasksComplete = {
  id: "crm.tasks.complete",
  method: "POST",
  path: "/v1/tasks/{id}/complete",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_TASK_INVALID_STATE",
    "CRM_TASK_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: TaskCompleteParams, options?: KeyedRequestOptions]; readonly result: APIPromise<TaskCompleteResponse> },
} as const satisfies Operation<[id: string, params?: TaskCompleteParams, options?: KeyedRequestOptions], APIPromise<TaskCompleteResponse>, TaskCompleteErrorCode>;

export type TaskCreateParams = T.CreateTaskParam;
export type TaskCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type TaskCreateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_SALES_PIPELINE_DEAL_NOT_FOUND"
  | "CRM_TASK_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const tasksCreate = {
  id: "crm.tasks.create",
  method: "POST",
  path: "/v1/tasks",
  parameters: [],
  body: "required",
  success: { status: 201, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_SALES_PIPELINE_DEAL_NOT_FOUND",
    "CRM_TASK_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: TaskCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<TaskCreateResponse> },
} as const satisfies Operation<[params: TaskCreateParams, options?: KeyedRequestOptions], APIPromise<TaskCreateResponse>, TaskCreateErrorCode>;

export type TaskGetParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type TaskGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CRM_TASK_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const tasksGet = {
  id: "crm.tasks.get",
  method: "GET",
  path: "/v1/tasks/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "task"] },
  result: { kind: "resource", key: "task" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CRM_TASK_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: TaskGetParams, options?: RequestOptions]; readonly result: APIPromise<T.Task> },
} as const satisfies Operation<[id: string, params?: TaskGetParams, options?: RequestOptions], APIPromise<T.Task>, TaskGetErrorCode>;

export type TaskListParams = {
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
   * Filter by lifecycle state.
   */
  status?: T.TaskStatusParam;
  /**
   * Free-text search query matched against searchable fields.
   */
  q?: string;
  /**
   * Include tasks due strictly before this instant.
   */
  "due_at[lt]"?: string | null;
  /**
   * Include tasks due strictly after this instant.
   */
  "due_at[gt]"?: string | null;
  /**
   * Include tasks completed strictly before this instant.
   */
  "completed_at[lt]"?: string | null;
  /**
   * Include tasks completed strictly after this instant.
   */
  "completed_at[gt]"?: string | null;
  /**
   * Include only tasks without an assignee.
   */
  is_unassigned?: boolean;
  /**
   * Filter by assigned staff user ID.
   */
  assignee_user_id?: string | null;
  /**
   * Filter by linked contact.
   */
  contact_id?: string | null;
  /**
   * Filter by linked deal.
   */
  deal_id?: string | null;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type TaskListErrorCode =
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
export const tasksList = {
  id: "crm.tasks.list",
  method: "GET",
  path: "/v1/tasks",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "status", name: "status", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "due_at[lt]", name: "due_at[lt]", in: "query", required: false, encoding: "scalar" },
    { member: "due_at[gt]", name: "due_at[gt]", in: "query", required: false, encoding: "scalar" },
    { member: "completed_at[lt]", name: "completed_at[lt]", in: "query", required: false, encoding: "scalar" },
    { member: "completed_at[gt]", name: "completed_at[gt]", in: "query", required: false, encoding: "scalar" },
    { member: "is_unassigned", name: "is_unassigned", in: "query", required: false, encoding: "scalar" },
    { member: "assignee_user_id", name: "assignee_user_id", in: "query", required: false, encoding: "scalar" },
    { member: "contact_id", name: "contact_id", in: "query", required: false, encoding: "scalar" },
    { member: "deal_id", name: "deal_id", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "tasks"] },
  result: { kind: "page", key: "tasks", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "tasks",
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
  organizationKeys: false,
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
  "~types": undefined as unknown as { readonly args: [params?: TaskListParams, options?: RequestOptions]; readonly result: PagePromise<T.Task> },
} as const satisfies Operation<[params?: TaskListParams, options?: RequestOptions], PagePromise<T.Task>, TaskListErrorCode>;

export type TaskReopenParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type TaskReopenResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type TaskReopenErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_TASK_INVALID_STATE"
  | "CRM_TASK_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const tasksReopen = {
  id: "crm.tasks.reopen",
  method: "POST",
  path: "/v1/tasks/{id}/reopen",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_TASK_INVALID_STATE",
    "CRM_TASK_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: TaskReopenParams, options?: KeyedRequestOptions]; readonly result: APIPromise<TaskReopenResponse> },
} as const satisfies Operation<[id: string, params?: TaskReopenParams, options?: KeyedRequestOptions], APIPromise<TaskReopenResponse>, TaskReopenErrorCode>;

export type TaskUpdateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.UpdateTaskParam;
export type TaskUpdateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type TaskUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "CRM_CONTACT_NOT_FOUND"
  | "CRM_SALES_PIPELINE_DEAL_NOT_FOUND"
  | "CRM_TASK_NOT_FOUND"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "QUOTA_EXCEEDED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const tasksUpdate = {
  id: "crm.tasks.update",
  method: "PATCH",
  path: "/v1/tasks/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "CRM_CONTACT_NOT_FOUND",
    "CRM_SALES_PIPELINE_DEAL_NOT_FOUND",
    "CRM_TASK_NOT_FOUND",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "QUOTA_EXCEEDED",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: TaskUpdateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<TaskUpdateResponse> },
} as const satisfies Operation<[id: string, params?: TaskUpdateParams, options?: KeyedRequestOptions], APIPromise<TaskUpdateResponse>, TaskUpdateErrorCode>;
