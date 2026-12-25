// Generated from the GatherDeal public API contracts. Do not edit.

import type { ProblemInfo } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

/** Every problem code the operations of this API version declare. */
export const problems = {
  BAD_REQUEST: { status: 400, retryable: false },
  CONFLICT: { status: 409, retryable: false },
  [delegatedAccessCodes[1]]: { status: 401, retryable: false, details: { reason: ["string"] } },
  [delegatedAccessCodes[14]]: { status: 403, retryable: false, details: { reason: ["string"] } },
  FORBIDDEN: { status: 403, retryable: false },
  FORM_ANSWERS_INVALID: { status: 422, retryable: false, details: { violations: ["array"] } },
  FORM_DEADLINE_PASSED: { status: 409, retryable: false, details: { reason: ["string"] } },
  FORM_RESPONSE_CAP_REACHED: { status: 409, retryable: false },
  FORM_REVISION_CONFLICT: { status: 409, retryable: false },
  IDEMPOTENCY_KEY_CONFLICT: { status: 409, retryable: false },
  IDEMPOTENCY_KEY_REQUIRED: { status: 400, retryable: false },
  INTERNAL_ERROR: { status: 500, retryable: false },
  NOT_FOUND: { status: 404, retryable: false },
  RATE_LIMITED: { status: 429, retryable: true, details: {} },
  SCOPE_ERASED: { status: 410, retryable: false },
  UNAUTHORIZED: { status: 401, retryable: false },
  UNAVAILABLE: { status: 503, retryable: true },
  VALIDATION_FAILED: { status: 422, retryable: false },
} as const satisfies Readonly<Record<string, ProblemInfo>>;

export type ProblemCode = keyof typeof problems;

/** The details member of each problem code that carries details. */
export type ProblemDetails = {
  FORM_ANSWERS_INVALID: T.AnswersInvalidDetails;
  FORM_DEADLINE_PASSED: T.DeadlinePassedDetails;
  RATE_LIMITED: T.RateLimitedDetails;
}
  & { [Code in typeof delegatedAccessCodes[1]]: T.DelegatedAccessDeniedDetails }
  & { [Code in typeof delegatedAccessCodes[14]]: T.DelegatedAccessDeniedDetails };
