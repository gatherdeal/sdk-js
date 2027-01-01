// Generated from the GatherDeal public API contracts. Do not edit.

import type { APIErrorShape, APIPromise, DelegatedAccessErrorCode, KeyedRequestOptions, Operation, PagePromise, RequestOptions } from "../../operation.js";
import { delegatedAccessCodes } from "../../operation.js";
import type * as T from "./types.js";

export type AvailabilityGetParams = {
  /**
   * Contact id of the customer who would attend. Only with it are overlaps with that customer's
   * other bookings checked, as the settings say. Needs permission to read or write bookings.
   */
  attendee_id?: string;
  /**
   * Service to find times for.
   */
  offering_id: string;
  /**
   * First date to search, in the time zone of the service.
   */
  from_date: string;
  /**
   * Last date to search, included. At most 60 dates from from_date to until_date.
   */
  until_date: string;
  /**
   * Length of the appointment in minutes. It must be a length the service allows; for a scheduled
   * service only sessions of exactly this length are returned.
   */
  duration_minutes: number;
  /**
   * Number of places (people) to book. Outside the service party_min to party_max the list is empty.
   */
  place_count: number;
  /**
   * Most times to return, 1 to 1000; 100 when absent. A longer result is cut off without a next
   * page: search fewer dates.
   */
  limit?: number | null;
  /**
   * Staff, room or equipment already chosen, at most one per requirement, each as
   * requirement_id:resource_id. Only times with these are returned. Only for on_demand services.
   */
  choices?: string[] | null;
  /**
   * Staff to serve beside the main one of a new booking of an on_demand service: only times when all
   * are free for their part. Each is a resource id (see resources); for one who takes over, the id, a
   * colon and the minutes from the start, for example id:30. At most 9. Needs permission to write
   * bookings.
   */
  additional_staff?: string[] | null;
  /**
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type AvailabilityGetErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED"
  | "APPOINTMENT_BOOKING_NOT_CANCELLABLE"
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "APPOINTMENT_BOOKING_RESCHEDULE_OFFERING_MISMATCH"
  | "APPOINTMENT_BOOKING_SERIES_INCOMPATIBLE_PRICING"
  | "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE"
  | "APPOINTMENT_OCCURRENCE_NOT_FOUND"
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "APPOINTMENT_PENDING_HOLD_EXPIRED"
  | "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED"
  | "APPOINTMENT_VERSION_CHANGED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const availabilityGet = {
  id: "appointment.availability.get",
  method: "GET",
  path: "/v1/availability",
  parameters: [
    { member: "attendee_id", name: "attendee_id", in: "query", required: false, encoding: "scalar" },
    { member: "offering_id", name: "offering_id", in: "query", required: true, encoding: "scalar" },
    { member: "from_date", name: "from_date", in: "query", required: true, encoding: "scalar" },
    { member: "until_date", name: "until_date", in: "query", required: true, encoding: "scalar" },
    { member: "duration_minutes", name: "duration_minutes", in: "query", required: true, encoding: "scalar" },
    { member: "place_count", name: "place_count", in: "query", required: true, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "choices", name: "choices", in: "query", required: false, encoding: "repeated" },
    { member: "additional_staff", name: "additional_staff", in: "query", required: false, encoding: "repeated" },
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["availability", "status"] },
  result: { kind: "resource", key: "availability" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED",
    "APPOINTMENT_BOOKING_NOT_CANCELLABLE",
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "APPOINTMENT_BOOKING_RESCHEDULE_OFFERING_MISMATCH",
    "APPOINTMENT_BOOKING_SERIES_INCOMPATIBLE_PRICING",
    "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE",
    "APPOINTMENT_OCCURRENCE_NOT_FOUND",
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "APPOINTMENT_PENDING_HOLD_EXPIRED",
    "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED",
    "APPOINTMENT_VERSION_CHANGED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: AvailabilityGetParams, options?: RequestOptions]; readonly result: APIPromise<T.Availability> },
} as const satisfies Operation<[params: AvailabilityGetParams, options?: RequestOptions], APIPromise<T.Availability>, AvailabilityGetErrorCode>;

export type BookingCancelParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.CancelBookingRequest;
export type BookingCancelResponse = {
  /**
   * Id of the record that was written.
   */
  id: string;
};
export type BookingCancelErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_ADMISSION_IN_PROGRESS"
  | "APPOINTMENT_BOOKING_NOT_CANCELLABLE"
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "APPOINTMENT_BOOKING_REASON_CODE_REQUIRED"
  | "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE"
  | "APPOINTMENT_VERSION_CHANGED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFIRMATION_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FINDINGS_BLOCKED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "REVIEW_CHANGED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsCancel = {
  id: "appointment.bookings.cancel",
  method: "POST",
  path: "/v1/bookings/{id}/cancel",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_ADMISSION_IN_PROGRESS",
    "APPOINTMENT_BOOKING_NOT_CANCELLABLE",
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "APPOINTMENT_BOOKING_REASON_CODE_REQUIRED",
    "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE",
    "APPOINTMENT_VERSION_CHANGED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFIRMATION_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FINDINGS_BLOCKED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "REVIEW_CHANGED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: BookingCancelParams, options?: KeyedRequestOptions]; readonly result: APIPromise<BookingCancelResponse>; readonly findings: BookingCancelFindingsDetails },
} as const satisfies Operation<[id: string, params: BookingCancelParams, options?: KeyedRequestOptions], APIPromise<BookingCancelResponse>, BookingCancelErrorCode>;

