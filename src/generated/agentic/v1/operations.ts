// Generated from the GatherDeal public API contracts. Do not edit.

import type { APIPromise, ConditionalRequestOptions, DelegatedAccessErrorCode, EmptyParams, KeyedRequestOptions, Operation, PagePromise, RequestOptions } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

export type AgentActivityMetricsGetParams = {
  from: string;
  to: string;
  time_zone?: string;
  staff_ids?: string[];
  outlet_ids?: string[];
  binding_id?: string;
  group_by?: "none" | "outlet" | "staff";
  top?: number;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type AgentActivityMetricsGetResponse = {
  /**
   * Daily counts by group.
   */
  groups: T.AgentActivityMetricsGroup[];
  /**
   * Local date range and effective zone.
   */
  period: T.AgentActivityMetricsPeriod;
  /**
   * Outlet reach for the caller.
   */
  scope: T.AgentActivityMetricsScope;
  /**
   * Status totals over the period.
   */
  totals: T.AgentActivityCounts;
};
export type AgentActivityMetricsGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentActivityMetricsGet = {
  id: "agentic.agent_activity_metrics.get",
  method: "GET",
  path: "/v1/agent-activity-metrics",
  parameters: [
    { member: "from", name: "from", in: "query", required: true, encoding: "scalar" },
    { member: "to", name: "to", in: "query", required: true, encoding: "scalar" },
    { member: "time_zone", name: "time_zone", in: "query", required: false, encoding: "scalar" },
    { member: "staff_ids", name: "staff_ids", in: "query", required: false, encoding: "repeated" },
    { member: "outlet_ids", name: "outlet_ids", in: "query", required: false, encoding: "repeated" },
    { member: "binding_id", name: "binding_id", in: "query", required: false, encoding: "scalar" },
    { member: "group_by", name: "group_by", in: "query", required: false, encoding: "scalar" },
    { member: "top", name: "top", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["groups", "period", "scope", "status", "totals"] },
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
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: AgentActivityMetricsGetParams, options?: RequestOptions]; readonly result: APIPromise<AgentActivityMetricsGetResponse> },
} as const satisfies Operation<[params: AgentActivityMetricsGetParams, options?: RequestOptions], APIPromise<AgentActivityMetricsGetResponse>, AgentActivityMetricsGetErrorCode>;

