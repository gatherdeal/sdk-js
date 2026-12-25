// Generated from the GatherDeal public API contracts. Do not edit.

import type { ProblemInfo } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

/** Every problem code the operations of this API version declare. */
export const problems = {
  BAD_REQUEST: { status: 400, retryable: false },
  BATCH_REJECTED: { status: 422, retryable: false, details: { complete: ["boolean"] } },
  CLIENT_UPGRADE_REQUIRED: { status: 426, retryable: false, details: { client: ["string"], current_version: ["string"], min_version: ["string"] } },
  CONFIRMATION_REQUIRED: { status: 409, retryable: false, details: { findings: ["array"] } },
  CONFLICT: { status: 409, retryable: false },
  CRM_CONTACT_ACCOUNT_NAME_MISSING: { status: 422, retryable: false },
  CRM_CONTACT_CHILD_KIND_MISMATCH: { status: 422, retryable: false },
  CRM_CONTACT_EMAIL_OCCUPIED: { status: 409, retryable: false },
  CRM_CONTACT_EXPANSION_LIMIT: { status: 422, retryable: false, details: { expansion: ["string"], limit: ["number"] } },
  CRM_CONTACT_EXTERNAL_EVENT_CONFLICT: { status: 409, retryable: false },
  CRM_CONTACT_FIELD_ARCHIVED: { status: 422, retryable: false, details: { field_key: ["string"] } },
  CRM_CONTACT_FIELD_VALUE_OCCUPIED: { status: 409, retryable: false, details: { field_key: ["string"] } },
  CRM_CONTACT_IDENTIFIER_NOT_APPLICABLE: { status: 422, retryable: false, details: { identifier_type: ["string"], state: ["string"] } },
  CRM_CONTACT_LOG_NOT_FOUND: { status: 404, retryable: false },
  CRM_CONTACT_MASTER_OUTLET_MISSING: { status: 422, retryable: false },
  CRM_CONTACT_MERGED: { status: 409, retryable: false, details: { merged_into: ["string"] } },
  CRM_CONTACT_MERGE_ACCOUNT_CONFLICT: { status: 409, retryable: false },
  CRM_CONTACT_MERGE_ATTRIBUTE_CONFLICT: { status: 409, retryable: false, details: { attributes: ["array"] } },
  CRM_CONTACT_MERGE_HOLDS_VALUE: { status: 409, retryable: false, details: { count: ["number"], service: ["string"] } },
  CRM_CONTACT_MERGE_IDENTIFIER_CONFLICT: { status: 409, retryable: false, details: { types: ["array"] } },
  CRM_CONTACT_MERGE_IN_PROGRESS: { status: 409, retryable: false, details: { contact_id: ["string"] } },
  CRM_CONTACT_MERGE_KIND_MISMATCH: { status: 409, retryable: false },
  CRM_CONTACT_MERGE_OWN_CONTACT: { status: 409, retryable: false, details: { contact_id: ["string"] } },
  CRM_CONTACT_MERGE_PREVIEW_STALE: { status: 409, retryable: false },
  CRM_CONTACT_MERGE_PREVIEW_UNAVAILABLE: { status: 503, retryable: true, details: { service: ["string"] } },
  CRM_CONTACT_MERGE_RECORDS_STAY: { status: 409, retryable: false, details: { count: ["number"], service: ["string"] } },
  CRM_CONTACT_MERGE_SURVIVOR_NOT_LINKED: { status: 409, retryable: false },
  CRM_CONTACT_NOT_FOUND: { status: 404, retryable: false },
  CRM_CONTACT_OUTLET_REQUIRED: { status: 422, retryable: false },
  CRM_CONTACT_PHONE_NOT_FOUND: { status: 404, retryable: false },
  CRM_CONTACT_PHONE_OCCUPIED: { status: 409, retryable: false },
  CRM_CONTACT_PHONE_OCCUPIED_SHARE_AVAILABLE: { status: 409, retryable: false, details: { is_outlet_share_available: ["boolean"] } },
  CRM_CONTACT_REFERRAL_CIRCULAR: { status: 422, retryable: false },
  CRM_CONTACT_REFERRER_NOT_ALLOWED: { status: 422, retryable: false },
  CRM_CONTACT_TAG_ALREADY_EXISTS: { status: 409, retryable: false },
  CRM_CONTACT_TAG_GROUP_ALREADY_EXISTS: { status: 409, retryable: false },
  CRM_CONTACT_TAG_GROUP_ARCHIVED: { status: 409, retryable: false },
  CRM_CONTACT_TAG_GROUP_CONFLICT: { status: 422, retryable: false, details: { conflicting_contacts: ["number"] } },
  CRM_CONTACT_TAG_GROUP_NOT_FOUND: { status: 404, retryable: false },
  CRM_CONTACT_TAG_NOT_FOUND: { status: 404, retryable: false },
  CRM_CONTACT_VERIFIED_IMMUTABLE: { status: 422, retryable: false },
  CRM_DEAL_CONTACT_NOT_FOUND: { status: 404, retryable: false, details: {} },
  CRM_DEAL_CURRENCY_IMMUTABLE: { status: 422, retryable: false },
  CRM_DEAL_CURRENCY_INVALID: { status: 422, retryable: false },
  CRM_DEAL_OUTLET_REQUIRED: { status: 422, retryable: false, details: {} },
  CRM_FIELD_DEFINITION_LIMIT: { status: 422, retryable: false, details: { limit: ["number"] } },
  CRM_FIELD_DEFINITION_NOT_FOUND: { status: 404, retryable: false },
  CRM_FILE_NOT_FOUND: { status: 404, retryable: false, details: {} },
  CRM_LEAD_ALREADY_OWNED: { status: 409, retryable: false, details: { owner_id: ["string"] } },
  CRM_LEAD_CONTACT_NOT_PERSON: { status: 409, retryable: false },
  CRM_LEAD_CONTACT_NOT_VISIBLE: { status: 409, retryable: false },
  CRM_LEAD_HAS_DEAL: { status: 409, retryable: false },
  CRM_LEAD_NOT_FOUND: { status: 404, retryable: false },
  CRM_LEAD_NOT_QUALIFIED: { status: 409, retryable: false },
  CRM_LEAD_TRANSITION_INVALID: { status: 409, retryable: false, details: { from: ["string"], to: ["string"] } },
  CRM_LEAD_UNRESOLVED: { status: 409, retryable: false },
  CRM_RELATED_CONTACT_NOT_ALLOWED: { status: 403, retryable: false },
  CRM_SALES_PIPELINE_DEAL_CONTACT_ALREADY_EXISTS: { status: 409, retryable: false },
  CRM_SALES_PIPELINE_DEAL_NOT_FOUND: { status: 404, retryable: false },
  CRM_SALES_PIPELINE_NOT_FOUND: { status: 404, retryable: false },
  CRM_SALES_PIPELINE_STAGE_LIMIT: { status: 422, retryable: false, details: { expansion: ["string"], limit: ["number"] } },
  CRM_SALES_PIPELINE_STAGE_NOT_FOUND: { status: 404, retryable: false },
  CRM_SEGMENT_CRITERIA_NOT_AUTHORIZED: { status: 403, retryable: false },
  CRM_SEGMENT_INVALID: { status: 409, retryable: false },
  CRM_SEGMENT_KIND_MISMATCH: { status: 409, retryable: false },
  CRM_SEGMENT_LIMIT_REACHED: { status: 409, retryable: false, details: { limit: ["number"] } },
  CRM_SEGMENT_NOT_FOUND: { status: 404, retryable: false },
  CRM_SEGMENT_SNAPSHOT_NOT_FOUND: { status: 404, retryable: false },
  CRM_SEGMENT_SNAPSHOT_NOT_READY: { status: 409, retryable: false },
  CRM_TASK_INVALID_STATE: { status: 409, retryable: false },
  CRM_TASK_NOT_FOUND: { status: 404, retryable: false },
  [delegatedAccessCodes[0]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[1]]: { status: 401, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[2]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[3]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[4]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[5]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[6]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[7]]: { status: 401, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[8]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[9]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[10]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[11]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[12]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[13]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[14]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[15]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[16]]: { status: 401, retryable: false, details: { contract_version: ["number"] } },
  FEED_RESYNC_REQUIRED: { status: 410, retryable: false },
  FINDINGS_BLOCKED: { status: 409, retryable: false, details: { findings: ["array"] } },
  FORBIDDEN: { status: 403, retryable: false },
  IDEMPOTENCY_KEY_CONFLICT: { status: 409, retryable: false },
  IDEMPOTENCY_KEY_REQUIRED: { status: 400, retryable: false },
  INTERNAL_ERROR: { status: 500, retryable: false },
  NOT_FOUND: { status: 404, retryable: false },
  PAGINATION_CURSOR_INVALID: { status: 400, retryable: false, details: { reason: ["string"] } },
  PAGINATION_PARAMS_INVALID: { status: 400, retryable: false, details: { reason: ["string"] } },
  PRECONDITION_FAILED: { status: 412, retryable: false },
  PRECONDITION_REQUIRED: { status: 428, retryable: false },
  QUOTA_EXCEEDED: { status: 422, retryable: false, details: { limit: ["number"], quota: ["string"], requested: ["number"], used: ["number"] } },
  RATE_LIMITED: { status: 429, retryable: true, details: {} },
  UNAUTHORIZED: { status: 401, retryable: false },
  UNAVAILABLE: { status: 503, retryable: true },
  VALIDATION_FAILED: { status: 422, retryable: false },
} as const satisfies Readonly<Record<string, ProblemInfo>>;