/** A finding appointment.bookings.cancel reports in CONFIRMATION_REQUIRED and FINDINGS_BLOCKED, discriminated by code. */
export type BookingCancelFinding = T.CancelBookingFinding;
/** The details of appointment.bookings.cancel's CONFIRMATION_REQUIRED and FINDINGS_BLOCKED. */
export interface BookingCancelFindingsDetails {
  findings: BookingCancelFinding[];
}
const bookingsCancelFindingCodes: ReadonlySet<unknown> = new Set(["APPOINTMENT_CANCEL_CUTOFF"]);
/** Narrows error to appointment.bookings.cancel's CONFIRMATION_REQUIRED or FINDINGS_BLOCKED whose findings are a non-empty list of declared variants. */
export function isBookingCancelFindingsError(error: unknown): error is APIErrorShape<"CONFIRMATION_REQUIRED" | "FINDINGS_BLOCKED", BookingCancelFindingsDetails> {
  if (!(error instanceof Error) || !("code" in error) || !("details" in error)) return false;
  if (error.code !== "CONFIRMATION_REQUIRED" && error.code !== "FINDINGS_BLOCKED") return false;
  const details = error.details;
  if (typeof details !== "object" || details === null || !("findings" in details) || !Array.isArray(details.findings) || details.findings.length === 0) return false;
  return details.findings.every((f: unknown) => typeof f === "object" && f !== null && "code" in f && bookingsCancelFindingCodes.has(f.code));
}

export type BookingCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.CreateBookingRequest;
export type BookingCreateResponse = {
  /**
   * Id of the record that was written.
   */
  id: string;
  /**
   * The notify-level findings of the operation; always present, empty when none.
   */
  warnings: T.CreateBookingWarning[];
};
export type BookingCreateErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_ADMISSION_IN_PROGRESS"
  | "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE"
  | "APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED"
  | "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND"
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "APPOINTMENT_BOOKING_SESSION_FULL"
  | "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE"
  | "APPOINTMENT_BOOKING_TERMS_CHANGED"
  | "APPOINTMENT_CONTACT_MERGED"
  | "APPOINTMENT_CONTACT_MERGE_UNRESOLVED"
  | "APPOINTMENT_MAKEUP_ALREADY_USED"
  | "APPOINTMENT_MAKEUP_DISABLED"
  | "APPOINTMENT_MAKEUP_EXPIRED"
  | "APPOINTMENT_MAKEUP_GUEST_MISMATCH"
  | "APPOINTMENT_MAKEUP_INELIGIBLE"
  | "APPOINTMENT_MAKEUP_NOT_ALLOWED"
  | "APPOINTMENT_MAKEUP_NOT_MISSED"
  | "APPOINTMENT_MAKEUP_SAME_SERIES_REQUIRED"
  | "APPOINTMENT_MAKEUP_SESSION_MISMATCH"
  | "APPOINTMENT_MAKEUP_SINGLE_PLACE_REQUIRED"
  | "APPOINTMENT_MAKEUP_SOURCE_NOT_FOUND"
  | "APPOINTMENT_OCCURRENCE_NOT_FOUND"
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "APPOINTMENT_PLACE_CLASS_REQUIRED"
  | "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED"
  | "APPOINTMENT_WAITLIST_FULL"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFIRMATION_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FINDINGS_BLOCKED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "REVIEW_CHANGED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsCreate = {
  id: "appointment.bookings.create",
  method: "POST",
  path: "/v1/bookings",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 201, body: "json", required: ["id", "status", "warnings"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_ADMISSION_IN_PROGRESS",
    "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE",
    "APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED",
    "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND",
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "APPOINTMENT_BOOKING_SESSION_FULL",
    "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE",
    "APPOINTMENT_BOOKING_TERMS_CHANGED",
    "APPOINTMENT_CONTACT_MERGED",
    "APPOINTMENT_CONTACT_MERGE_UNRESOLVED",
    "APPOINTMENT_MAKEUP_ALREADY_USED",
    "APPOINTMENT_MAKEUP_DISABLED",
    "APPOINTMENT_MAKEUP_EXPIRED",
    "APPOINTMENT_MAKEUP_GUEST_MISMATCH",
    "APPOINTMENT_MAKEUP_INELIGIBLE",
    "APPOINTMENT_MAKEUP_NOT_ALLOWED",
    "APPOINTMENT_MAKEUP_NOT_MISSED",
    "APPOINTMENT_MAKEUP_SAME_SERIES_REQUIRED",
    "APPOINTMENT_MAKEUP_SESSION_MISMATCH",
    "APPOINTMENT_MAKEUP_SINGLE_PLACE_REQUIRED",
    "APPOINTMENT_MAKEUP_SOURCE_NOT_FOUND",
    "APPOINTMENT_OCCURRENCE_NOT_FOUND",
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "APPOINTMENT_PLACE_CLASS_REQUIRED",
    "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED",
    "APPOINTMENT_WAITLIST_FULL",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFIRMATION_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FINDINGS_BLOCKED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "REVIEW_CHANGED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: BookingCreateParams, options?: KeyedRequestOptions]; readonly result: APIPromise<BookingCreateResponse>; readonly findings: BookingCreateFindingsDetails },
} as const satisfies Operation<[params: BookingCreateParams, options?: KeyedRequestOptions], APIPromise<BookingCreateResponse>, BookingCreateErrorCode>;

/** A finding appointment.bookings.create reports in CONFIRMATION_REQUIRED and FINDINGS_BLOCKED, discriminated by code. */
export type BookingCreateFinding = T.CreateBookingFinding;
/** The details of appointment.bookings.create's CONFIRMATION_REQUIRED and FINDINGS_BLOCKED. */
export interface BookingCreateFindingsDetails {
  findings: BookingCreateFinding[];
}
const bookingsCreateFindingCodes: ReadonlySet<unknown> = new Set(["APPOINTMENT_CLOSED_EXCEPTION", "APPOINTMENT_CUSTOMER_OVERLAP", "APPOINTMENT_HORIZON", "APPOINTMENT_LEAD", "APPOINTMENT_OFF_GRID", "APPOINTMENT_OUTSIDE_HOURS", "APPOINTMENT_PERSON_OVERLAP", "APPOINTMENT_SPACE_CAPACITY", "APPOINTMENT_STAFF_CAPACITY"]);
/** Narrows error to appointment.bookings.create's CONFIRMATION_REQUIRED or FINDINGS_BLOCKED whose findings are a non-empty list of declared variants. */
export function isBookingCreateFindingsError(error: unknown): error is APIErrorShape<"CONFIRMATION_REQUIRED" | "FINDINGS_BLOCKED", BookingCreateFindingsDetails> {
  if (!(error instanceof Error) || !("code" in error) || !("details" in error)) return false;
  if (error.code !== "CONFIRMATION_REQUIRED" && error.code !== "FINDINGS_BLOCKED") return false;
  const details = error.details;
  if (typeof details !== "object" || details === null || !("findings" in details) || !Array.isArray(details.findings) || details.findings.length === 0) return false;
  return details.findings.every((f: unknown) => typeof f === "object" && f !== null && "code" in f && bookingsCreateFindingCodes.has(f.code));
}

