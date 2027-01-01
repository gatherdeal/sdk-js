// Generated from the GatherDeal public API contracts. Do not edit.

import type { ProblemInfo } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

/** Every problem code the operations of this API version declare. */
export const problems = {
  BAD_REQUEST: { status: 400, retryable: false },
  CLIENT_UPGRADE_REQUIRED: { status: 426, retryable: false, details: { client: ["string"], current_version: ["string"], min_version: ["string"] } },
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
  FORBIDDEN: { status: 403, retryable: false },
  FORM_ANSWERS_INVALID: { status: 422, retryable: false, details: { violations: ["array"] } },
  FORM_DEADLINE_PASSED: { status: 409, retryable: false, details: { reason: ["string"] } },
  FORM_DEFINITION_NOT_FOUND: { status: 404, retryable: false, details: { definition_id: ["string"] } },
  FORM_FILE_NOT_ALLOWED: { status: 422, retryable: false, details: { reason: ["string"] } },
  FORM_FILE_UNAVAILABLE: { status: 404, retryable: false },
  FORM_RESPONSE_CAP_REACHED: { status: 409, retryable: false },
  FORM_RESPONSE_NOT_FOUND: { status: 404, retryable: false, details: { response_id: ["string"] } },
  FORM_REVISION_CONFLICT: { status: 409, retryable: false },
  FORM_REVISION_NOT_FOUND: { status: 404, retryable: false, details: { revision_id: ["string"] } },
  FORM_UPLOADS_PAUSED: { status: 409, retryable: false },
  IDEMPOTENCY_KEY_CONFLICT: { status: 409, retryable: false },
  IDEMPOTENCY_KEY_REQUIRED: { status: 400, retryable: false },
  INTERNAL_ERROR: { status: 500, retryable: false },
  NOT_FOUND: { status: 404, retryable: false },
  PAGINATION_CURSOR_INVALID: { status: 400, retryable: false, details: { reason: ["string"] } },
  PAGINATION_PARAMS_INVALID: { status: 400, retryable: false, details: { reason: ["string"] } },
  RATE_LIMITED: { status: 429, retryable: true, details: {} },
  SCOPE_ERASED: { status: 410, retryable: false },
  UNAUTHORIZED: { status: 401, retryable: false },
  UNAVAILABLE: { status: 503, retryable: true },
  VALIDATION_FAILED: { status: 422, retryable: false },
} as const satisfies Readonly<Record<string, ProblemInfo>>;

export type ProblemCode = keyof typeof problems;

/** The details member of each problem code that carries details. */
export type ProblemDetails = {
  CLIENT_UPGRADE_REQUIRED: T.ClientUpgradeRequiredDetails;
  FEATURE_NOT_ENTITLED: T.FeatureNotEntitledDetails;
  FORM_ANSWERS_INVALID: T.AnswersInvalidDetails;
  FORM_DEADLINE_PASSED: T.DeadlinePassedDetails;
  FORM_DEFINITION_NOT_FOUND: T.DefinitionNotFoundDetails;
  FORM_FILE_NOT_ALLOWED: T.FileNotAllowedDetails;
  FORM_RESPONSE_NOT_FOUND: T.ResponseNotFoundDetails;
  FORM_REVISION_NOT_FOUND: T.RevisionNotFoundDetails;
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
