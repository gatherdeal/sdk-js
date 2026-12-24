// Generated from the GatherDeal public API contracts. Do not edit.

import type { ProblemInfo } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

/** Every problem code the operations of this API version declare. */
export const problems = {
  AGENTIC_AGENT_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_BINDING_DISABLED: { status: 409, retryable: false },
  AGENTIC_BINDING_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_BUNDLE_UNAVAILABLE: { status: 422, retryable: false },
  AGENTIC_CHANGESET_ITEM_KIND_UNSUPPORTED: { status: 422, retryable: false },
  AGENTIC_CHANGESET_ITEM_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_CHANGESET_LIMIT_REACHED: { status: 409, retryable: false },
  AGENTIC_CHANGESET_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_CHANGESET_NOT_OPEN: { status: 409, retryable: false },
  AGENTIC_CHANGESET_NOT_PUBLISHED: { status: 409, retryable: false },
  AGENTIC_CHANGESET_NOT_PUBLISHING: { status: 409, retryable: false },
  AGENTIC_CHANGESET_POLICY_CHECK_INCOMPLETE: { status: 503, retryable: true },
  AGENTIC_CHANGESET_PREVIEW_NOT_READY: { status: 409, retryable: false },
  AGENTIC_CHANGESET_REVISION_MISMATCH: { status: 409, retryable: false },
  AGENTIC_CHANGESET_STALE: { status: 409, retryable: false, details: { items: ["array"] } },
  AGENTIC_CHANGESET_TARGET_FORBIDDEN: { status: 403, retryable: false, details: { items: ["array"] } },
  AGENTIC_CHANGESET_TARGET_RESERVED: { status: 409, retryable: false },
  AGENTIC_DAILY_BUDGET_EXHAUSTED: { status: 422, retryable: false },
  AGENTIC_EVENT_POSITION_CONFLICT: { status: 409, retryable: false },
  AGENTIC_EXECUTION_CLOSED: { status: 409, retryable: false },
  AGENTIC_EXECUTION_CONFLICT: { status: 409, retryable: false },
  AGENTIC_EXECUTION_MISMATCH: { status: 409, retryable: false },
  AGENTIC_EXECUTION_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_EXECUTION_NOT_OPERATOR: { status: 422, retryable: false },
  AGENTIC_IDEMPOTENCY_CONFLICT: { status: 409, retryable: false },
  AGENTIC_IDEMPOTENCY_KEY_RESERVED: { status: 422, retryable: false },
  AGENTIC_INPUT_EMPTY: { status: 422, retryable: false },
  AGENTIC_INSTRUCTION_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_INSTRUCTION_STALE: { status: 409, retryable: false },
  AGENTIC_INVOCATION_EXPIRED: { status: 422, retryable: false },
  AGENTIC_KNOWLEDGE_CURATOR_DISABLED: { status: 409, retryable: false },
  AGENTIC_KNOWLEDGE_CUTOVER_IN_PROGRESS: { status: 503, retryable: true },
  AGENTIC_KNOWLEDGE_DRAFT_STALE: { status: 409, retryable: false },
  AGENTIC_KNOWLEDGE_PUBLICATION_IN_PROGRESS: { status: 409, retryable: false },
  AGENTIC_KNOWLEDGE_PUBLICATION_UNSETTLED: { status: 503, retryable: true },
  AGENTIC_KNOWLEDGE_PUBLISH_IN_PROGRESS: { status: 503, retryable: true },
  AGENTIC_KNOWLEDGE_TOPIC_IN_USE: { status: 409, retryable: false },
  AGENTIC_KNOWLEDGE_UNAVAILABLE: { status: 503, retryable: true },
  AGENTIC_LAYER_AGENT_UNKNOWN: { status: 404, retryable: false },
  AGENTIC_MEMBER_SIMULATION_REPLAY_REFUSED: { status: 403, retryable: false },
  AGENTIC_POLICY_CONFLICT: { status: 409, retryable: false, details: {} },
  AGENTIC_PRERELEASE_FORBIDDEN: { status: 422, retryable: false },
  AGENTIC_PROFILE_UNAVAILABLE: { status: 422, retryable: false },
  AGENTIC_SESSION_SOURCE_MISMATCH: { status: 422, retryable: false },
  AGENTIC_SESSION_SOURCE_RESERVED: { status: 422, retryable: false },
  AGENTIC_SIMULATION_ALLOWANCE_EXHAUSTED: { status: 429, retryable: false, details: { limit: ["number"], period: ["string"], reset_at: ["string"] } },
  AGENTIC_SIMULATION_OUTLET_MISMATCH: { status: 422, retryable: false },
  AGENTIC_SIMULATION_OUTLET_REQUIRED: { status: 422, retryable: false },
  AGENTIC_SKILL_INVALID: { status: 422, retryable: false, details: { problems: ["array"] } },
  AGENTIC_SKILL_NAME_OCCUPIED: { status: 409, retryable: false },
  AGENTIC_SKILL_NAME_RESERVED: { status: 409, retryable: false, details: { name: ["string"] } },
  AGENTIC_SKILL_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_SKILL_STALE: { status: 409, retryable: false },
  AGENTIC_STAFF_DUTY_OCCUPIED: { status: 409, retryable: false },
  AGENTIC_STAFF_NAME_OCCUPIED: { status: 409, retryable: false },
  AGENTIC_STAFF_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_STAFF_TUNER_DISABLED: { status: 409, retryable: false },
  AGENTIC_STEP_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_TRIGGER_NOT_ALLOWED: { status: 403, retryable: false },
  AGENTIC_TURN_NOT_FOUND: { status: 404, retryable: false },
  AGENTIC_TURN_TERMINAL: { status: 409, retryable: false },
  AGENTIC_VERSION_NOT_ADMITTED: { status: 422, retryable: false },
  AGENTIC_VERSION_NOT_FOUND: { status: 404, retryable: false },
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
  IDEMPOTENCY_KEY_CONFLICT: { status: 409, retryable: false },
  IDEMPOTENCY_KEY_REQUIRED: { status: 400, retryable: false },
  IMPERSONATION_NOT_ALLOWED: { status: 403, retryable: false },
  INTERNAL_ERROR: { status: 500, retryable: false },
  NOT_FOUND: { status: 404, retryable: false },
  PAGINATION_CURSOR_INVALID: { status: 400, retryable: false, details: { reason: ["string"] } },
  PAGINATION_PARAMS_INVALID: { status: 400, retryable: false, details: { reason: ["string"] } },
  PRECONDITION_FAILED: { status: 412, retryable: false },
  PRECONDITION_REQUIRED: { status: 428, retryable: false },
  RATE_LIMITED: { status: 429, retryable: true, details: {} },
  SCOPE_ERASED: { status: 410, retryable: false },
  UNAUTHORIZED: { status: 401, retryable: false },
  UNAVAILABLE: { status: 503, retryable: true },
  VALIDATION_FAILED: { status: 422, retryable: false },
} as const satisfies Readonly<Record<string, ProblemInfo>>;

export type ProblemCode = keyof typeof problems;

/** The details member of each problem code that carries details. */
export type ProblemDetails = {
  AGENTIC_CHANGESET_STALE: T.ChangesetTargetConflict;
  AGENTIC_CHANGESET_TARGET_FORBIDDEN: T.ChangesetTargetConflict;
  AGENTIC_POLICY_CONFLICT: T.AgentPolicyConflictDetails;
  AGENTIC_SIMULATION_ALLOWANCE_EXHAUSTED: T.SimulationAllowanceDetails;
  AGENTIC_SKILL_INVALID: T.AgentProblemsDetails;
  AGENTIC_SKILL_NAME_RESERVED: T.AgentSkillNameReservedDetails;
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