export type BookingGetParams = {
  /**
   * Adds allocations: the staff, rooms and equipment of the booking, with their names. Needs no further permission.
   */
  with_allocations?: boolean;
  /**
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type BookingGetErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsGet = {
  id: "appointment.bookings.get",
  method: "GET",
  path: "/v1/bookings/{id}",
  positional: "id",
  parameters: [
    { member: "with_allocations", name: "with_allocations", in: "query", required: false, encoding: "scalar" },
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["booking", "status"] },
  result: { kind: "resource", key: "booking" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: BookingGetParams, options?: RequestOptions]; readonly result: APIPromise<T.Booking> },
} as const satisfies Operation<[id: string, params?: BookingGetParams, options?: RequestOptions], APIPromise<T.Booking>, BookingGetErrorCode>;

export type BookingListParams = {
  /**
   * Adds allocations: the staff, rooms and equipment of each booking, with their names. Needs no further permission.
   */
  with_allocations?: boolean;
  /**
   * Only bookings that start at or after this time.
   */
  start_at?: string | null;
  /**
   * Only bookings that start at or before this time. It looks at the start, not the end.
   */
  end_at?: string | null;
  /**
   * Only bookings that this staff member, room or equipment serves, or served last for a closed one.
   */
  resource_id?: string;
  /**
   * Only bookings of this service.
   */
  offering_id?: string;
  /**
   * Only bookings where this contact booked or is the person the booking is for.
   */
  party_contact_id?: string;
  /**
   * Comma-separated sort fields, e.g. "name" or "-create_at,name". Each field
   * sorts ascending unless prefixed with "-" for descending.
   */
  sort?: string;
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
   * Only bookings made by this contact.
   */
  contact_id?: string;
  /**
   * Only bookings on this session or private time slot.
   */
  occurrence_id?: string;
  /**
   * Only bookings of this course or repeat booking.
   */
  series_id?: string;
  /**
   * Only bookings with one of these statuses. Voided bookings are left out unless asked for here.
   */
  status?: T.BookingStatusParam[] | null;
  /**
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type BookingListErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "PAGINATION_CURSOR_INVALID"
  | "PAGINATION_PARAMS_INVALID"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsList = {
  id: "appointment.bookings.list",
  method: "GET",
  path: "/v1/bookings",
  parameters: [
    { member: "with_allocations", name: "with_allocations", in: "query", required: false, encoding: "scalar" },
    { member: "start_at", name: "start_at", in: "query", required: false, encoding: "scalar" },
    { member: "end_at", name: "end_at", in: "query", required: false, encoding: "scalar" },
    { member: "resource_id", name: "resource_id", in: "query", required: false, encoding: "scalar" },
    { member: "offering_id", name: "offering_id", in: "query", required: false, encoding: "scalar" },
    { member: "party_contact_id", name: "party_contact_id", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "contact_id", name: "contact_id", in: "query", required: false, encoding: "scalar" },
    { member: "occurrence_id", name: "occurrence_id", in: "query", required: false, encoding: "scalar" },
    { member: "series_id", name: "series_id", in: "query", required: false, encoding: "scalar" },
    { member: "status", name: "status", in: "query", required: false, encoding: "repeated" },
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["bookings", "status"] },
  result: { kind: "page", key: "bookings", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "bookings",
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
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "PAGINATION_CURSOR_INVALID",
    "PAGINATION_PARAMS_INVALID",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: BookingListParams, options?: RequestOptions]; readonly result: PagePromise<T.Booking> },
} as const satisfies Operation<[params?: BookingListParams, options?: RequestOptions], PagePromise<T.Booking>, BookingListErrorCode>;

export type BookingPreviewCancelParams = {
  /**
   * Id of the booking.
   */
  id: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.PreviewCancelBookingParam;
export type BookingPreviewCancelResponse = {
  /**
   * Rules that the write breaks, with how each one is enforced.
   */
  findings?: T.BookingFinding[];
  /**
   * Display names of the ids in review, seat types included.
   */
  labels: T.ReviewLabel[];
  /**
   * The facts of what the cancellation does.
   */
  review: T.CancelBookingReview;
  /**
   * The price and cancellation cut-off the booking has afterwards.
   */
  terms: T.AcceptedTermsOutput;
  /**
   * Inputs to add to the caller's own to do what review shows.
   */
  write_inputs: T.CancelWriteInputs;
};
export type BookingPreviewCancelErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_BOOKING_NOT_CANCELLABLE"
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "APPOINTMENT_BOOKING_REASON_CODE_REQUIRED"
  | "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE"
  | "APPOINTMENT_OCCURRENCE_NOT_FOUND"
  | "APPOINTMENT_VERSION_CHANGED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsPreviewCancel = {
  id: "appointment.bookings.preview_cancel",
  method: "POST",
  path: "/v1/bookings/{id}/cancel/preview",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["labels", "review", "status", "terms", "write_inputs"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_BOOKING_NOT_CANCELLABLE",
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "APPOINTMENT_BOOKING_REASON_CODE_REQUIRED",
    "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE",
    "APPOINTMENT_OCCURRENCE_NOT_FOUND",
    "APPOINTMENT_VERSION_CHANGED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: BookingPreviewCancelParams, options?: RequestOptions]; readonly result: APIPromise<BookingPreviewCancelResponse> },
} as const satisfies Operation<[params: BookingPreviewCancelParams, options?: RequestOptions], APIPromise<BookingPreviewCancelResponse>, BookingPreviewCancelErrorCode>;

export type BookingPreviewCreateParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.PreviewBookingParam;
export type BookingPreviewCreateResponse = {
  /**
   * Rules that the write breaks, with how each one is enforced.
   */
  findings?: T.BookingFinding[];
  /**
   * Display names of the ids in review, seat types included.
   */
  labels: T.ReviewLabel[];
  /**
   * The facts of what creating the booking does.
   */
  review: T.CreateBookingReview;
  /**
   * The price and cancellation cut-off the booking has afterwards.
   */
  terms: T.AcceptedTermsOutput;
  /**
   * Inputs to add to the caller's own to do what review shows.
   */
  write_inputs: T.CreateWriteInputs;
};
export type BookingPreviewCreateErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED"
  | "APPOINTMENT_ADMISSION_IN_PROGRESS"
  | "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE"
  | "APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED"
  | "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND"
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "APPOINTMENT_BOOKING_SESSION_FULL"
  | "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE"
  | "APPOINTMENT_CONTACT_MERGED"
  | "APPOINTMENT_CONTACT_MERGE_UNRESOLVED"
  | "APPOINTMENT_CUSTOMER_ACTION_NOT_OFFERED"
  | "APPOINTMENT_CUSTOMER_UPCOMING_LIMIT"
  | "APPOINTMENT_MAKEUP_ALREADY_USED"
  | "APPOINTMENT_MAKEUP_DISABLED"
  | "APPOINTMENT_MAKEUP_EXPIRED"
  | "APPOINTMENT_MAKEUP_GUEST_MISMATCH"
  | "APPOINTMENT_MAKEUP_INELIGIBLE"
  | "APPOINTMENT_MAKEUP_NOT_ALLOWED"
  | "APPOINTMENT_MAKEUP_NOT_MISSED"
  | "APPOINTMENT_MAKEUP_SAME_SERIES_REQUIRED"
  | "APPOINTMENT_MAKEUP_SESSION_MISMATCH"
  | "APPOINTMENT_MAKEUP_SINGLE_PLACE_REQUIRED"
  | "APPOINTMENT_MAKEUP_SOURCE_NOT_FOUND"
  | "APPOINTMENT_OCCURRENCE_NOT_FOUND"
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "APPOINTMENT_PLACE_CLASS_REQUIRED"
  | "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED"
  | "APPOINTMENT_WAITLIST_FULL"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsPreviewCreate = {
  id: "appointment.bookings.preview_create",
  method: "POST",
  path: "/v1/bookings/preview",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["labels", "review", "status", "terms", "write_inputs"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED",
    "APPOINTMENT_ADMISSION_IN_PROGRESS",
    "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE",
    "APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED",
    "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND",
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "APPOINTMENT_BOOKING_SESSION_FULL",
    "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE",
    "APPOINTMENT_CONTACT_MERGED",
    "APPOINTMENT_CONTACT_MERGE_UNRESOLVED",
    "APPOINTMENT_CUSTOMER_ACTION_NOT_OFFERED",
    "APPOINTMENT_CUSTOMER_UPCOMING_LIMIT",
    "APPOINTMENT_MAKEUP_ALREADY_USED",
    "APPOINTMENT_MAKEUP_DISABLED",
    "APPOINTMENT_MAKEUP_EXPIRED",
    "APPOINTMENT_MAKEUP_GUEST_MISMATCH",
    "APPOINTMENT_MAKEUP_INELIGIBLE",
    "APPOINTMENT_MAKEUP_NOT_ALLOWED",
    "APPOINTMENT_MAKEUP_NOT_MISSED",
    "APPOINTMENT_MAKEUP_SAME_SERIES_REQUIRED",
    "APPOINTMENT_MAKEUP_SESSION_MISMATCH",
    "APPOINTMENT_MAKEUP_SINGLE_PLACE_REQUIRED",
    "APPOINTMENT_MAKEUP_SOURCE_NOT_FOUND",
    "APPOINTMENT_OCCURRENCE_NOT_FOUND",
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "APPOINTMENT_PLACE_CLASS_REQUIRED",
    "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED",
    "APPOINTMENT_WAITLIST_FULL",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: BookingPreviewCreateParams, options?: RequestOptions]; readonly result: APIPromise<BookingPreviewCreateResponse> },
} as const satisfies Operation<[params: BookingPreviewCreateParams, options?: RequestOptions], APIPromise<BookingPreviewCreateResponse>, BookingPreviewCreateErrorCode>;

