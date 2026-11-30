export * from "./generated/crm/v1/types.js";
export type * from "./generated/crm/v1/operations.js";
export type { ProblemCode, ProblemDetails } from "./generated/crm/v1/errors.js";
export type { CRMFeedEntities, CRMFeedEntity } from "./crm-feed.js";

import type {
  ContactTagAssignmentAddErrorCode,
  ContactTagAssignmentAddParams,
  ContactTagAssignmentRemoveErrorCode,
  ContactTagAssignmentRemoveParams,
} from "./generated/crm/v1/operations.js";

/** @deprecated Use ContactTagAssignmentAddParams for contactTagAssignments.add. */
export type ContactTagAddParams = ContactTagAssignmentAddParams;
/** @deprecated Use ContactTagAssignmentAddErrorCode for contactTagAssignments.add. */
export type ContactTagAddErrorCode = ContactTagAssignmentAddErrorCode;
/** @deprecated Use ContactTagAssignmentRemoveParams for contactTagAssignments.remove. */
export type ContactTagRemoveParams = ContactTagAssignmentRemoveParams;
/** @deprecated Use ContactTagAssignmentRemoveErrorCode for contactTagAssignments.remove. */
export type ContactTagRemoveErrorCode = ContactTagAssignmentRemoveErrorCode;