export type AgentActivityMetricsListParams = {
  from: string;
  to: string;
  time_zone?: string;
  staff_ids?: string[];
  outlet_ids?: string[];
  binding_id?: string;
  group_by?: "none" | "outlet" | "staff";
  top?: number;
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
   */
  total?: T.TotalMode;
  date?: string;
  outcome?: T.AgentActivityOutcomeParam;
  group_id?: string;
  group_bucket?: T.AgentActivityGroupBucket;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type AgentActivityMetricsListErrorCode =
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
export const agentActivityMetricsTurnsList = {
  id: "agentic.agent_activity_metrics.turns.list",
  method: "GET",
  path: "/v1/agent-activity-metrics/turns",
  parameters: [
    { member: "from", name: "from", in: "query", required: true, encoding: "scalar" },
    { member: "to", name: "to", in: "query", required: true, encoding: "scalar" },
    { member: "time_zone", name: "time_zone", in: "query", required: false, encoding: "scalar" },
    { member: "staff_ids", name: "staff_ids", in: "query", required: false, encoding: "repeated" },
    { member: "outlet_ids", name: "outlet_ids", in: "query", required: false, encoding: "repeated" },
    { member: "binding_id", name: "binding_id", in: "query", required: false, encoding: "scalar" },
    { member: "group_by", name: "group_by", in: "query", required: false, encoding: "scalar" },
    { member: "top", name: "top", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "date", name: "date", in: "query", required: false, encoding: "scalar" },
    { member: "outcome", name: "outcome", in: "query", required: false, encoding: "scalar" },
    { member: "group_id", name: "group_id", in: "query", required: false, encoding: "scalar" },
    { member: "group_bucket", name: "group_bucket", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "turns"] },
  result: { kind: "page", key: "turns", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "turns",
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
  "~types": undefined as unknown as { readonly args: [params: AgentActivityMetricsListParams, options?: RequestOptions]; readonly result: PagePromise<T.AgentActivityMetricTurn> },
} as const satisfies Operation<[params: AgentActivityMetricsListParams, options?: RequestOptions], PagePromise<T.AgentActivityMetricTurn>, AgentActivityMetricsListErrorCode>;

export type AgentBindingEffectiveConfigGetParams = {
  id: string;
  config_ref?: "changeset" | "live";
  changeset_id?: string | null;
  changeset_revision?: number | null;
};
export type AgentBindingEffectiveConfigGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_AGENT_NOT_FOUND"
  | "AGENTIC_BINDING_NOT_FOUND"
  | "AGENTIC_BUNDLE_UNAVAILABLE"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_PRERELEASE_FORBIDDEN"
  | "AGENTIC_STAFF_NOT_FOUND"
  | "AGENTIC_VERSION_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentBindingsEffectiveConfigGet = {
  id: "agentic.agent_bindings.effective_config.get",
  method: "GET",
  path: "/v1/agent-bindings/{id}/effective-config",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "config_ref", name: "config_ref", in: "query", required: false, encoding: "scalar" },
    { member: "changeset_id", name: "changeset_id", in: "query", required: false, encoding: "scalar" },
    { member: "changeset_revision", name: "changeset_revision", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["config", "status"] },
  result: { kind: "resource", key: "config" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_AGENT_NOT_FOUND",
    "AGENTIC_BINDING_NOT_FOUND",
    "AGENTIC_BUNDLE_UNAVAILABLE",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_PRERELEASE_FORBIDDEN",
    "AGENTIC_STAFF_NOT_FOUND",
    "AGENTIC_VERSION_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: AgentBindingEffectiveConfigGetParams, options?: RequestOptions]; readonly result: APIPromise<T.AgentBindingEffectiveConfig> },
} as const satisfies Operation<[params: AgentBindingEffectiveConfigGetParams, options?: RequestOptions], APIPromise<T.AgentBindingEffectiveConfig>, AgentBindingEffectiveConfigGetErrorCode>;

export type AgentBindingListParams = {
  agent_key?: string;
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
  filter?: T.Group | null;
};
export type AgentBindingListErrorCode =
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
export const agentBindingsList = {
  id: "agentic.agent_bindings.list",
  method: "GET",
  path: "/v1/agent-bindings",
  parameters: [
    { member: "agent_key", name: "agent_key", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["bindings", "status"] },
  result: { kind: "page", key: "bindings", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "bindings",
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
  "~types": undefined as unknown as { readonly args: [params?: AgentBindingListParams, options?: RequestOptions]; readonly result: PagePromise<T.AgentBinding> },
} as const satisfies Operation<[params?: AgentBindingListParams, options?: RequestOptions], PagePromise<T.AgentBinding>, AgentBindingListErrorCode>;

export type PublishedChangesetDetailCreateParams = T.CreatePublishedChangesetParam;
export type PublishedChangesetDetailCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type PublishedChangesetDetailCreateErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_LIMIT_REACHED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsCreate = {
  id: "agentic.agent_changesets.create",
  method: "POST",
  path: "/v1/agent-config-changesets",
  parameters: [],
  body: "required",
  success: { status: 201, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_LIMIT_REACHED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: PublishedChangesetDetailCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<PublishedChangesetDetailCreateResponse> },
} as const satisfies Operation<[params: PublishedChangesetDetailCreateParams, options?: KeyedRequestOptions], APIPromise<PublishedChangesetDetailCreateResponse>, PublishedChangesetDetailCreateErrorCode>;

export type PublishedChangesetDetailDiscardParams = T.DiscardPublishedChangesetParam;
export type PublishedChangesetDetailDiscardResponse = {
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Current lifecycle state.
   */
  state: T.AgentChangesetState;
};
export type PublishedChangesetDetailDiscardErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsDiscard = {
  id: "agentic.agent_changesets.discard",
  method: "POST",
  path: "/v1/agent-config-changesets/{id}/discard",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "revision", "state", "status"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: PublishedChangesetDetailDiscardParams, options?: RequestOptions]; readonly result: APIPromise<PublishedChangesetDetailDiscardResponse> },
} as const satisfies Operation<[id: string, params: PublishedChangesetDetailDiscardParams, options?: RequestOptions], APIPromise<PublishedChangesetDetailDiscardResponse>, PublishedChangesetDetailDiscardErrorCode>;

export type PublishedChangesetDetailGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsGet = {
  id: "agentic.agent_changesets.get",
  method: "GET",
  path: "/v1/agent-config-changesets/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["changeset", "status"] },
  result: { kind: "resource", key: "changeset" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.PublishedChangesetDetail> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.PublishedChangesetDetail>, PublishedChangesetDetailGetErrorCode>;

export type PublishedChangesetItemGetParams = {
  id: string;
};
export type PublishedChangesetItemGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_ITEM_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsItemsGet = {
  id: "agentic.agent_changesets.items.get",
  method: "GET",
  path: "/v1/agent-config-changesets/{id}/items/{item_id}",
  positional: "item_id",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["item", "status"] },
  result: { kind: "resource", key: "item" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_ITEM_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [itemId: string, params: PublishedChangesetItemGetParams, options?: RequestOptions]; readonly result: APIPromise<T.PublishedChangesetItem> },
} as const satisfies Operation<[itemId: string, params: PublishedChangesetItemGetParams, options?: RequestOptions], APIPromise<T.PublishedChangesetItem>, PublishedChangesetItemGetErrorCode>;

export type PublishedChangesetItemListParams = {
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
   */
  total?: T.TotalMode;
};
export type PublishedChangesetItemListErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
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
export const agentChangesetsItemsList = {
  id: "agentic.agent_changesets.items.list",
  method: "GET",
  path: "/v1/agent-config-changesets/{id}/items",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["items", "status"] },
  result: { kind: "page", key: "items", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "items",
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
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_NOT_FOUND",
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
  "~types": undefined as unknown as { readonly args: [params: PublishedChangesetItemListParams, options?: RequestOptions]; readonly result: PagePromise<T.PublishedChangesetItem> },
} as const satisfies Operation<[params: PublishedChangesetItemListParams, options?: RequestOptions], PagePromise<T.PublishedChangesetItem>, PublishedChangesetItemListErrorCode>;

export type PublishedChangesetDetailListParams = {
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
   */
  total?: T.TotalMode;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
};
export type PublishedChangesetDetailListErrorCode =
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
export const agentChangesetsList = {
  id: "agentic.agent_changesets.list",
  method: "GET",
  path: "/v1/agent-config-changesets",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["changesets", "status"] },
  result: { kind: "page", key: "changesets", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "changesets",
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
  "~types": undefined as unknown as { readonly args: [params?: PublishedChangesetDetailListParams, options?: RequestOptions]; readonly result: PagePromise<T.PublishedChangeset> },
} as const satisfies Operation<[params?: PublishedChangesetDetailListParams, options?: RequestOptions], PagePromise<T.PublishedChangeset>, PublishedChangesetDetailListErrorCode>;

export type PublishedChangesetDetailPrepareParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.PreparePublishedChangesetParam;
export type PublishedChangesetDetailPrepareResponse = {
  /**
   * Preview jobs for pinned knowledge revisions.
   */
  jobs: T.KnowledgePreviewJobState[];
};
export type PublishedChangesetDetailPrepareErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_LIMIT_REACHED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_UNAVAILABLE"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsPrepare = {
  id: "agentic.agent_changesets.prepare",
  method: "POST",
  path: "/v1/agent-config-changesets/{id}/prepare",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["jobs", "status"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_LIMIT_REACHED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_UNAVAILABLE",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: PublishedChangesetDetailPrepareParams, options?: RequestOptions]; readonly result: APIPromise<PublishedChangesetDetailPrepareResponse> },
} as const satisfies Operation<[id: string, params: PublishedChangesetDetailPrepareParams, options?: RequestOptions], APIPromise<PublishedChangesetDetailPrepareResponse>, PublishedChangesetDetailPrepareErrorCode>;

export type PublishedChangesetDetailPublishParams = T.PublishPublicChangesetParam;
export type PublishedChangesetDetailPublishResponse = {
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Current lifecycle state.
   */
  state: T.AgentChangesetState;
};
export type PublishedChangesetDetailPublishErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_LIMIT_REACHED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_POLICY_CHECK_INCOMPLETE"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_CHANGESET_STALE"
  | "AGENTIC_CHANGESET_TARGET_FORBIDDEN"
  | "AGENTIC_CHANGESET_TARGET_RESERVED"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED"
  | "AGENTIC_KNOWLEDGE_UNAVAILABLE"
  | "AGENTIC_LAYER_AGENT_UNKNOWN"
  | "AGENTIC_POLICY_CONFLICT"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_NAME_RESERVED"
  | "AGENTIC_SKILL_NOT_FOUND"
  | "AGENTIC_STAFF_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsPublish = {
  id: "agentic.agent_changesets.publish",
  method: "POST",
  path: "/v1/agent-config-changesets/{id}/publish",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "revision", "state", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_LIMIT_REACHED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_POLICY_CHECK_INCOMPLETE",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_CHANGESET_STALE",
    "AGENTIC_CHANGESET_TARGET_FORBIDDEN",
    "AGENTIC_CHANGESET_TARGET_RESERVED",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_PUBLICATION_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED",
    "AGENTIC_KNOWLEDGE_UNAVAILABLE",
    "AGENTIC_LAYER_AGENT_UNKNOWN",
    "AGENTIC_POLICY_CONFLICT",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_NAME_RESERVED",
    "AGENTIC_SKILL_NOT_FOUND",
    "AGENTIC_STAFF_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: PublishedChangesetDetailPublishParams, options?: KeyedRequestOptions]; readonly result: APIPromise<PublishedChangesetDetailPublishResponse> },
} as const satisfies Operation<[id: string, params: PublishedChangesetDetailPublishParams, options?: KeyedRequestOptions], APIPromise<PublishedChangesetDetailPublishResponse>, PublishedChangesetDetailPublishErrorCode>;

export type PublishedChangesetDetailPutInstructionParams = {
  id: string;
} & T.PutPublishedChangesetInstructionParam;
export type PublishedChangesetDetailPutInstructionResponse = {
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Policy check required at publication.
   */
  is_policy_check_pending_at_publication: boolean;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Current lifecycle state.
   */
  state: T.AgentChangesetState;
};
export type PublishedChangesetDetailPutInstructionErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_LIMIT_REACHED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_LAYER_AGENT_UNKNOWN"
  | "AGENTIC_POLICY_CONFLICT"
  | "AGENTIC_STAFF_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsPutInstruction = {
  id: "agentic.agent_changesets.put_instruction",
  method: "PUT",
  path: "/v1/agent-config-changesets/{id}/items/instruction",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "is_policy_check_pending_at_publication", "revision", "state", "status"] },
  result: { kind: "object" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_LIMIT_REACHED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_LAYER_AGENT_UNKNOWN",
    "AGENTIC_POLICY_CONFLICT",
    "AGENTIC_STAFF_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: PublishedChangesetDetailPutInstructionParams, options?: RequestOptions]; readonly result: APIPromise<PublishedChangesetDetailPutInstructionResponse> },
} as const satisfies Operation<[params: PublishedChangesetDetailPutInstructionParams, options?: RequestOptions], APIPromise<PublishedChangesetDetailPutInstructionResponse>, PublishedChangesetDetailPutInstructionErrorCode>;

export type PublishedChangesetDetailPutKnowledgeEntryParams = {
  id: string;
} & T.PutPublishedChangesetKnowledgeParam;
export type PublishedChangesetDetailPutKnowledgeEntryResponse = {
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Current lifecycle state.
   */
  state: T.AgentChangesetState;
};
export type PublishedChangesetDetailPutKnowledgeEntryErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_LIMIT_REACHED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsPutKnowledgeEntry = {
  id: "agentic.agent_changesets.put_knowledge_entry",
  method: "PUT",
  path: "/v1/agent-config-changesets/{id}/items/knowledge-entry",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "revision", "state", "status"] },
  result: { kind: "object" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_LIMIT_REACHED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: PublishedChangesetDetailPutKnowledgeEntryParams, options?: RequestOptions]; readonly result: APIPromise<PublishedChangesetDetailPutKnowledgeEntryResponse> },
} as const satisfies Operation<[params: PublishedChangesetDetailPutKnowledgeEntryParams, options?: RequestOptions], APIPromise<PublishedChangesetDetailPutKnowledgeEntryResponse>, PublishedChangesetDetailPutKnowledgeEntryErrorCode>;

export type PublishedChangesetDetailPutSkillParams = {
  id: string;
} & T.PutPublishedChangesetSkillParam;
export type PublishedChangesetDetailPutSkillResponse = {
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Policy check required at publication.
   */
  is_policy_check_pending_at_publication: boolean;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Current lifecycle state.
   */
  state: T.AgentChangesetState;
};
export type PublishedChangesetDetailPutSkillErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_LIMIT_REACHED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_LAYER_AGENT_UNKNOWN"
  | "AGENTIC_POLICY_CONFLICT"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_NAME_RESERVED"
  | "AGENTIC_SKILL_NOT_FOUND"
  | "AGENTIC_STAFF_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsPutSkill = {
  id: "agentic.agent_changesets.put_skill",
  method: "PUT",
  path: "/v1/agent-config-changesets/{id}/items/skill",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "is_policy_check_pending_at_publication", "revision", "state", "status"] },
  result: { kind: "object" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_LIMIT_REACHED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_LAYER_AGENT_UNKNOWN",
    "AGENTIC_POLICY_CONFLICT",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_NAME_RESERVED",
    "AGENTIC_SKILL_NOT_FOUND",
    "AGENTIC_STAFF_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: PublishedChangesetDetailPutSkillParams, options?: RequestOptions]; readonly result: APIPromise<PublishedChangesetDetailPutSkillResponse> },
} as const satisfies Operation<[params: PublishedChangesetDetailPutSkillParams, options?: RequestOptions], APIPromise<PublishedChangesetDetailPutSkillResponse>, PublishedChangesetDetailPutSkillErrorCode>;