export type BookingPreviewRecordParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.PreviewRecordBookingParam;
export type BookingPreviewRecordResponse = {
  /**
   * Scheduling rules this time breaks. Absent when none.
   */
  findings?: T.BookingFinding[];
  /**
   * What the recording would charge.
   */
  terms: T.AcceptedTermsOutput;
  /**
   * Inputs to add to the caller's own to record what was shown.
   */
  write_inputs: T.RecordBookingWriteInputs;
};
export type BookingPreviewRecordErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED"
  | "APPOINTMENT_ADMISSION_IN_PROGRESS"
  | "APPOINTMENT_ASSIGNED_PERFORMER_UNAVAILABLE"
  | "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE"
  | "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND"
  | "APPOINTMENT_CONTACT_MERGED"
  | "APPOINTMENT_CONTACT_MERGE_UNRESOLVED"
  | "APPOINTMENT_NOT_ENDED"
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "APPOINTMENT_PROVIDER_USER_NOT_STAFF"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsPreviewRecord = {
  id: "appointment.bookings.preview_record",
  method: "POST",
  path: "/v1/bookings/record/preview",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["status", "terms", "write_inputs"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED",
    "APPOINTMENT_ADMISSION_IN_PROGRESS",
    "APPOINTMENT_ASSIGNED_PERFORMER_UNAVAILABLE",
    "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE",
    "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND",
    "APPOINTMENT_CONTACT_MERGED",
    "APPOINTMENT_CONTACT_MERGE_UNRESOLVED",
    "APPOINTMENT_NOT_ENDED",
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "APPOINTMENT_PROVIDER_USER_NOT_STAFF",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: BookingPreviewRecordParams, options?: RequestOptions]; readonly result: APIPromise<BookingPreviewRecordResponse> },
} as const satisfies Operation<[params: BookingPreviewRecordParams, options?: RequestOptions], APIPromise<BookingPreviewRecordResponse>, BookingPreviewRecordErrorCode>;