export type ProblemCode = keyof typeof problems;

/** The details member of each problem code that carries details. */
export type ProblemDetails = {
  BATCH_REJECTED: T.BatchRejectedDetails;
  CLIENT_UPGRADE_REQUIRED: T.ClientUpgradeRequiredDetails;
  CRM_CONTACT_EXPANSION_LIMIT: T.ContactExpansionLimitDetails;
  CRM_CONTACT_FIELD_ARCHIVED: T.ContactFieldArchivedDetails;
  CRM_CONTACT_FIELD_VALUE_OCCUPIED: T.ContactFieldValueOccupiedDetails;
  CRM_CONTACT_IDENTIFIER_NOT_APPLICABLE: T.ContactIdentifierNotApplicableDetails;
  CRM_CONTACT_MERGED: T.ContactMergedDetails;
  CRM_CONTACT_MERGE_ATTRIBUTE_CONFLICT: T.ContactMergeAttributeConflictDetails;
  CRM_CONTACT_MERGE_HOLDS_VALUE: T.ContactMergeHoldingDetails;
  CRM_CONTACT_MERGE_IDENTIFIER_CONFLICT: T.ContactMergeIdentifierConflictDetails;
  CRM_CONTACT_MERGE_IN_PROGRESS: T.ContactMergeContactDetails;
  CRM_CONTACT_MERGE_OWN_CONTACT: T.ContactMergeContactDetails;
  CRM_CONTACT_MERGE_PREVIEW_UNAVAILABLE: T.ContactMergeUnavailableDetails;
  CRM_CONTACT_MERGE_RECORDS_STAY: T.ContactMergeHoldingDetails;
  CRM_CONTACT_PHONE_OCCUPIED_SHARE_AVAILABLE: T.ContactPhoneOccupiedShareAvailableDetails;
  CRM_CONTACT_TAG_GROUP_CONFLICT: T.ContactTagGroupConflictDetails;
  CRM_DEAL_CONTACT_NOT_FOUND: T.ReferenceNotFoundDetails;
  CRM_DEAL_OUTLET_REQUIRED: T.OutletRequiredDetails;
  CRM_FIELD_DEFINITION_LIMIT: T.FieldDefinitionLimitDetails;
  CRM_FILE_NOT_FOUND: T.ReferenceNotFoundDetails;
  CRM_LEAD_ALREADY_OWNED: T.LeadAlreadyOwnedDetails;
  CRM_LEAD_TRANSITION_INVALID: T.LeadTransitionInvalidDetails;
  CRM_SALES_PIPELINE_STAGE_LIMIT: T.SalesPipelineStageLimitDetails;
  CRM_SEGMENT_LIMIT_REACHED: T.SegmentLimitDetails;
  PAGINATION_CURSOR_INVALID: T.PaginationCursorInvalidDetails;
  PAGINATION_PARAMS_INVALID: T.PaginationParamsInvalidDetails;
  QUOTA_EXCEEDED: T.QuotaExceededDetails;
  RATE_LIMITED: T.RateLimitedDetails;
}
  & { [Code in typeof delegatedAccessCodes[0]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[1]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[2]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[3]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[4]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[5]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[6]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[7]]: T.DelegatedAccessInactiveDetails }
  & { [Code in typeof delegatedAccessCodes[8]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[9]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[10]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[11]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[12]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[13]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[14]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[15]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[16]]: T.DelegatedAccessUnsupportedDetails };