export type PublishedChangesetDetailRemoveItemParams = {
  id: string;
  expected_revision: number;
};
export type PublishedChangesetDetailRemoveItemErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_ITEM_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsRemoveItem = {
  id: "agentic.agent_changesets.remove_item",
  method: "DELETE",
  path: "/v1/agent-config-changesets/{id}/items/{item_id}",
  positional: "item_id",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "expected_revision", name: "expected_revision", in: "query", required: true, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_ITEM_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [itemId: string, params: PublishedChangesetDetailRemoveItemParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[itemId: string, params: PublishedChangesetDetailRemoveItemParams, options?: RequestOptions], APIPromise<void>, PublishedChangesetDetailRemoveItemErrorCode>;

export type PublishedChangesetDetailResumePublishParams = T.ResumePublicChangesetParam;
export type PublishedChangesetDetailResumePublishResponse = {
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Current lifecycle state.
   */
  state: T.AgentChangesetState;
};
export type PublishedChangesetDetailResumePublishErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_LIMIT_REACHED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_NOT_PUBLISHING"
  | "AGENTIC_CHANGESET_POLICY_CHECK_INCOMPLETE"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_CHANGESET_STALE"
  | "AGENTIC_CHANGESET_TARGET_FORBIDDEN"
  | "AGENTIC_CHANGESET_TARGET_RESERVED"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED"
  | "AGENTIC_KNOWLEDGE_UNAVAILABLE"
  | "AGENTIC_LAYER_AGENT_UNKNOWN"
  | "AGENTIC_POLICY_CONFLICT"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_NAME_RESERVED"
  | "AGENTIC_SKILL_NOT_FOUND"
  | "AGENTIC_STAFF_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsResumePublish = {
  id: "agentic.agent_changesets.resume_publish",
  method: "POST",
  path: "/v1/agent-config-changesets/{id}/resume-publish",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "revision", "state", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_LIMIT_REACHED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_NOT_PUBLISHING",
    "AGENTIC_CHANGESET_POLICY_CHECK_INCOMPLETE",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_CHANGESET_STALE",
    "AGENTIC_CHANGESET_TARGET_FORBIDDEN",
    "AGENTIC_CHANGESET_TARGET_RESERVED",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_PUBLICATION_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED",
    "AGENTIC_KNOWLEDGE_UNAVAILABLE",
    "AGENTIC_LAYER_AGENT_UNKNOWN",
    "AGENTIC_POLICY_CONFLICT",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_NAME_RESERVED",
    "AGENTIC_SKILL_NOT_FOUND",
    "AGENTIC_STAFF_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: PublishedChangesetDetailResumePublishParams, options?: KeyedRequestOptions]; readonly result: APIPromise<PublishedChangesetDetailResumePublishResponse> },
} as const satisfies Operation<[id: string, params: PublishedChangesetDetailResumePublishParams, options?: KeyedRequestOptions], APIPromise<PublishedChangesetDetailResumePublishResponse>, PublishedChangesetDetailResumePublishErrorCode>;

export type PublishedChangesetDetailRollbackResponse = {
  /**
   * Conflicts on the inverse draft.
   */
  conflicts?: T.ChangesetItemConflict[];
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Current lifecycle state.
   */
  state: T.AgentChangesetState;
};
export type PublishedChangesetDetailRollbackErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED"
  | "AGENTIC_CHANGESET_LIMIT_REACHED"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_NOT_OPEN"
  | "AGENTIC_CHANGESET_NOT_PUBLISHED"
  | "AGENTIC_CHANGESET_POLICY_CHECK_INCOMPLETE"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_CHANGESET_STALE"
  | "AGENTIC_CHANGESET_TARGET_FORBIDDEN"
  | "AGENTIC_CHANGESET_TARGET_RESERVED"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED"
  | "AGENTIC_KNOWLEDGE_UNAVAILABLE"
  | "AGENTIC_LAYER_AGENT_UNKNOWN"
  | "AGENTIC_POLICY_CONFLICT"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_NAME_RESERVED"
  | "AGENTIC_SKILL_NOT_FOUND"
  | "AGENTIC_STAFF_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentChangesetsRollback = {
  id: "agentic.agent_changesets.rollback",
  method: "POST",
  path: "/v1/agent-config-changesets/{id}/rollback",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["id", "revision", "state", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED",
    "AGENTIC_CHANGESET_LIMIT_REACHED",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_NOT_OPEN",
    "AGENTIC_CHANGESET_NOT_PUBLISHED",
    "AGENTIC_CHANGESET_POLICY_CHECK_INCOMPLETE",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_CHANGESET_STALE",
    "AGENTIC_CHANGESET_TARGET_FORBIDDEN",
    "AGENTIC_CHANGESET_TARGET_RESERVED",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_PUBLICATION_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED",
    "AGENTIC_KNOWLEDGE_UNAVAILABLE",
    "AGENTIC_LAYER_AGENT_UNKNOWN",
    "AGENTIC_POLICY_CONFLICT",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_NAME_RESERVED",
    "AGENTIC_SKILL_NOT_FOUND",
    "AGENTIC_STAFF_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: KeyedRequestOptions]; readonly result: APIPromise<PublishedChangesetDetailRollbackResponse> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: KeyedRequestOptions], APIPromise<PublishedChangesetDetailRollbackResponse>, PublishedChangesetDetailRollbackErrorCode>;

export type AgentExecutionGetParams = {
  /**
   * last_turn
   */
  include?: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type AgentExecutionGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_EXECUTION_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentExecutionsGet = {
  id: "agentic.agent_executions.get",
  method: "GET",
  path: "/v1/agent-executions/{id}",
  positional: "id",
  parameters: [
    { member: "include", name: "include", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["execution", "status"] },
  result: { kind: "resource", key: "execution" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_EXECUTION_NOT_FOUND",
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
  "~types": undefined as unknown as { readonly args: [id: string, params?: AgentExecutionGetParams, options?: RequestOptions]; readonly result: APIPromise<T.AgentExecution> },
} as const satisfies Operation<[id: string, params?: AgentExecutionGetParams, options?: RequestOptions], APIPromise<T.AgentExecution>, AgentExecutionGetErrorCode>;

export type AgentExecutionListParams = {
  run_group?: string;
  changeset_id?: string;
  session_id?: string;
  finish_reason?: string;
  agent_key?: string;
  /**
   * Kind selects the run population; only a system-tier caller may leave
   * the live population.
   */
  kind?: T.AgentExecutionKindParam;
  status?: T.AgentExecutionStatusParam;
  source_kind?: T.AgentSessionSourceKindParam;
  source_chat_id?: string;
  source_channel_id?: string;
  source_staff_id?: string;
  source_ref?: string;
  subject_kind?: string;
  /**
   * Creation time bounds. The standard selectors take precedence over the legacy names.
   */
  "create_at[gte]"?: string;
  "create_at[lt]"?: string;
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
  filter?: T.Group | null;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type AgentExecutionListErrorCode =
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
export const agentExecutionsList = {
  id: "agentic.agent_executions.list",
  method: "GET",
  path: "/v1/agent-executions",
  parameters: [
    { member: "run_group", name: "run_group", in: "query", required: false, encoding: "scalar" },
    { member: "changeset_id", name: "changeset_id", in: "query", required: false, encoding: "scalar" },
    { member: "session_id", name: "session_id", in: "query", required: false, encoding: "scalar" },
    { member: "finish_reason", name: "finish_reason", in: "query", required: false, encoding: "scalar" },
    { member: "agent_key", name: "agent_key", in: "query", required: false, encoding: "scalar" },
    { member: "kind", name: "kind", in: "query", required: false, encoding: "scalar" },
    { member: "status", name: "status", in: "query", required: false, encoding: "scalar" },
    { member: "source_kind", name: "source_kind", in: "query", required: false, encoding: "scalar" },
    { member: "source_chat_id", name: "source_chat_id", in: "query", required: false, encoding: "scalar" },
    { member: "source_channel_id", name: "source_channel_id", in: "query", required: false, encoding: "scalar" },
    { member: "source_staff_id", name: "source_staff_id", in: "query", required: false, encoding: "scalar" },
    { member: "source_ref", name: "source_ref", in: "query", required: false, encoding: "scalar" },
    { member: "subject_kind", name: "subject_kind", in: "query", required: false, encoding: "scalar" },
    { member: "create_at[gte]", name: "create_at[gte]", in: "query", required: false, encoding: "scalar" },
    { member: "create_at[lt]", name: "create_at[lt]", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["executions", "status"] },
  result: { kind: "page", key: "executions", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "executions",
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
  "~types": undefined as unknown as { readonly args: [params?: AgentExecutionListParams, options?: RequestOptions]; readonly result: PagePromise<T.AgentExecution> },
} as const satisfies Operation<[params?: AgentExecutionListParams, options?: RequestOptions], PagePromise<T.AgentExecution>, AgentExecutionListErrorCode>;

export type FetchPagedAgentTraceOutputGetParams = {
  id: string;
  /**
   * Page number (1-based). Selects page mode; mutually exclusive with after
   * and before.
   */
  page?: number;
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
   */
  total?: T.TotalMode;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
  /**
   * Items per page. Larger values are clamped and echoed as page_size.
   */
  limit?: number;
  turn_id?: string;
  /**
   * Include adds step summaries, knowledge summaries or credit totals.
   */
  include?: T.TraceInclude[];
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type FetchPagedAgentTraceOutputGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_EXECUTION_NOT_FOUND"
  | "AGENTIC_TURN_NOT_FOUND"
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
export const agentExecutionsTraceGet = {
  id: "agentic.agent_executions.trace.get",
  method: "GET",
  path: "/v1/agent-executions/{id}/trace",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "turn_id", name: "turn_id", in: "query", required: false, encoding: "scalar" },
    { member: "include", name: "include", in: "query", required: false, encoding: "repeated" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "trace"] },
  result: { kind: "resource", key: "trace" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_EXECUTION_NOT_FOUND",
    "AGENTIC_TURN_NOT_FOUND",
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
  "~types": undefined as unknown as { readonly args: [params: FetchPagedAgentTraceOutputGetParams, options?: RequestOptions]; readonly result: APIPromise<T.FetchPagedAgentTraceOutput> },
} as const satisfies Operation<[params: FetchPagedAgentTraceOutputGetParams, options?: RequestOptions], APIPromise<T.FetchPagedAgentTraceOutput>, FetchPagedAgentTraceOutputGetErrorCode>;

export type AgentInstructionGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_INSTRUCTION_NOT_FOUND"
  | "AGENTIC_INSTRUCTION_STALE"
  | "AGENTIC_KNOWLEDGE_CURATOR_DISABLED"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_STALE"
  | "AGENTIC_STAFF_DUTY_OCCUPIED"
  | "AGENTIC_STAFF_NAME_OCCUPIED"
  | "AGENTIC_STAFF_TUNER_DISABLED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentInstructionsGet = {
  id: "agentic.agent_instructions.get",
  method: "GET",
  path: "/v1/agent-instructions/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["instruction", "status"] },
  result: { kind: "resource", key: "instruction" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_INSTRUCTION_NOT_FOUND",
    "AGENTIC_INSTRUCTION_STALE",
    "AGENTIC_KNOWLEDGE_CURATOR_DISABLED",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_STALE",
    "AGENTIC_STAFF_DUTY_OCCUPIED",
    "AGENTIC_STAFF_NAME_OCCUPIED",
    "AGENTIC_STAFF_TUNER_DISABLED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.AgentInstruction> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.AgentInstruction>, AgentInstructionGetErrorCode>;

export type AgentInstructionListParams = {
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
  filter?: T.Group | null;
};
export type AgentInstructionListErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_INSTRUCTION_STALE"
  | "AGENTIC_KNOWLEDGE_CURATOR_DISABLED"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_STALE"
  | "AGENTIC_STAFF_DUTY_OCCUPIED"
  | "AGENTIC_STAFF_NAME_OCCUPIED"
  | "AGENTIC_STAFF_TUNER_DISABLED"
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
export const agentInstructionsList = {
  id: "agentic.agent_instructions.list",
  method: "GET",
  path: "/v1/agent-instructions",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["instructions", "status"] },
  result: { kind: "page", key: "instructions", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "instructions",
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
    "AGENTIC_INSTRUCTION_STALE",
    "AGENTIC_KNOWLEDGE_CURATOR_DISABLED",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_STALE",
    "AGENTIC_STAFF_DUTY_OCCUPIED",
    "AGENTIC_STAFF_NAME_OCCUPIED",
    "AGENTIC_STAFF_TUNER_DISABLED",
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
  "~types": undefined as unknown as { readonly args: [params?: AgentInstructionListParams, options?: RequestOptions]; readonly result: PagePromise<T.AgentInstruction> },
} as const satisfies Operation<[params?: AgentInstructionListParams, options?: RequestOptions], PagePromise<T.AgentInstruction>, AgentInstructionListErrorCode>;

export type AgentSessionListParams = {
  /**
   * Filter to sessions with a run associated with this contact.
   */
  contact_id?: string;
  /**
   * Filter to sessions with a run that used this agent binding.
   */
  binding_id?: string;
  /**
   * Kind defaults to live; only a system-tier caller may list simulations.
   */
  kind?: T.AgentExecutionKindParam;
  /**
   * Last activity time bounds. The standard selectors take precedence over the legacy names.
   */
  "last_activity_at[gte]"?: string;
  "last_activity_at[lt]"?: string;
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
  filter?: T.Group | null;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type AgentSessionListErrorCode =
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
export const agentSessionsList = {
  id: "agentic.agent_sessions.list",
  method: "GET",
  path: "/v1/agent-sessions",
  parameters: [
    { member: "contact_id", name: "contact_id", in: "query", required: false, encoding: "scalar" },
    { member: "binding_id", name: "binding_id", in: "query", required: false, encoding: "scalar" },
    { member: "kind", name: "kind", in: "query", required: false, encoding: "scalar" },
    { member: "last_activity_at[gte]", name: "last_activity_at[gte]", in: "query", required: false, encoding: "scalar" },
    { member: "last_activity_at[lt]", name: "last_activity_at[lt]", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["sessions", "status"] },
  result: { kind: "page", key: "sessions", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "sessions",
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
  "~types": undefined as unknown as { readonly args: [params?: AgentSessionListParams, options?: RequestOptions]; readonly result: PagePromise<T.AgentSession> },
} as const satisfies Operation<[params?: AgentSessionListParams, options?: RequestOptions], PagePromise<T.AgentSession>, AgentSessionListErrorCode>;

export type PublishedSimulationResultCancelTurnParams = {
  id: string;
  turn_id: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type PublishedSimulationResultCancelTurnErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_EVENT_POSITION_CONFLICT"
  | "AGENTIC_EXECUTION_NOT_FOUND"
  | "AGENTIC_TURN_NOT_FOUND"
  | "AGENTIC_TURN_TERMINAL"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const agentSimulationsCancelTurn = {
  id: "agentic.agent_simulations.cancel_turn",
  method: "POST",
  path: "/v1/agent-simulations/owned/{id}/turns/{turn_id}/stop",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "turn_id", name: "turn_id", in: "path", required: true, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "turn"] },
  result: { kind: "resource", key: "turn" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_EVENT_POSITION_CONFLICT",
    "AGENTIC_EXECUTION_NOT_FOUND",
    "AGENTIC_TURN_NOT_FOUND",
    "AGENTIC_TURN_TERMINAL",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: PublishedSimulationResultCancelTurnParams, options?: KeyedRequestOptions]; readonly result: APIPromise<T.PublishedSimulationTurn> },
} as const satisfies Operation<[params: PublishedSimulationResultCancelTurnParams, options?: KeyedRequestOptions], APIPromise<T.PublishedSimulationTurn>, PublishedSimulationResultCancelTurnErrorCode>;

export type PublishedSimulationResultGetParams = {
  id: string;
  turn_cursor?: string;
  turn_id?: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type PublishedSimulationResultGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_EXECUTION_NOT_FOUND"
  | "AGENTIC_TURN_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const agentSimulationsGet = {
  id: "agentic.agent_simulations.get",
  method: "GET",
  path: "/v1/agent-simulations/owned/{id}/result",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "turn_cursor", name: "turn_cursor", in: "query", required: false, encoding: "scalar" },
    { member: "turn_id", name: "turn_id", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["simulation", "status"] },
  result: { kind: "resource", key: "simulation" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_EXECUTION_NOT_FOUND",
    "AGENTIC_TURN_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: PublishedSimulationResultGetParams, options?: RequestOptions]; readonly result: APIPromise<T.PublishedSimulationResult> },
} as const satisfies Operation<[params: PublishedSimulationResultGetParams, options?: RequestOptions], APIPromise<T.PublishedSimulationResult>, PublishedSimulationResultGetErrorCode>;

export type PublishedSimulationResultListParams = {
  binding_id?: string;
  changeset_id?: string;
  run_group?: string;
  "create_at[gte]"?: string;
  "create_at[lt]"?: string;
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
export type PublishedSimulationResultListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentSimulationsList = {
  id: "agentic.agent_simulations.list",
  method: "GET",
  path: "/v1/agent-simulations/owned/runs",
  parameters: [
    { member: "binding_id", name: "binding_id", in: "query", required: false, encoding: "scalar" },
    { member: "changeset_id", name: "changeset_id", in: "query", required: false, encoding: "scalar" },
    { member: "run_group", name: "run_group", in: "query", required: false, encoding: "scalar" },
    { member: "create_at[gte]", name: "create_at[gte]", in: "query", required: false, encoding: "scalar" },
    { member: "create_at[lt]", name: "create_at[lt]", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["simulations", "status"] },
  result: { kind: "page", key: "simulations", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "simulations",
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
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: PublishedSimulationResultListParams, options?: RequestOptions]; readonly result: PagePromise<T.PublishedSimulationHistoryItem> },
} as const satisfies Operation<[params?: PublishedSimulationResultListParams, options?: RequestOptions], PagePromise<T.PublishedSimulationHistoryItem>, PublishedSimulationResultListErrorCode>;

export type PublishedSimulationResultSendParams = {
  /**
   * Seconds to wait for a result. Use 0 to return without waiting for the turn.
   */
  wait_seconds?: number;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.SendPublishedSimulationParam;
export type PublishedSimulationResultSendResponse = {
  /**
   * Identifier of the owned simulation execution.
   */
  execution_id: string;
  /**
   * Current state of the acknowledged turn.
   */
  turn: T.PublishedSimulationTurn;
};
export type PublishedSimulationResultSendErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_AGENT_NOT_FOUND"
  | "AGENTIC_BINDING_DISABLED"
  | "AGENTIC_BINDING_NOT_FOUND"
  | "AGENTIC_BUNDLE_UNAVAILABLE"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_PREVIEW_NOT_READY"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_DAILY_BUDGET_EXHAUSTED"
  | "AGENTIC_EXECUTION_CLOSED"
  | "AGENTIC_EXECUTION_CONFLICT"
  | "AGENTIC_EXECUTION_MISMATCH"
  | "AGENTIC_EXECUTION_NOT_FOUND"
  | "AGENTIC_EXECUTION_NOT_OPERATOR"
  | "AGENTIC_IDEMPOTENCY_CONFLICT"
  | "AGENTIC_IDEMPOTENCY_KEY_RESERVED"
  | "AGENTIC_INPUT_EMPTY"
  | "AGENTIC_INVOCATION_EXPIRED"
  | "AGENTIC_MEMBER_SIMULATION_REPLAY_REFUSED"
  | "AGENTIC_PRERELEASE_FORBIDDEN"
  | "AGENTIC_PROFILE_UNAVAILABLE"
  | "AGENTIC_SESSION_SOURCE_MISMATCH"
  | "AGENTIC_SESSION_SOURCE_RESERVED"
  | "AGENTIC_SIMULATION_ALLOWANCE_EXHAUSTED"
  | "AGENTIC_TRIGGER_NOT_ALLOWED"
  | "AGENTIC_TURN_NOT_FOUND"
  | "AGENTIC_VERSION_NOT_ADMITTED"
  | "AGENTIC_VERSION_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const agentSimulationsSend = {
  id: "agentic.agent_simulations.send",
  method: "POST",
  path: "/v1/agent-simulations/owned/{id}/send",
  positional: "id",
  parameters: [
    { member: "wait_seconds", name: "wait_seconds", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["execution_id", "status", "turn"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_AGENT_NOT_FOUND",
    "AGENTIC_BINDING_DISABLED",
    "AGENTIC_BINDING_NOT_FOUND",
    "AGENTIC_BUNDLE_UNAVAILABLE",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_PREVIEW_NOT_READY",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_DAILY_BUDGET_EXHAUSTED",
    "AGENTIC_EXECUTION_CLOSED",
    "AGENTIC_EXECUTION_CONFLICT",
    "AGENTIC_EXECUTION_MISMATCH",
    "AGENTIC_EXECUTION_NOT_FOUND",
    "AGENTIC_EXECUTION_NOT_OPERATOR",
    "AGENTIC_IDEMPOTENCY_CONFLICT",
    "AGENTIC_IDEMPOTENCY_KEY_RESERVED",
    "AGENTIC_INPUT_EMPTY",
    "AGENTIC_INVOCATION_EXPIRED",
    "AGENTIC_MEMBER_SIMULATION_REPLAY_REFUSED",
    "AGENTIC_PRERELEASE_FORBIDDEN",
    "AGENTIC_PROFILE_UNAVAILABLE",
    "AGENTIC_SESSION_SOURCE_MISMATCH",
    "AGENTIC_SESSION_SOURCE_RESERVED",
    "AGENTIC_SIMULATION_ALLOWANCE_EXHAUSTED",
    "AGENTIC_TRIGGER_NOT_ALLOWED",
    "AGENTIC_TURN_NOT_FOUND",
    "AGENTIC_VERSION_NOT_ADMITTED",
    "AGENTIC_VERSION_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: PublishedSimulationResultSendParams, options?: KeyedRequestOptions]; readonly result: APIPromise<PublishedSimulationResultSendResponse> },
} as const satisfies Operation<[id: string, params: PublishedSimulationResultSendParams, options?: KeyedRequestOptions], APIPromise<PublishedSimulationResultSendResponse>, PublishedSimulationResultSendErrorCode>;

export type PublishedSimulationResultStartParams = {
  /**
   * Seconds to wait for a result. Use 0 to return without waiting for the turn.
   */
  wait_seconds?: number;
} & T.StartPublishedSimulationParam;
export type PublishedSimulationResultStartResponse = {
  /**
   * Identifier of the owned simulation execution.
   */
  execution_id: string;
  /**
   * Current state of the acknowledged turn.
   */
  turn: T.PublishedSimulationTurn;
};
export type PublishedSimulationResultStartErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_AGENT_NOT_FOUND"
  | "AGENTIC_BINDING_DISABLED"
  | "AGENTIC_BINDING_NOT_FOUND"
  | "AGENTIC_BUNDLE_UNAVAILABLE"
  | "AGENTIC_CHANGESET_NOT_FOUND"
  | "AGENTIC_CHANGESET_PREVIEW_NOT_READY"
  | "AGENTIC_CHANGESET_REVISION_MISMATCH"
  | "AGENTIC_DAILY_BUDGET_EXHAUSTED"
  | "AGENTIC_EXECUTION_CLOSED"
  | "AGENTIC_EXECUTION_CONFLICT"
  | "AGENTIC_EXECUTION_MISMATCH"
  | "AGENTIC_EXECUTION_NOT_FOUND"
  | "AGENTIC_EXECUTION_NOT_OPERATOR"
  | "AGENTIC_IDEMPOTENCY_CONFLICT"
  | "AGENTIC_IDEMPOTENCY_KEY_RESERVED"
  | "AGENTIC_INPUT_EMPTY"
  | "AGENTIC_INVOCATION_EXPIRED"
  | "AGENTIC_MEMBER_SIMULATION_REPLAY_REFUSED"
  | "AGENTIC_PRERELEASE_FORBIDDEN"
  | "AGENTIC_PROFILE_UNAVAILABLE"
  | "AGENTIC_SESSION_SOURCE_MISMATCH"
  | "AGENTIC_SESSION_SOURCE_RESERVED"
  | "AGENTIC_SIMULATION_ALLOWANCE_EXHAUSTED"
  | "AGENTIC_SIMULATION_OUTLET_MISMATCH"
  | "AGENTIC_SIMULATION_OUTLET_REQUIRED"
  | "AGENTIC_TRIGGER_NOT_ALLOWED"
  | "AGENTIC_TURN_NOT_FOUND"
  | "AGENTIC_VERSION_NOT_ADMITTED"
  | "AGENTIC_VERSION_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const agentSimulationsStart = {
  id: "agentic.agent_simulations.start",
  method: "POST",
  path: "/v1/agent-simulations/owned/start",
  parameters: [
    { member: "wait_seconds", name: "wait_seconds", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["execution_id", "status", "turn"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_AGENT_NOT_FOUND",
    "AGENTIC_BINDING_DISABLED",
    "AGENTIC_BINDING_NOT_FOUND",
    "AGENTIC_BUNDLE_UNAVAILABLE",
    "AGENTIC_CHANGESET_NOT_FOUND",
    "AGENTIC_CHANGESET_PREVIEW_NOT_READY",
    "AGENTIC_CHANGESET_REVISION_MISMATCH",
    "AGENTIC_DAILY_BUDGET_EXHAUSTED",
    "AGENTIC_EXECUTION_CLOSED",
    "AGENTIC_EXECUTION_CONFLICT",
    "AGENTIC_EXECUTION_MISMATCH",
    "AGENTIC_EXECUTION_NOT_FOUND",
    "AGENTIC_EXECUTION_NOT_OPERATOR",
    "AGENTIC_IDEMPOTENCY_CONFLICT",
    "AGENTIC_IDEMPOTENCY_KEY_RESERVED",
    "AGENTIC_INPUT_EMPTY",
    "AGENTIC_INVOCATION_EXPIRED",
    "AGENTIC_MEMBER_SIMULATION_REPLAY_REFUSED",
    "AGENTIC_PRERELEASE_FORBIDDEN",
    "AGENTIC_PROFILE_UNAVAILABLE",
    "AGENTIC_SESSION_SOURCE_MISMATCH",
    "AGENTIC_SESSION_SOURCE_RESERVED",
    "AGENTIC_SIMULATION_ALLOWANCE_EXHAUSTED",
    "AGENTIC_SIMULATION_OUTLET_MISMATCH",
    "AGENTIC_SIMULATION_OUTLET_REQUIRED",
    "AGENTIC_TRIGGER_NOT_ALLOWED",
    "AGENTIC_TURN_NOT_FOUND",
    "AGENTIC_VERSION_NOT_ADMITTED",
    "AGENTIC_VERSION_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: PublishedSimulationResultStartParams, options?: KeyedRequestOptions]; readonly result: APIPromise<PublishedSimulationResultStartResponse> },
} as const satisfies Operation<[params: PublishedSimulationResultStartParams, options?: KeyedRequestOptions], APIPromise<PublishedSimulationResultStartResponse>, PublishedSimulationResultStartErrorCode>;

export type AgentLayerSkillGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_INSTRUCTION_STALE"
  | "AGENTIC_KNOWLEDGE_CURATOR_DISABLED"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_NOT_FOUND"
  | "AGENTIC_SKILL_STALE"
  | "AGENTIC_STAFF_DUTY_OCCUPIED"
  | "AGENTIC_STAFF_NAME_OCCUPIED"
  | "AGENTIC_STAFF_TUNER_DISABLED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentSkillsGet = {
  id: "agentic.agent_skills.get",
  method: "GET",
  path: "/v1/agent-skills/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["skill", "status"] },
  result: { kind: "resource", key: "skill" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_INSTRUCTION_STALE",
    "AGENTIC_KNOWLEDGE_CURATOR_DISABLED",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_NOT_FOUND",
    "AGENTIC_SKILL_STALE",
    "AGENTIC_STAFF_DUTY_OCCUPIED",
    "AGENTIC_STAFF_NAME_OCCUPIED",
    "AGENTIC_STAFF_TUNER_DISABLED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.AgentLayerSkill> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.AgentLayerSkill>, AgentLayerSkillGetErrorCode>;

export type AgentLayerSkillListParams = {
  scope?: T.AgentLayerScopeParam;
  agent_key?: string;
  staff_id?: string;
  /**
   * Free-text search query matched against searchable fields.
   */
  q?: string;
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
  filter?: T.Group | null;
};
export type AgentLayerSkillListErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_INSTRUCTION_STALE"
  | "AGENTIC_KNOWLEDGE_CURATOR_DISABLED"
  | "AGENTIC_SKILL_INVALID"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_STALE"
  | "AGENTIC_STAFF_DUTY_OCCUPIED"
  | "AGENTIC_STAFF_NAME_OCCUPIED"
  | "AGENTIC_STAFF_TUNER_DISABLED"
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
export const agentSkillsList = {
  id: "agentic.agent_skills.list",
  method: "GET",
  path: "/v1/agent-skills",
  parameters: [
    { member: "scope", name: "scope", in: "query", required: false, encoding: "scalar" },
    { member: "agent_key", name: "agent_key", in: "query", required: false, encoding: "scalar" },
    { member: "staff_id", name: "staff_id", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["skills", "status"] },
  result: { kind: "page", key: "skills", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "skills",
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
    "AGENTIC_INSTRUCTION_STALE",
    "AGENTIC_KNOWLEDGE_CURATOR_DISABLED",
    "AGENTIC_SKILL_INVALID",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_STALE",
    "AGENTIC_STAFF_DUTY_OCCUPIED",
    "AGENTIC_STAFF_NAME_OCCUPIED",
    "AGENTIC_STAFF_TUNER_DISABLED",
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
  "~types": undefined as unknown as { readonly args: [params?: AgentLayerSkillListParams, options?: RequestOptions]; readonly result: PagePromise<T.AgentLayerSkill> },
} as const satisfies Operation<[params?: AgentLayerSkillListParams, options?: RequestOptions], PagePromise<T.AgentLayerSkill>, AgentLayerSkillListErrorCode>;

export type AgentStepGetParams = {
  id: string;
  /**
   * Include accepts the legacy payloads selector. Content access controls display.
   */
  include?: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type AgentStepGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_EXECUTION_NOT_FOUND"
  | "AGENTIC_STEP_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const agentStepsGet = {
  id: "agentic.agent_steps.get",
  method: "GET",
  path: "/v1/agent-executions/{id}/steps/{step_id}",
  positional: "step_id",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "include", name: "include", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "step"] },
  result: { kind: "resource", key: "step" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_EXECUTION_NOT_FOUND",
    "AGENTIC_STEP_NOT_FOUND",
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
  "~types": undefined as unknown as { readonly args: [stepId: string, params: AgentStepGetParams, options?: RequestOptions]; readonly result: APIPromise<T.AgentStep> },
} as const satisfies Operation<[stepId: string, params: AgentStepGetParams, options?: RequestOptions], APIPromise<T.AgentStep>, AgentStepGetErrorCode>;

export type AgentStaffGetErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_INSTRUCTION_STALE"
  | "AGENTIC_KNOWLEDGE_CURATOR_DISABLED"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_STALE"
  | "AGENTIC_STAFF_DUTY_OCCUPIED"
  | "AGENTIC_STAFF_NAME_OCCUPIED"
  | "AGENTIC_STAFF_NOT_FOUND"
  | "AGENTIC_STAFF_TUNER_DISABLED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const aiStaffGet = {
  id: "agentic.ai_staff.get",
  method: "GET",
  path: "/v1/ai-staff/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["staff", "status"] },
  result: { kind: "resource", key: "staff" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_INSTRUCTION_STALE",
    "AGENTIC_KNOWLEDGE_CURATOR_DISABLED",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_STALE",
    "AGENTIC_STAFF_DUTY_OCCUPIED",
    "AGENTIC_STAFF_NAME_OCCUPIED",
    "AGENTIC_STAFF_NOT_FOUND",
    "AGENTIC_STAFF_TUNER_DISABLED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.AgentStaff> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.AgentStaff>, AgentStaffGetErrorCode>;

export type AgentStaffListParams = {
  /**
   * Filter by whether staff have a duty assignment. An assignment to a
   * disabled binding still matches on_duty=true, but the response reports
   * the staff member as off duty.
   */
  on_duty?: boolean | null;
  /**
   * Free-text search query matched against searchable fields.
   */
  q?: string;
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
  filter?: T.Group | null;
};
export type AgentStaffListErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_INSTRUCTION_STALE"
  | "AGENTIC_KNOWLEDGE_CURATOR_DISABLED"
  | "AGENTIC_SKILL_NAME_OCCUPIED"
  | "AGENTIC_SKILL_STALE"
  | "AGENTIC_STAFF_DUTY_OCCUPIED"
  | "AGENTIC_STAFF_NAME_OCCUPIED"
  | "AGENTIC_STAFF_TUNER_DISABLED"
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
export const aiStaffList = {
  id: "agentic.ai_staff.list",
  method: "GET",
  path: "/v1/ai-staff",
  parameters: [
    { member: "on_duty", name: "on_duty", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "filter", name: "filter", in: "query", required: false, encoding: "base64url-json" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["staff", "status"] },
  result: { kind: "page", key: "staff", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "staff",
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
    "AGENTIC_INSTRUCTION_STALE",
    "AGENTIC_KNOWLEDGE_CURATOR_DISABLED",
    "AGENTIC_SKILL_NAME_OCCUPIED",
    "AGENTIC_SKILL_STALE",
    "AGENTIC_STAFF_DUTY_OCCUPIED",
    "AGENTIC_STAFF_NAME_OCCUPIED",
    "AGENTIC_STAFF_TUNER_DISABLED",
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
  "~types": undefined as unknown as { readonly args: [params?: AgentStaffListParams, options?: RequestOptions]; readonly result: PagePromise<T.AgentStaff> },
} as const satisfies Operation<[params?: AgentStaffListParams, options?: RequestOptions], PagePromise<T.AgentStaff>, AgentStaffListErrorCode>;

export type KnowledgeEntryCreateParams = T.CreateKnowledgeEntryParam;
export type KnowledgeEntryCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type KnowledgeEntryCreateErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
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
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntriesCreate = {
  id: "agentic.knowledge_entries.create",
  method: "POST",
  path: "/v1/knowledge-entries",
  parameters: [],
  body: "required",
  success: { status: 201, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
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
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: KnowledgeEntryCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<KnowledgeEntryCreateResponse> },
} as const satisfies Operation<[params: KnowledgeEntryCreateParams, options?: KeyedRequestOptions], APIPromise<KnowledgeEntryCreateResponse>, KnowledgeEntryCreateErrorCode>;

export type KnowledgeEntryDeleteParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type KnowledgeEntryDeleteErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_TARGET_RESERVED"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntriesDelete = {
  id: "agentic.knowledge_entries.delete",
  method: "DELETE",
  path: "/v1/knowledge-entries/{id}",
  positional: "id",
  parameters: [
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
    "AGENTIC_CHANGESET_TARGET_RESERVED",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: KnowledgeEntryDeleteParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: KnowledgeEntryDeleteParams, options?: RequestOptions], APIPromise<void>, KnowledgeEntryDeleteErrorCode>;

export type KnowledgeEntryGetParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type KnowledgeEntryGetErrorCode =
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
export const knowledgeEntriesGet = {
  id: "agentic.knowledge_entries.get",
  method: "GET",
  path: "/v1/knowledge-entries/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["entry", "status"] },
  result: { kind: "resource", key: "entry" },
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
  "~types": undefined as unknown as { readonly args: [id: string, params?: KnowledgeEntryGetParams, options?: RequestOptions]; readonly result: APIPromise<T.KnowledgeEntry> },
} as const satisfies Operation<[id: string, params?: KnowledgeEntryGetParams, options?: RequestOptions], APIPromise<T.KnowledgeEntry>, KnowledgeEntryGetErrorCode>;

export type KnowledgeEntryListParams = {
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
   */
  total?: T.TotalMode;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
  /**
   * Free-text search query matched against searchable fields.
   */
  q?: string;
  group_id?: string | null;
  category?: T.KnowledgeKindParam;
  content_type?: T.KnowledgeContentTypeParam;
  state?: T.KnowledgeStatusParam;
  lang?: T.Language;
  topic_id?: string | null;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type KnowledgeEntryListErrorCode =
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
export const knowledgeEntriesList = {
  id: "agentic.knowledge_entries.list",
  method: "GET",
  path: "/v1/knowledge-entries",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "group_id", name: "group_id", in: "query", required: false, encoding: "scalar" },
    { member: "category", name: "category", in: "query", required: false, encoding: "scalar" },
    { member: "content_type", name: "content_type", in: "query", required: false, encoding: "scalar" },
    { member: "state", name: "state", in: "query", required: false, encoding: "scalar" },
    { member: "lang", name: "lang", in: "query", required: false, encoding: "scalar" },
    { member: "topic_id", name: "topic_id", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["entries", "status"] },
  result: { kind: "page", key: "entries", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "entries",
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
  "~types": undefined as unknown as { readonly args: [params?: KnowledgeEntryListParams, options?: RequestOptions]; readonly result: PagePromise<T.KnowledgeEntryBrief> },
} as const satisfies Operation<[params?: KnowledgeEntryListParams, options?: RequestOptions], PagePromise<T.KnowledgeEntryBrief>, KnowledgeEntryListErrorCode>;

export type KnowledgeEntryPublishResponse = {
  /**
   * Time the record was created.
   */
  create_at: string;
  /**
   * Entry that owns this record.
   */
  entry_id: string;
  /**
   * Classified failure if available.
   */
  error_code?: T.KnowledgePublicationError;
  /**
   * Unique identifier of the addressed resource.
   */
  id: string;
  /**
   * Publication lifecycle state.
   */
  publication_status: T.KnowledgePublicationStatus;
  /**
   * Immutable revision ID.
   */
  revision_id?: string;
  /**
   * Time the publication reached a terminal state.
   */
  settled_at?: string;
  /**
   * Time the record was last changed.
   */
  update_at: string;
};
export type KnowledgeEntryPublishErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_TARGET_RESERVED"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_DRAFT_STALE"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED"
  | "AGENTIC_KNOWLEDGE_PUBLISH_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_UNAVAILABLE"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "PRECONDITION_FAILED"
  | "PRECONDITION_REQUIRED"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntriesPublish = {
  id: "agentic.knowledge_entries.publish",
  method: "POST",
  path: "/v1/knowledge-entries/{id}/publish",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["create_at", "entry_id", "id", "publication_status", "status", "update_at"] },
  result: { kind: "object" },
  idempotency: "keyed",
  conditional: { read: "agentic.knowledge_entries.get" },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_TARGET_RESERVED",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_DRAFT_STALE",
    "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED",
    "AGENTIC_KNOWLEDGE_PUBLISH_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_UNAVAILABLE",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "PRECONDITION_FAILED",
    "PRECONDITION_REQUIRED",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: EmptyParams | undefined, options: ConditionalRequestOptions & KeyedRequestOptions]; readonly result: APIPromise<KnowledgeEntryPublishResponse> },
} as const satisfies Operation<[id: string, params: EmptyParams | undefined, options: ConditionalRequestOptions & KeyedRequestOptions], APIPromise<KnowledgeEntryPublishResponse>, KnowledgeEntryPublishErrorCode>;

export type KnowledgeEntryReindexResponse = {
  /**
   * Time the record was created.
   */
  create_at: string;
  /**
   * Entry that owns this record.
   */
  entry_id: string;
  /**
   * Classified failure if available.
   */
  error_code?: T.KnowledgePublicationError;
  /**
   * Unique identifier of the addressed resource.
   */
  id: string;
  /**
   * Publication lifecycle state.
   */
  publication_status: T.KnowledgePublicationStatus;
  /**
   * Immutable revision ID.
   */
  revision_id?: string;
  /**
   * Time the publication reached a terminal state.
   */
  settled_at?: string;
  /**
   * Time the record was last changed.
   */
  update_at: string;
};
export type KnowledgeEntryReindexErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_TARGET_RESERVED"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_DRAFT_STALE"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED"
  | "AGENTIC_KNOWLEDGE_PUBLISH_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_UNAVAILABLE"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntriesReindex = {
  id: "agentic.knowledge_entries.reindex",
  method: "POST",
  path: "/v1/knowledge-entries/{id}/reindex",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["create_at", "entry_id", "id", "publication_status", "status", "update_at"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_CHANGESET_TARGET_RESERVED",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_DRAFT_STALE",
    "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED",
    "AGENTIC_KNOWLEDGE_PUBLISH_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_UNAVAILABLE",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: KeyedRequestOptions]; readonly result: APIPromise<KnowledgeEntryReindexResponse> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: KeyedRequestOptions], APIPromise<KnowledgeEntryReindexResponse>, KnowledgeEntryReindexErrorCode>;

export type KnowledgeEntrySearchParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.SearchKnowledgeEntriesParam;
export type KnowledgeEntrySearchResponse = {
  /**
   * Whether the organization has an active searchable index.
   */
  is_available: boolean;
  /**
   * Published passages matching the query.
   */
  matches: T.KnowledgeEntryMatch[];
};
export type KnowledgeEntrySearchErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_KNOWLEDGE_DRAFT_STALE"
  | "AGENTIC_KNOWLEDGE_PUBLISH_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_UNAVAILABLE"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "IMPERSONATION_NOT_ALLOWED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntriesSearch = {
  id: "agentic.knowledge_entries.search",
  method: "POST",
  path: "/v1/knowledge-entries/search",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["is_available", "matches", "status"] },
  result: { kind: "object" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_KNOWLEDGE_DRAFT_STALE",
    "AGENTIC_KNOWLEDGE_PUBLISH_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_UNAVAILABLE",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "IMPERSONATION_NOT_ALLOWED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: KnowledgeEntrySearchParams, options?: RequestOptions]; readonly result: APIPromise<KnowledgeEntrySearchResponse> },
} as const satisfies Operation<[params: KnowledgeEntrySearchParams, options?: RequestOptions], APIPromise<KnowledgeEntrySearchResponse>, KnowledgeEntrySearchErrorCode>;

export type KnowledgeEntryUnpublishParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type KnowledgeEntryUnpublishErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_CHANGESET_TARGET_RESERVED"
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntriesUnpublish = {
  id: "agentic.knowledge_entries.unpublish",
  method: "POST",
  path: "/v1/knowledge-entries/{id}/unpublish",
  positional: "id",
  parameters: [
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
    "AGENTIC_CHANGESET_TARGET_RESERVED",
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: KnowledgeEntryUnpublishParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: KnowledgeEntryUnpublishParams, options?: RequestOptions], APIPromise<void>, KnowledgeEntryUnpublishErrorCode>;

export type KnowledgeEntryUpdateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.UpdateKnowledgeEntryParam;
export type KnowledgeEntryUpdateResponse = {
  /**
   * Strong revision token for If-Match on a draft write.
   */
  revision: string;
};
export type KnowledgeEntryUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "PRECONDITION_FAILED"
  | "PRECONDITION_REQUIRED"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntriesUpdate = {
  id: "agentic.knowledge_entries.update",
  method: "PATCH",
  path: "/v1/knowledge-entries/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["revision", "status"] },
  result: { kind: "object" },
  idempotency: "none",
  conditional: { read: "agentic.knowledge_entries.get" },
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "PRECONDITION_FAILED",
    "PRECONDITION_REQUIRED",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: KnowledgeEntryUpdateParams | undefined, options: ConditionalRequestOptions]; readonly result: APIPromise<KnowledgeEntryUpdateResponse> },
} as const satisfies Operation<[id: string, params: KnowledgeEntryUpdateParams | undefined, options: ConditionalRequestOptions], APIPromise<KnowledgeEntryUpdateResponse>, KnowledgeEntryUpdateErrorCode>;

export type KnowledgeEntryRevisionGetParams = {
  id: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type KnowledgeEntryRevisionGetErrorCode =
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
export const knowledgeEntryRevisionsGet = {
  id: "agentic.knowledge_entry_revisions.get",
  method: "GET",
  path: "/v1/knowledge-entries/{id}/revisions/{revision_id}",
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
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [revisionId: string, params: KnowledgeEntryRevisionGetParams, options?: RequestOptions]; readonly result: APIPromise<T.KnowledgeEntryRevision> },
} as const satisfies Operation<[revisionId: string, params: KnowledgeEntryRevisionGetParams, options?: RequestOptions], APIPromise<T.KnowledgeEntryRevision>, KnowledgeEntryRevisionGetErrorCode>;

export type KnowledgeEntryRevisionListParams = {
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
export type KnowledgeEntryRevisionListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntryRevisionsList = {
  id: "agentic.knowledge_entry_revisions.list",
  method: "GET",
  path: "/v1/knowledge-entries/{id}/revisions",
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
  success: { status: 200, body: "json", required: ["revisions", "status"] },
  result: { kind: "page", key: "revisions", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "revisions",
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
    "NOT_FOUND",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: KnowledgeEntryRevisionListParams, options?: RequestOptions]; readonly result: PagePromise<T.KnowledgeRevisionBrief> },
} as const satisfies Operation<[params: KnowledgeEntryRevisionListParams, options?: RequestOptions], PagePromise<T.KnowledgeRevisionBrief>, KnowledgeEntryRevisionListErrorCode>;

export type KnowledgeEntryRevisionRestoreParams = {
  id: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type KnowledgeEntryRevisionRestoreResponse = {
  /**
   * Strong revision token for If-Match on a draft write.
   */
  revision: string;
};
export type KnowledgeEntryRevisionRestoreErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeEntryRevisionsRestore = {
  id: "agentic.knowledge_entry_revisions.restore",
  method: "POST",
  path: "/v1/knowledge-entries/{id}/revisions/{revision_id}/restore",
  positional: "revision_id",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["revision", "status"] },
  result: { kind: "object" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [revisionId: string, params: KnowledgeEntryRevisionRestoreParams, options?: RequestOptions]; readonly result: APIPromise<KnowledgeEntryRevisionRestoreResponse> },
} as const satisfies Operation<[revisionId: string, params: KnowledgeEntryRevisionRestoreParams, options?: RequestOptions], APIPromise<KnowledgeEntryRevisionRestoreResponse>, KnowledgeEntryRevisionRestoreErrorCode>;

export type KnowledgeIndexSummaryGetParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type KnowledgeIndexSummaryGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeIndexGet = {
  id: "agentic.knowledge_index.get",
  method: "GET",
  path: "/v1/knowledge-index",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["index", "status"] },
  result: { kind: "resource", key: "index" },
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
  "~types": undefined as unknown as { readonly args: [params?: KnowledgeIndexSummaryGetParams, options?: RequestOptions]; readonly result: APIPromise<T.KnowledgeIndexSummary> },
} as const satisfies Operation<[params?: KnowledgeIndexSummaryGetParams, options?: RequestOptions], APIPromise<T.KnowledgeIndexSummary>, KnowledgeIndexSummaryGetErrorCode>;

export type KnowledgePublicationReceiptGetParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type KnowledgePublicationReceiptGetErrorCode =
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
export const knowledgePublicationsGet = {
  id: "agentic.knowledge_publications.get",
  method: "GET",
  path: "/v1/knowledge-publications/{id}",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["publication", "status"] },
  result: { kind: "resource", key: "publication" },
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
  "~types": undefined as unknown as { readonly args: [id: string, params?: KnowledgePublicationReceiptGetParams, options?: RequestOptions]; readonly result: APIPromise<T.KnowledgePublicationReceipt> },
} as const satisfies Operation<[id: string, params?: KnowledgePublicationReceiptGetParams, options?: RequestOptions], APIPromise<T.KnowledgePublicationReceipt>, KnowledgePublicationReceiptGetErrorCode>;

export type KnowledgePublicationReceiptListParams = {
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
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
export type KnowledgePublicationReceiptListErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgePublicationsList = {
  id: "agentic.knowledge_publications.list",
  method: "GET",
  path: "/v1/knowledge-entries/{id}/publications",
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
  success: { status: 200, body: "json", required: ["publications", "status"] },
  result: { kind: "page", key: "publications", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "publications",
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
    "NOT_FOUND",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: KnowledgePublicationReceiptListParams, options?: RequestOptions]; readonly result: PagePromise<T.KnowledgePublicationReceipt> },
} as const satisfies Operation<[params: KnowledgePublicationReceiptListParams, options?: RequestOptions], PagePromise<T.KnowledgePublicationReceipt>, KnowledgePublicationReceiptListErrorCode>;

export type KnowledgeTopicCreateParams = T.CreateKnowledgeTopicParam;
export type KnowledgeTopicCreateResponse = {
  /**
   * Identifier of the affected resource.
   */
  id: string;
};
export type KnowledgeTopicCreateErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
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
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeTopicsCreate = {
  id: "agentic.knowledge_topics.create",
  method: "POST",
  path: "/v1/knowledge-topics",
  parameters: [],
  body: "required",
  success: { status: 201, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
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
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: KnowledgeTopicCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<KnowledgeTopicCreateResponse> },
} as const satisfies Operation<[params: KnowledgeTopicCreateParams, options?: KeyedRequestOptions], APIPromise<KnowledgeTopicCreateResponse>, KnowledgeTopicCreateErrorCode>;

export type KnowledgeTopicDeleteErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "AGENTIC_KNOWLEDGE_TOPIC_IN_USE"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeTopicsDelete = {
  id: "agentic.knowledge_topics.delete",
  method: "DELETE",
  path: "/v1/knowledge-topics/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "AGENTIC_KNOWLEDGE_TOPIC_IN_USE",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<void>, KnowledgeTopicDeleteErrorCode>;

export type KnowledgeTopicGetErrorCode =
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
export const knowledgeTopicsGet = {
  id: "agentic.knowledge_topics.get",
  method: "GET",
  path: "/v1/knowledge-topics/{id}",
  positional: "id",
  parameters: [],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "topic"] },
  result: { kind: "resource", key: "topic" },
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
  "~types": undefined as unknown as { readonly args: [id: string, params?: EmptyParams, options?: RequestOptions]; readonly result: APIPromise<T.KnowledgeTopic> },
} as const satisfies Operation<[id: string, params?: EmptyParams, options?: RequestOptions], APIPromise<T.KnowledgeTopic>, KnowledgeTopicGetErrorCode>;

export type KnowledgeTopicListParams = {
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
   * Whether to count matching items. Defaults to exact in page mode and none in cursor mode.
   */
  total?: T.TotalMode;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
};
export type KnowledgeTopicListErrorCode =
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
export const knowledgeTopicsList = {
  id: "agentic.knowledge_topics.list",
  method: "GET",
  path: "/v1/knowledge-topics",
  parameters: [
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["status", "topics"] },
  result: { kind: "page", key: "topics", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "topics",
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
  "~types": undefined as unknown as { readonly args: [params?: KnowledgeTopicListParams, options?: RequestOptions]; readonly result: PagePromise<T.KnowledgeTopic> },
} as const satisfies Operation<[params?: KnowledgeTopicListParams, options?: RequestOptions], PagePromise<T.KnowledgeTopic>, KnowledgeTopicListErrorCode>;

export type KnowledgeTopicUpdateParams = T.UpdateKnowledgeTopicParam;
export type KnowledgeTopicUpdateErrorCode =
  | DelegatedAccessErrorCode
  | "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const knowledgeTopicsUpdate = {
  id: "agentic.knowledge_topics.update",
  method: "PATCH",
  path: "/v1/knowledge-topics/{id}",
  positional: "id",
  parameters: [],
  body: "required",
  success: { status: 204, body: "none", required: [] },
  result: { kind: "void" },
  idempotency: "none",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: KnowledgeTopicUpdateParams, options?: RequestOptions]; readonly result: APIPromise<void> },
} as const satisfies Operation<[id: string, params?: KnowledgeTopicUpdateParams, options?: RequestOptions], APIPromise<void>, KnowledgeTopicUpdateErrorCode>;