export type BookingPreviewRescheduleParams = {
  /**
   * Id of the booking.
   */
  id: string;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.PreviewRescheduleBookingParam;
export type BookingPreviewRescheduleResponse = {
  /**
   * Rules that the write breaks, with how each one is enforced.
   */
  findings?: T.BookingFinding[];
  /**
   * Display names of the ids in review, seat types included.
   */
  labels: T.ReviewLabel[];
  /**
   * The facts of what the move does.
   */
  review: T.MoveBookingReview;
  /**
   * The price and cancellation cut-off the booking has afterwards.
   */
  terms: T.AcceptedTermsOutput;
  /**
   * Inputs to add to the caller's own to do what review shows.
   */
  write_inputs: T.MoveWriteInputs;
};
export type BookingPreviewRescheduleErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED"
  | "APPOINTMENT_ADMISSION_IN_PROGRESS"
  | "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE"
  | "APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED"
  | "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND"
  | "APPOINTMENT_BOOKING_NOT_CANCELLABLE"
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "APPOINTMENT_BOOKING_RESCHEDULE_OFFERING_MISMATCH"
  | "APPOINTMENT_BOOKING_RESCHEDULE_SAME_SESSION"
  | "APPOINTMENT_BOOKING_SERIES_INCOMPATIBLE_PRICING"
  | "APPOINTMENT_BOOKING_SESSION_FULL"
  | "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE"
  | "APPOINTMENT_CONTACT_MERGED"
  | "APPOINTMENT_CONTACT_MERGE_UNRESOLVED"
  | "APPOINTMENT_CUSTOMER_ACTION_NOT_OFFERED"
  | "APPOINTMENT_CUSTOMER_UPCOMING_LIMIT"
  | "APPOINTMENT_OCCURRENCE_NOT_FOUND"
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "APPOINTMENT_PENDING_HOLD_EXPIRED"
  | "APPOINTMENT_PLACE_CLASS_REQUIRED"
  | "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED"
  | "APPOINTMENT_VERSION_CHANGED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsPreviewReschedule = {
  id: "appointment.bookings.preview_reschedule",
  method: "POST",
  path: "/v1/bookings/{id}/reschedule/preview",
  parameters: [
    { member: "id", name: "id", in: "path", required: true, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["labels", "review", "status", "terms", "write_inputs"] },
  result: { kind: "object" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED",
    "APPOINTMENT_ADMISSION_IN_PROGRESS",
    "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE",
    "APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED",
    "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND",
    "APPOINTMENT_BOOKING_NOT_CANCELLABLE",
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "APPOINTMENT_BOOKING_RESCHEDULE_OFFERING_MISMATCH",
    "APPOINTMENT_BOOKING_RESCHEDULE_SAME_SESSION",
    "APPOINTMENT_BOOKING_SERIES_INCOMPATIBLE_PRICING",
    "APPOINTMENT_BOOKING_SESSION_FULL",
    "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE",
    "APPOINTMENT_CONTACT_MERGED",
    "APPOINTMENT_CONTACT_MERGE_UNRESOLVED",
    "APPOINTMENT_CUSTOMER_ACTION_NOT_OFFERED",
    "APPOINTMENT_CUSTOMER_UPCOMING_LIMIT",
    "APPOINTMENT_OCCURRENCE_NOT_FOUND",
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "APPOINTMENT_PENDING_HOLD_EXPIRED",
    "APPOINTMENT_PLACE_CLASS_REQUIRED",
    "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED",
    "APPOINTMENT_VERSION_CHANGED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: BookingPreviewRescheduleParams, options?: RequestOptions]; readonly result: APIPromise<BookingPreviewRescheduleResponse> },
} as const satisfies Operation<[params: BookingPreviewRescheduleParams, options?: RequestOptions], APIPromise<BookingPreviewRescheduleResponse>, BookingPreviewRescheduleErrorCode>;

export type BookingRecordParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.RecordPastBookingRequest;
export type BookingRecordResponse = {
  /**
   * Id of the record that was written.
   */
  id: string;
  /**
   * The notify-level findings of the operation; always present, empty when none.
   */
  warnings: T.RecordPastBookingWarning[];
};
export type BookingRecordErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED"
  | "APPOINTMENT_ADMISSION_IN_PROGRESS"
  | "APPOINTMENT_ASSIGNED_PERFORMER_UNAVAILABLE"
  | "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE"
  | "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND"
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "APPOINTMENT_BOOKING_TERMS_CHANGED"
  | "APPOINTMENT_CONTACT_MERGED"
  | "APPOINTMENT_CONTACT_MERGE_UNRESOLVED"
  | "APPOINTMENT_NOT_ENDED"
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "APPOINTMENT_PROVIDER_USER_NOT_STAFF"
  | "APPOINTMENT_VERSION_CHANGED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFIRMATION_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FINDINGS_BLOCKED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsRecord = {
  id: "appointment.bookings.record",
  method: "POST",
  path: "/v1/bookings/record",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status", "warnings"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: false,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED",
    "APPOINTMENT_ADMISSION_IN_PROGRESS",
    "APPOINTMENT_ASSIGNED_PERFORMER_UNAVAILABLE",
    "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE",
    "APPOINTMENT_BOOKING_CONTACT_NOT_FOUND",
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "APPOINTMENT_BOOKING_TERMS_CHANGED",
    "APPOINTMENT_CONTACT_MERGED",
    "APPOINTMENT_CONTACT_MERGE_UNRESOLVED",
    "APPOINTMENT_NOT_ENDED",
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "APPOINTMENT_PROVIDER_USER_NOT_STAFF",
    "APPOINTMENT_VERSION_CHANGED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFIRMATION_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FINDINGS_BLOCKED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: BookingRecordParams, options?: KeyedRequestOptions]; readonly result: APIPromise<BookingRecordResponse>; readonly findings: BookingRecordFindingsDetails },
} as const satisfies Operation<[params: BookingRecordParams, options?: KeyedRequestOptions], APIPromise<BookingRecordResponse>, BookingRecordErrorCode>;

/** A finding appointment.bookings.record reports in CONFIRMATION_REQUIRED and FINDINGS_BLOCKED, discriminated by code. */
export type BookingRecordFinding = T.RecordPastBookingFinding;
/** The details of appointment.bookings.record's CONFIRMATION_REQUIRED and FINDINGS_BLOCKED. */
export interface BookingRecordFindingsDetails {
  findings: BookingRecordFinding[];
}
const bookingsRecordFindingCodes: ReadonlySet<unknown> = new Set(["APPOINTMENT_CLOSED_EXCEPTION", "APPOINTMENT_CUSTOMER_OVERLAP", "APPOINTMENT_HORIZON", "APPOINTMENT_LEAD", "APPOINTMENT_OFF_GRID", "APPOINTMENT_OUTSIDE_HOURS", "APPOINTMENT_PERSON_OVERLAP", "APPOINTMENT_SPACE_CAPACITY", "APPOINTMENT_STAFF_CAPACITY"]);
/** Narrows error to appointment.bookings.record's CONFIRMATION_REQUIRED or FINDINGS_BLOCKED whose findings are a non-empty list of declared variants. */
export function isBookingRecordFindingsError(error: unknown): error is APIErrorShape<"CONFIRMATION_REQUIRED" | "FINDINGS_BLOCKED", BookingRecordFindingsDetails> {
  if (!(error instanceof Error) || !("code" in error) || !("details" in error)) return false;
  if (error.code !== "CONFIRMATION_REQUIRED" && error.code !== "FINDINGS_BLOCKED") return false;
  const details = error.details;
  if (typeof details !== "object" || details === null || !("findings" in details) || !Array.isArray(details.findings) || details.findings.length === 0) return false;
  return details.findings.every((f: unknown) => typeof f === "object" && f !== null && "code" in f && bookingsRecordFindingCodes.has(f.code));
}

export type BookingRescheduleParams = {
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
} & T.RescheduleBookingRequest;
export type BookingRescheduleResponse = {
  /**
   * Id of the record that was written.
   */
  id: string;
  /**
   * The notify-level findings of the operation; always present, empty when none.
   */
  warnings: T.RescheduleBookingWarning[];
};
export type BookingRescheduleErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED"
  | "APPOINTMENT_ADMISSION_IN_PROGRESS"
  | "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE"
  | "APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED"
  | "APPOINTMENT_BOOKING_NOT_CANCELLABLE"
  | "APPOINTMENT_BOOKING_NOT_FOUND"
  | "APPOINTMENT_BOOKING_RESCHEDULE_OFFERING_MISMATCH"
  | "APPOINTMENT_BOOKING_RESCHEDULE_SAME_SESSION"
  | "APPOINTMENT_BOOKING_SESSION_FULL"
  | "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE"
  | "APPOINTMENT_BOOKING_TERMS_CHANGED"
  | "APPOINTMENT_OCCURRENCE_NOT_FOUND"
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "APPOINTMENT_PENDING_HOLD_EXPIRED"
  | "APPOINTMENT_PLACE_CLASS_REQUIRED"
  | "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED"
  | "APPOINTMENT_VERSION_CHANGED"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "CONFIRMATION_REQUIRED"
  | "CONFLICT"
  | "FEATURE_NOT_ENTITLED"
  | "FINDINGS_BLOCKED"
  | "FORBIDDEN"
  | "IDEMPOTENCY_KEY_CONFLICT"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "REVIEW_CHANGED"
  | "SCOPE_ERASED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const bookingsReschedule = {
  id: "appointment.bookings.reschedule",
  method: "POST",
  path: "/v1/bookings/{id}/reschedule",
  positional: "id",
  parameters: [
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "required",
  success: { status: 200, body: "json", required: ["id", "status", "warnings"] },
  result: { kind: "object" },
  idempotency: "keyed",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_ADDITIONAL_STAFF_NOT_ALLOWED",
    "APPOINTMENT_ADMISSION_IN_PROGRESS",
    "APPOINTMENT_AVAILABILITY_SLOT_UNAVAILABLE",
    "APPOINTMENT_BOOKING_ATTENDEE_ALREADY_BOOKED",
    "APPOINTMENT_BOOKING_NOT_CANCELLABLE",
    "APPOINTMENT_BOOKING_NOT_FOUND",
    "APPOINTMENT_BOOKING_RESCHEDULE_OFFERING_MISMATCH",
    "APPOINTMENT_BOOKING_RESCHEDULE_SAME_SESSION",
    "APPOINTMENT_BOOKING_SESSION_FULL",
    "APPOINTMENT_BOOKING_SESSION_NOT_JOINABLE",
    "APPOINTMENT_BOOKING_TERMS_CHANGED",
    "APPOINTMENT_OCCURRENCE_NOT_FOUND",
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "APPOINTMENT_PENDING_HOLD_EXPIRED",
    "APPOINTMENT_PLACE_CLASS_REQUIRED",
    "APPOINTMENT_UNASSIGNED_BOOKING_NOT_ALLOWED",
    "APPOINTMENT_VERSION_CHANGED",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "CONFIRMATION_REQUIRED",
    "CONFLICT",
    "FEATURE_NOT_ENTITLED",
    "FINDINGS_BLOCKED",
    "FORBIDDEN",
    "IDEMPOTENCY_KEY_CONFLICT",
    "IDEMPOTENCY_KEY_REQUIRED",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "REVIEW_CHANGED",
    "SCOPE_ERASED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params: BookingRescheduleParams, options?: KeyedRequestOptions]; readonly result: APIPromise<BookingRescheduleResponse>; readonly findings: BookingRescheduleFindingsDetails },
} as const satisfies Operation<[id: string, params: BookingRescheduleParams, options?: KeyedRequestOptions], APIPromise<BookingRescheduleResponse>, BookingRescheduleErrorCode>;

/** A finding appointment.bookings.reschedule reports in CONFIRMATION_REQUIRED and FINDINGS_BLOCKED, discriminated by code. */
export type BookingRescheduleFinding = T.RescheduleBookingFinding;
/** The details of appointment.bookings.reschedule's CONFIRMATION_REQUIRED and FINDINGS_BLOCKED. */
export interface BookingRescheduleFindingsDetails {
  findings: BookingRescheduleFinding[];
}
const bookingsRescheduleFindingCodes: ReadonlySet<unknown> = new Set(["APPOINTMENT_CANCEL_CUTOFF", "APPOINTMENT_CLOSED_EXCEPTION", "APPOINTMENT_CUSTOMER_OVERLAP", "APPOINTMENT_HORIZON", "APPOINTMENT_LEAD", "APPOINTMENT_OFF_GRID", "APPOINTMENT_OUTSIDE_HOURS", "APPOINTMENT_PERSON_OVERLAP", "APPOINTMENT_SPACE_CAPACITY", "APPOINTMENT_SPACE_OVERLAP", "APPOINTMENT_STAFF_CAPACITY"]);
/** Narrows error to appointment.bookings.reschedule's CONFIRMATION_REQUIRED or FINDINGS_BLOCKED whose findings are a non-empty list of declared variants. */
export function isBookingRescheduleFindingsError(error: unknown): error is APIErrorShape<"CONFIRMATION_REQUIRED" | "FINDINGS_BLOCKED", BookingRescheduleFindingsDetails> {
  if (!(error instanceof Error) || !("code" in error) || !("details" in error)) return false;
  if (error.code !== "CONFIRMATION_REQUIRED" && error.code !== "FINDINGS_BLOCKED") return false;
  const details = error.details;
  if (typeof details !== "object" || details === null || !("findings" in details) || !Array.isArray(details.findings) || details.findings.length === 0) return false;
  return details.findings.every((f: unknown) => typeof f === "object" && f !== null && "code" in f && bookingsRescheduleFindingCodes.has(f.code));
}

export type EffectiveWeekGetParams = {
  /**
   * Staff, room or equipment to include. Repeat to ask for up to 50. Without it only the hours of
   * the outlet or organization are returned. Without it, or with more than one, an API key limited
   * to certain outlets must name the outlet, with the X-GD-Outlet-ID header or the outlet_id query
   * parameter.
   */
  resource_id?: string[] | null;
  /**
   * Outlet of the request. The X-GD-Outlet-ID header does the same. With exactly one resource_id the
   * outlet of that resource is read.
   */
  outlet_id?: string;
  /**
   * First of the seven dates returned.
   */
  from_date: string;
};
export type EffectiveWeekGetErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const effectiveWeeksGet = {
  id: "appointment.effective_weeks.get",
  method: "GET",
  path: "/v1/availability/effective-week",
  parameters: [
    { member: "resource_id", name: "resource_id", in: "query", required: false, encoding: "repeated" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
    { member: "from_date", name: "from_date", in: "query", required: true, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["effective_week", "status"] },
  result: { kind: "resource", key: "effective_week" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "NOT_FOUND",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params: EffectiveWeekGetParams, options?: RequestOptions]; readonly result: APIPromise<T.EffectiveWeek> },
} as const satisfies Operation<[params: EffectiveWeekGetParams, options?: RequestOptions], APIPromise<T.EffectiveWeek>, EffectiveWeekGetErrorCode>;

export type OfferingCategoryGetParams = {
  /**
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type OfferingCategoryGetErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_OFFERING_CATEGORY_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const offeringCategoriesGet = {
  id: "appointment.offering_categories.get",
  method: "GET",
  path: "/v1/offering-categories/{id}",
  positional: "id",
  parameters: [
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["offering_category", "status"] },
  result: { kind: "resource", key: "offering_category" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_OFFERING_CATEGORY_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: OfferingCategoryGetParams, options?: RequestOptions]; readonly result: APIPromise<T.OfferingCategory> },
} as const satisfies Operation<[id: string, params?: OfferingCategoryGetParams, options?: RequestOptions], APIPromise<T.OfferingCategory>, OfferingCategoryGetErrorCode>;

export type OfferingCategoryListParams = {
  /**
   * Only categories in use (true) or not in use (false). Both when absent.
   */
  is_active?: boolean | null;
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
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type OfferingCategoryListErrorCode =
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
export const offeringCategoriesList = {
  id: "appointment.offering_categories.list",
  method: "GET",
  path: "/v1/offering-categories",
  parameters: [
    { member: "is_active", name: "is_active", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["offering_categories", "status"] },
  result: { kind: "page", key: "offering_categories", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "offering_categories",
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
  "~types": undefined as unknown as { readonly args: [params?: OfferingCategoryListParams, options?: RequestOptions]; readonly result: PagePromise<T.OfferingCategory> },
} as const satisfies Operation<[params?: OfferingCategoryListParams, options?: RequestOptions], PagePromise<T.OfferingCategory>, OfferingCategoryListErrorCode>;

export type OfferingDetailGetParams = {
  /**
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type OfferingDetailGetErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "VALIDATION_FAILED";
export const offeringsGet = {
  id: "appointment.offerings.get",
  method: "GET",
  path: "/v1/offerings/{id}",
  positional: "id",
  parameters: [
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["offering", "status"] },
  result: { kind: "resource", key: "offering" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: OfferingDetailGetParams, options?: RequestOptions]; readonly result: APIPromise<T.OfferingDetail> },
} as const satisfies Operation<[id: string, params?: OfferingDetailGetParams, options?: RequestOptions], APIPromise<T.OfferingDetail>, OfferingDetailGetErrorCode>;

export type OfferingDetailListParams = {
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
   * Only services booked this way: on_demand or scheduled.
   */
  mode?: T.OfferingModeParam | null;
  /**
   * Only services of this category.
   */
  category_id?: string;
  /**
   * Only services that this staff member, room or equipment can fill a requirement of.
   */
  eligible_resource_id?: string;
  /**
   * Only active (true) or inactive (false) services. Both when absent.
   */
  is_active?: boolean | null;
  /**
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type OfferingDetailListErrorCode =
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
export const offeringsList = {
  id: "appointment.offerings.list",
  method: "GET",
  path: "/v1/offerings",
  parameters: [
    { member: "q", name: "q", in: "query", required: false, encoding: "scalar" },
    { member: "sort", name: "sort", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "mode", name: "mode", in: "query", required: false, encoding: "scalar" },
    { member: "category_id", name: "category_id", in: "query", required: false, encoding: "scalar" },
    { member: "eligible_resource_id", name: "eligible_resource_id", in: "query", required: false, encoding: "scalar" },
    { member: "is_active", name: "is_active", in: "query", required: false, encoding: "scalar" },
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["offerings", "status"] },
  result: { kind: "page", key: "offerings", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "offerings",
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
  "~types": undefined as unknown as { readonly args: [params?: OfferingDetailListParams, options?: RequestOptions]; readonly result: PagePromise<T.Offering> },
} as const satisfies Operation<[params?: OfferingDetailListParams, options?: RequestOptions], PagePromise<T.Offering>, OfferingDetailListErrorCode>;

export type ResourceGetParams = {
  /**
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ResourceGetErrorCode =
  | DelegatedAccessErrorCode
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const resourcesGet = {
  id: "appointment.resources.get",
  method: "GET",
  path: "/v1/resources/{id}",
  positional: "id",
  parameters: [
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["resource", "status"] },
  result: { kind: "resource", key: "resource" },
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
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [id: string, params?: ResourceGetParams, options?: RequestOptions]; readonly result: APIPromise<T.Resource> },
} as const satisfies Operation<[id: string, params?: ResourceGetParams, options?: RequestOptions], APIPromise<T.Resource>, ResourceGetErrorCode>;

export type ResourceListParams = {
  /**
   * Text to find in the resource label, in any letter case. The account name of a staff member is
   * not searched.
   */
  search?: string;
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
   * Only this kind: person (staff), space or equipment.
   */
  kind?: T.ResourceKindParam | null;
  /**
   * Only active (true) or inactive (false) resources. Both when absent.
   */
  is_active?: boolean | null;
  /**
   * Canonical content language. Overrides Accept-Language for localized fields.
   */
  language?: T.Language;
  /**
   * Outlet the request acts in. It must be an outlet the credential may use; omit it to use every such outlet.
   */
  outlet_id?: string;
};
export type ResourceListErrorCode =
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
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const resourcesList = {
  id: "appointment.resources.list",
  method: "GET",
  path: "/v1/resources",
  parameters: [
    { member: "search", name: "search", in: "query", required: false, encoding: "scalar" },
    { member: "page", name: "page", in: "query", required: false, encoding: "scalar" },
    { member: "limit", name: "limit", in: "query", required: false, encoding: "scalar" },
    { member: "after", name: "after", in: "query", required: false, encoding: "scalar" },
    { member: "before", name: "before", in: "query", required: false, encoding: "scalar" },
    { member: "total", name: "total", in: "query", required: false, encoding: "scalar" },
    { member: "kind", name: "kind", in: "query", required: false, encoding: "scalar" },
    { member: "is_active", name: "is_active", in: "query", required: false, encoding: "scalar" },
    { member: "language", name: "language", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["resources", "status"] },
  result: { kind: "page", key: "resources", pagination: {
    pageParam: "page",
    pageSizeParam: "limit",
    afterParam: "after",
    beforeParam: "before",
    totalParam: "total",
    defaultPageSize: 20,
    maxPageSize: 100,
    maxOffset: 10000,
    resultField: "resources",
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
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: ResourceListParams, options?: RequestOptions]; readonly result: PagePromise<T.ResourceListItem> },
} as const satisfies Operation<[params?: ResourceListParams, options?: RequestOptions], PagePromise<T.ResourceListItem>, ResourceListErrorCode>;

export type EffectiveAppointmentSettingGetParams = {
  /**
   * Service whose rules to read. Without it: the rules of the outlet of the request, or of the
   * organization when there is none. An API key limited to certain outlets must then name the
   * outlet, with the X-GD-Outlet-ID header or the outlet_id query parameter.
   */
  offering_id?: string;
  /**
   * Outlet of the request. The X-GD-Outlet-ID header does the same. With offering_id it must be
   * the outlet of that service.
   */
  outlet_id?: string;
};
export type EffectiveAppointmentSettingGetErrorCode =
  | DelegatedAccessErrorCode
  | "APPOINTMENT_OFFERING_NOT_FOUND"
  | "APPOINTMENT_OFFERING_TIMEZONE_INVALID"
  | "BAD_REQUEST"
  | "CLIENT_UPGRADE_REQUIRED"
  | "FEATURE_NOT_ENTITLED"
  | "FORBIDDEN"
  | "INTERNAL_ERROR"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "UNAVAILABLE"
  | "VALIDATION_FAILED";
export const settingsGet = {
  id: "appointment.settings.get",
  method: "GET",
  path: "/v1/settings/effective",
  parameters: [
    { member: "offering_id", name: "offering_id", in: "query", required: false, encoding: "scalar" },
    { member: "outlet_id", name: "outlet_id", in: "query", required: false, encoding: "scalar" },
  ],
  body: "none",
  success: { status: 200, body: "json", required: ["appointment_setting", "status"] },
  result: { kind: "resource", key: "appointment_setting" },
  idempotency: "safe",
  authentication: "required",
  organizationKeys: true,
  errors: [
    ...delegatedAccessCodes,
    "APPOINTMENT_OFFERING_NOT_FOUND",
    "APPOINTMENT_OFFERING_TIMEZONE_INVALID",
    "BAD_REQUEST",
    "CLIENT_UPGRADE_REQUIRED",
    "FEATURE_NOT_ENTITLED",
    "FORBIDDEN",
    "INTERNAL_ERROR",
    "RATE_LIMITED",
    "UNAUTHORIZED",
    "UNAVAILABLE",
    "VALIDATION_FAILED",
  ],
  "~types": undefined as unknown as { readonly args: [params?: EffectiveAppointmentSettingGetParams, options?: RequestOptions]; readonly result: APIPromise<T.EffectiveAppointmentSetting> },
} as const satisfies Operation<[params?: EffectiveAppointmentSettingGetParams, options?: RequestOptions], APIPromise<T.EffectiveAppointmentSetting>, EffectiveAppointmentSettingGetErrorCode>;
