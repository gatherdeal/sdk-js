export { default, GatherDeal } from "./client.js";
export type { ClientOptions } from "./client.js";
export { applyContactUpdated, applyDealUpdated } from "./crm-feed.js";
export { applyEntityPatch, FeedPatchMismatchError } from "./feed-patch.js";
export type { AppliedPatch, FeedPatchOp, FeedUpdatedData } from "./feed-patch.js";
export type { FeedOptions, SSEReconnectOptions } from "./feed.js";
export type { FeedHandlers } from "./generated/operation.js";
export {
  APIConnectionError,
  APIConnectionTimeoutError,
  APIError,
  APIUserAbortError,
  AuthenticationError,
  BadRequestError,
  ConflictError,
  GatherDealError,
  InternalServerError,
  InvalidResponseError,
  NotFoundError,
  OutcomeUnknownError,
  PermissionDeniedError,
  PreconditionFailedError,
  RateLimitError,
  UnprocessableEntityError,
  isAPIError,
} from "./errors.js";
export type { APIErrorInit, ErrorContext, ProblemRecord, Violation } from "./errors.js";
export type { BatchItemError, BatchRejection } from "./response.js";
export type { RequestOptions as CallOptions } from "./generated/operation.js";
export type {
  APIPromise,
  ConditionalRequestOptions,
  KeyedRequestOptions,
  Page,
  PagePromise,
  RequestOptions,
} from "./generated/operation.js";
