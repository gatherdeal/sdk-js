// Generated from the GatherDeal public API contracts. Do not edit.

import type { ProblemInfo } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

/** Every problem code the operations of this API version declare. */
export const problems = {
  APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED: { status: 409, retryable: false, details: { reason: ["string"] } },
  APPOINTMENT_ADMISSION_IN_PROGRESS: { status: 503, retryable: true },
  APPOINTMENT_ASSIGNED_PERFORMER_UNAVAILABLE: { status: 422, retryable: false, details: { label: ["string"] } },
  APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE: { status: 409, retryable: false, details: { reason: ["string"] } },
  APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED: { status: 409, retryable: false },
  APPOINTMENT_BOOKING_CONTACT_NOT_FOUND: { status: 422, retryable: false },
  APPOINTMENT_BOOKING_NOT_CANCELLABLE: { status: 422, retryable: false, details: {} },
  APPOINTMENT_BOOKING_NOT_FOUND: { status: 404, retryable: false },
  APPOINTMENT_BOOKING_REASON_CODE_REQUIRED: { status: 422, retryable: false },
  APPOINTMENT_BOOKING_RESCHEDULE_OFFERING_MISMATCH: { status: 422, retryable: false },
  APPOINTMENT_BOOKING_RESCHEDULE_SAME_SESSION: { status: 422, retryable: false },
  APPOINTMENT_BOOKING_SERIES_INCOMPATIBLE_PRICING: { status: 409, retryable: false },
  APPOINTMENT_BOOKING_SESSION_FULL: { status: 409, retryable: false },
  APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE: { status: 422, retryable: false },
  APPOINTMENT_BOOKING_TERMS_CHANGED: { status: 409, retryable: false, details: { price: ["object"] } },
  APPOINTMENT_CONTACT_MERGED: { status: 409, retryable: false, details: { merged_into: ["string"] } },
  APPOINTMENT_CONTACT_MERGE_UNRESOLVED: { status: 409, retryable: false },
  APPOINTMENT_CUSTOMER_ACTION_NOT_OFFERED: { status: 403, retryable: false, details: { action: ["string"] } },
  APPOINTMENT_CUSTOMER_UPCOMING_LIMIT: { status: 409, retryable: false, details: { limit: ["number"] } },
  APPOINTMENT_MAKEUP_ALREADY_USED: { status: 409, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_DISABLED: { status: 422, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_EXPIRED: { status: 409, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_GUEST_MISMATCH: { status: 422, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_INELIGIBLE: { status: 422, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_NOT_ALLOWED: { status: 422, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_NOT_MISSED: { status: 409, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_SAME_SERIES_REQUIRED: { status: 422, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_SESSION_MISMATCH: { status: 422, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_SINGLE_PLACE_REQUIRED: { status: 422, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_MAKEUP_SOURCE_NOT_FOUND: { status: 404, retryable: false, details: { pointer: ["string"] } },
  APPOINTMENT_NOT_ENDED: { status: 422, retryable: false },
  APPOINTMENT_OCCURRENCE_NOT_FOUND: { status: 404, retryable: false },
  APPOINTMENT_OFFERING_CATEGORY_NOT_FOUND: { status: 404, retryable: false },
  APPOINTMENT_OFFERING_NOT_FOUND: { status: 404, retryable: false },
  APPOINTMENT_OFFERING_TIMEZONE_INVALID: { status: 422, retryable: false },
  APPOINTMENT_PENDING_HOLD_EXPIRED: { status: 409, retryable: false },
  APPOINTMENT_PLACE_CLASS_REQUIRED: { status: 422, retryable: false, details: { place_classes: ["array"], pointer: ["string"] } },
  APPOINTMENT_PROVIDER_USER_NOT_STAFF: { status: 422, retryable: false },
  APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED: { status: 422, retryable: false, details: { reason: ["string"] } },
  APPOINTMENT_VERSION_CHANGED: { status: 409, retryable: false },
  APPOINTMENT_WAITLIST_FULL: { status: 409, retryable: false, details: {} },
  BAD_REQUEST: { status: 400, retryable: false },
  CLIENT_UPGRADE_REQUIRED: { status: 426, retryable: false, details: { client: ["string"], current_version: ["string"], min_version: ["string"] } },
  CONFIRMATION_REQUIRED: { status: 409, retryable: false, details: { findings: ["array"] } },
  CONFLICT: { status: 409, retryable: false },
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
  FEATURE_NOT_ENTITLED: { status: 403, retryable: false, details: { missing_features: ["array"] } },
  FINDINGS_BLOCKED: { status: 409, retryable: false, details: { findings: ["array"] } },
  FORBIDDEN: { status: 403, retryable: false },
  IDEMPOTENCY_KEY_CONFLICT: { status: 409, retryable: false },
  IDEMPOTENCY_KEY_REQUIRED: { status: 400, retryable: false },
  INTERNAL_ERROR: { status: 500, retryable: false },
  NOT_FOUND: { status: 404, retryable: false },
  PAGINATION_CURSOR_INVALID: { status: 400, retryable: false, details: { reason: ["string"] } },
  PAGINATION_PARAMS_INVALID: { status: 400, retryable: false, details: { reason: ["string"] } },
  RATE_LIMITED: { status: 429, retryable: true, details: {} },
  REVIEW_CHANGED: { status: 409, retryable: false },
  SCOPE_ERASED: { status: 410, retryable: false },
  UNAUTHORIZED: { status: 401, retryable: false },
  UNAVAILABLE: { status: 503, retryable: true },
  VALIDATION_FAILED: { status: 422, retryable: false },
} as const satisfies Readonly<Record<string, ProblemInfo>>;

export type ProblemCode = keyof typeof problems;

/** The details member of each problem code that carries details. */
export type ProblemDetails = {
  APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED: T.AdditionalStaffNotAllowedDetails;
  APPOINTMENT_ASSIGNED_PERFORMER_UNAVAILABLE: T.AssignedPerformerDetails;
  APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE: T.AvailabilitySlotUnavailableDetails;
  APPOINTMENT_BOOKING_NOT_CANCELLABLE: T.AdmissionRefusalDetails;
  APPOINTMENT_BOOKING_TERMS_CHANGED: T.AcceptedTermsOutput;
  APPOINTMENT_CONTACT_MERGED: T.ContactMergedDetails;
  APPOINTMENT_CUSTOMER_ACTION_NOT_OFFERED: T.CustomerActionDetails;
  APPOINTMENT_CUSTOMER_UPCOMING_LIMIT: T.CustomerUpcomingLimitDetails;
  APPOINTMENT_MAKEUP_ALREADY_USED: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_DISABLED: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_EXPIRED: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_GUEST_MISMATCH: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_INELIGIBLE: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_NOT_ALLOWED: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_NOT_MISSED: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_SAME_SERIES_REQUIRED: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_SESSION_MISMATCH: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_SINGLE_PLACE_REQUIRED: T.MakeupRefusalDetails;
  APPOINTMENT_MAKEUP_SOURCE_NOT_FOUND: T.MakeupRefusalDetails;
  APPOINTMENT_PLACE_CLASS_REQUIRED: T.PlaceClassRequiredDetails;
  APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED: T.UnassignedNotAllowedDetails;
  APPOINTMENT_WAITLIST_FULL: T.AdmissionRefusalDetails;
  CLIENT_UPGRADE_REQUIRED: T.ClientUpgradeRequiredDetails;
  FEATURE_NOT_ENTITLED: T.FeatureNotEntitledDetails;
  PAGINATION_CURSOR_INVALID: T.PaginationCursorInvalidDetails;
  PAGINATION_PARAMS_INVALID: T.PaginationParamsInvalidDetails;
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
