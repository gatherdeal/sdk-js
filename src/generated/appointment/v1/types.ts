// Generated from the GatherDeal public API contracts. Do not edit.

export interface AcceptedLine {
  /**
   * Minutes before the start after which a cancellation is late. Null when there is no cut-off.
   */
  cancellation_cutoff_minutes: number;
  /**
   * Id of the seat type. Absent when the service has none.
   */
  place_class_id?: string;
  /**
   * Number of places at this price.
   */
  quantity: number;
  /**
   * Position of the date in a series, starting at 0. Absent outside a series.
   */
  series_index?: number | null;
  /**
   * Price of one place, as a decimal string.
   */
  unit_price: string;
}

export interface AcceptedLineOutput {
  /**
   * Minutes before the start after which a cancellation is late. Null when there is no cut-off.
   */
  cancellation_cutoff_minutes: number | null;
  /**
   * Id of the seat type. Absent when the service has none.
   */
  place_class_id?: string;
  /**
   * Number of places at this price.
   */
  quantity: number;
  /**
   * Position of the date in a series, starting at 0. Absent outside a series.
   */
  series_index?: number;
  /**
   * Price of one place, as a decimal string.
   */
  unit_price: string;
}

export interface AcceptedPriceOutput {
  /**
   * How the price is counted.
   */
  basis: PriceBasis;
  /**
   * Currency of the amounts, as an ISO 4217 code.
   */
  currency: Currency | null;
  /**
   * Unique by series_index + place_class_id + unit_price.
   */
  lines: AcceptedLineOutput[];
  /**
   * Total of all lines, as a decimal string.
   */
  total: string;
}

export interface AcceptedTermsOutput {
  /**
   * The agreed price.
   */
  price: AcceptedPriceOutput;
}

/**
 * A staff member who works alongside the main staff member or takes over during the appointment.
 */
export interface AdditionalStaffEntry {
  /**
   * together: serves for the whole appointment. takes_over: starts at the handover.
   */
  mode: AdditionalStaffMode;
  /**
   * Id of an active staff member of the outlet of the service.
   */
  resource_id: string;
  /**
   * Minutes from the appointment start. Required for takes_over; refused for together.
   */
  start_offset_minutes?: number;
}

/**
 * Whether the additional staff member serves for the whole appointment or takes over partway through it.
 */
export type AdditionalStaffMode = "takes_over" | "together";

export interface AdditionalStaffNotAllowedDetails {
  /**
   * not_on_demand, no_person_requirement, several_person_requirements and several_people_needed:
   * the service takes nobody else. staff_open and staff_unknown: assign somebody first.
   * already_on_booking: choose someone else. too_many: remove someone first.
   * takes_over_unavailable: not returned. handover_outside: a handover
   * is not inside the appointment. phases_interrupted: the service's steps have a gap, which
   * cannot be handed over. not_eligible: who takes over must do the service.
   */
  reason: AdditionalStaffRefusal;
  /**
   * Id of the staff member the refusal is about. Absent when it is not about one.
   */
  resource_id?: string;
}

export type AdditionalStaffRefusal = "already_on_booking" | "handover_outside" | "no_person_requirement" | "not_eligible" | "not_on_demand" | "phases_interrupted" | "several_people_needed" | "several_person_requirements" | "staff_open" | "staff_unknown" | "takes_over_unavailable" | "too_many" | (string & {});

export interface Admission {
  /**
   * booked: expected. checked_in: arrived. attended: recorded as attended. no_show: did not arrive.
   * left_early: arrived and left before the end. cancelled: the place was given up. voided: it was recorded by
   * mistake and withdrawn.
   */
  attendance_state: AttendanceState;
  /**
   * Contact who takes this place. Absent when none is named or guest is given instead.
   */
  contact_id?: string;
  /**
   * Name of the person who takes this place, given instead of contact_id to a caller that may not read that
   * customer record. No phone number or e-mail address.
   */
  guest?: BookingGuest;
  /**
   * Id of the place.
   */
  id: string;
  /**
   * Id of the seat type of this place.
   */
  place_class_id: string;
  /**
   * Name of the seat type of this place.
   */
  place_class_label: string;
}

export interface AdmissionRefusalDetails {
  /**
   * Ids of the places of a booking that caused the refusal. Absent when none are named. A booking
   * holds no more places than the largest party a service allows.
   */
  admission_ids?: string[];
  /**
   * JSON pointer to the refused part of the request. Absent when it is not one part.
   */
  pointer?: string;
}

/**
 * The finding APPOINTMENT_CANCEL_CUTOFF. Never localized; clients render copy from code and details.
 */
export interface AppointmentCancelCutoffFinding {
  code: "APPOINTMENT_CANCEL_CUTOFF";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_CLOSED_EXCEPTION. Never localized; clients render copy from code and details.
 */
export interface AppointmentClosedExceptionFinding {
  code: "APPOINTMENT_CLOSED_EXCEPTION";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The success warning APPOINTMENT_CLOSED_EXCEPTION. Never localized; clients render copy from code and details.
 */
export interface AppointmentClosedExceptionWarning {
  code: "APPOINTMENT_CLOSED_EXCEPTION";
  details: ConstraintDetails;
  enforcement: "notify";
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_CUSTOMER_OVERLAP. Never localized; clients render copy from code and details.
 */
export interface AppointmentCustomerOverlapFinding {
  code: "APPOINTMENT_CUSTOMER_OVERLAP";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The success warning APPOINTMENT_CUSTOMER_OVERLAP. Never localized; clients render copy from code and details.
 */
export interface AppointmentCustomerOverlapWarning {
  code: "APPOINTMENT_CUSTOMER_OVERLAP";
  details: ConstraintDetails;
  enforcement: "notify";
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_HORIZON. Never localized; clients render copy from code and details.
 */
export interface AppointmentHorizonFinding {
  code: "APPOINTMENT_HORIZON";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_LEAD. Never localized; clients render copy from code and details.
 */
export interface AppointmentLeadFinding {
  code: "APPOINTMENT_LEAD";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The success warning APPOINTMENT_LEAD. Never localized; clients render copy from code and details.
 */
export interface AppointmentLeadWarning {
  code: "APPOINTMENT_LEAD";
  details: ConstraintDetails;
  enforcement: "notify";
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_OFF_GRID. Never localized; clients render copy from code and details.
 */
export interface AppointmentOffGridFinding {
  code: "APPOINTMENT_OFF_GRID";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The success warning APPOINTMENT_OFF_GRID. Never localized; clients render copy from code and details.
 */
export interface AppointmentOffGridWarning {
  code: "APPOINTMENT_OFF_GRID";
  details: ConstraintDetails;
  enforcement: "notify";
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_OUTSIDE_HOURS. Never localized; clients render copy from code and details.
 */
export interface AppointmentOutsideHoursFinding {
  code: "APPOINTMENT_OUTSIDE_HOURS";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The success warning APPOINTMENT_OUTSIDE_HOURS. Never localized; clients render copy from code and details.
 */
export interface AppointmentOutsideHoursWarning {
  code: "APPOINTMENT_OUTSIDE_HOURS";
  details: ConstraintDetails;
  enforcement: "notify";
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_PERSON_OVERLAP. Never localized; clients render copy from code and details.
 */
export interface AppointmentPersonOverlapFinding {
  code: "APPOINTMENT_PERSON_OVERLAP";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The success warning APPOINTMENT_PERSON_OVERLAP. Never localized; clients render copy from code and details.
 */
export interface AppointmentPersonOverlapWarning {
  code: "APPOINTMENT_PERSON_OVERLAP";
  details: ConstraintDetails;
  enforcement: "notify";
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_SPACE_CAPACITY. Never localized; clients render copy from code and details.
 */
export interface AppointmentSpaceCapacityFinding {
  code: "APPOINTMENT_SPACE_CAPACITY";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_SPACE_OVERLAP. Never localized; clients render copy from code and details.
 */
export interface AppointmentSpaceOverlapFinding {
  code: "APPOINTMENT_SPACE_OVERLAP";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

/**
 * The finding APPOINTMENT_STAFF_CAPACITY. Never localized; clients render copy from code and details.
 */
export interface AppointmentStaffCapacityFinding {
  code: "APPOINTMENT_STAFF_CAPACITY";
  details: ConstraintDetails;
  enforcement: FindingEnforcement;
  /**
   * Opaque identity of the finding as evaluated; a caller allowed to confirm echoes it with code.
   */
  fingerprint: string;
  governed_by?: FindingGovernedBy;
  subject: ConstraintSubject;
}

export interface AssignedPerformerDetails {
  /**
   * Name of that person. Empty for a customer.
   */
  label: string;
  /**
   * Id of the person resource that cannot be named. Absent for a customer, who is not told.
   */
  resource_id?: string;
}

export type AttendanceState = "attended" | "booked" | "cancelled" | "checked_in" | "left_early" | "no_show" | "voided" | (string & {});

export interface Availability {
  /**
   * Bookable times, earliest first.
   */
  candidates: AvailabilityCandidate[];
  /**
   * Why the list is empty, when known: no_availability_rule (no opening hours are set up),
   * customer_overlap (the customer of attendee_id is busy at every time) or offering_unavailable
   * (the service lacks active staff, rooms or equipment). Absent otherwise.
   */
  empty_reason?: UnavailabilityReason;
  /**
   * IANA time zone of the service. The searched dates are read in it.
   */
  zone: string;
}

export interface AvailabilityCandidate {
  /**
   * Staff, rooms and equipment that make this time possible, per requirement: those sent in
   * choices, the others picked automatically. Not reserved and not promised. Empty for sessions.
   */
  assignments: AvailabilitySelection[];
  /**
   * Places still free in the session, or, for a free time of an on_demand service, the most people
   * one booking can have with the resources in assignments; where no staff is chosen yet, with the
   * member who has the most room. Absent for a free time of an on_demand service for API keys and
   * delegated logins.
   */
  available_places?: number;
  /**
   * The cancellation deadline of a booking made for this time, in minutes before start_at. 0 means
   * up to the start.
   */
  cancellation_cutoff_minutes: number;
  /**
   * Who may be chosen for this time, for each requirement that offers a choice. The list does not
   * have to name everyone who is qualified. Empty when nothing can be chosen, and for sessions.
   */
  choices: AvailabilitySelection[];
  /**
   * The unit rate, not the total: with basis per_place it is per place, with per_party for the whole
   * booking. Absent when a per_place time has several seat types; read place_classes.
   */
  display_price?: Price;
  /**
   * End of the appointment (UTC).
   */
  end_at: string;
  /**
   * Id of the session, for a scheduled service. Absent for a free time of an on_demand service.
   */
  occurrence_id?: string;
  /**
   * Seat types of this time with their prices. Absent when there are none; for on_demand times API
   * keys and delegated logins do not get them.
   */
  place_classes?: AvailabilityClass[];
  /**
   * Start of the appointment (UTC).
   */
  start_at: string;
}

/**
 * One seat type of a time, with its price and places.
 */
export interface AvailabilityClass {
  /**
   * Places of this type still free. Present only together with limit.
   */
  available?: number;
  /**
   * ISO 4217 currency code of price.
   */
  currency: string;
  /**
   * Name of the seat type.
   */
  label: string;
  /**
   * Number of places of this type in the session. Absent when the type has no limit of its own.
   */
  limit?: number;
  /**
   * The label in the language chosen for this request, and which language that is.
   */
  localized: PlaceClassLocalized;
  /**
   * Id of the seat type at this time.
   */
  place_class_id: string;
  /**
   * Price of this seat type, as a decimal amount.
   */
  price: string;
  /**
   * per_party: one price for the whole booking. per_place: the price is for each place.
   */
  price_basis: PriceBasis;
  /**
   * Language the label was written in.
   */
  source_language: Language;
  /**
   * Id of the seat type of the service that this one comes from (see place_classes of the service).
   * Absent when there is none.
   */
  template_id?: string;
}

export interface AvailabilitySelection {
  /**
   * Id of the requirement of the service (see offerings).
   */
  requirement_id: string;
  /**
   * Ids of staff, rooms or equipment (see resources).
   */
  resource_ids: string[];
}

export interface AvailabilitySlotUnavailableDetails {
  /**
   * JSON pointer to the request member at fault, when there is one.
   */
  pointer?: string;
  /**
   * Why the time cannot be taken.
   */
  reason: UnavailabilityReason;
  /**
   * Id of the resource that is not available, when one resource is the cause.
   */
  resource_id?: string;
  /**
   * Kind of that resource.
   */
  resource_kind?: ResourceKind;
  /**
   * Name of that resource.
   */
  resource_label?: string;
}

export interface Booking {
  /**
   * One entry for each place, cancelled ones included.
   */
  admissions: Admission[];
  /**
   * Staff, rooms and equipment assigned now, or those that served once the session is completed; empty when none is
   * assigned or visible, as on a cancelled booking. Present only when requested with with_allocations.
   */
  allocations?: BookingAllocation[];
  /**
   * Contact who booked. Absent when there is none or guest is given instead.
   */
  contact_id?: string;
  /**
   * When the booking was made (UTC).
   */
  create_at: string;
  /**
   * End of the appointment (UTC).
   */
  end_at: string;
  /**
   * The booker's name, given instead of contact_id to a caller that may not read that customer record. No phone
   * number or e-mail address.
   */
  guest?: BookingGuest;
  /**
   * Id of the booking.
   */
  id: string;
  /**
   * Name of the session, or of the service for a time the customer picked. Absent when there is none.
   */
  label?: string;
  /**
   * label in the language chosen for this request, and which language that is.
   */
  localized: OccurrenceLocalized;
  /**
   * scheduled: places in a session set in advance. on_demand: a time picked for this customer.
   */
  mode: OfferingMode;
  /**
   * Id of the session, or of the private time slot, that the booking is on.
   */
  occurrence_id: string;
  /**
   * Id of the booked service. Absent when there is none.
   */
  offering_id?: string;
  /**
   * normal: booked ahead. recorded: entered by an administrator after the appointment had ended.
   */
  origin: BookingOrigin;
  /**
   * Outlet of the booking. Absent when it belongs to no outlet.
   */
  outlet_id?: string;
  /**
   * Deadline to confirm a pending booking (UTC). Absent when there is no deadline.
   */
  pending_expires_at?: string;
  /**
   * Number of places that are not cancelled.
   */
  place_count: number;
  /**
   * Name of the person the booking is for, given instead of recipient_contact_id to a caller that may not read that
   * customer record. No phone number or e-mail address.
   */
  recipient?: BookingGuest;
  /**
   * Contact the booking is for. Absent when there is none or recipient is given instead.
   */
  recipient_contact_id?: string;
  /**
   * Id of the course or repeat booking this booking is part of. Absent for a single booking.
   */
  series_id?: string;
  /**
   * Position of this date in the series, starting at 0. Absent for a single booking.
   */
  series_index?: number;
  /**
   * Language label was written in.
   */
  source_language: Language;
  /**
   * Start of the appointment (UTC).
   */
  start_at: string;
  /**
   * waitlisted: waiting for a place; no time is held. pending: waiting to be confirmed until pending_expires_at.
   * Then, until the service closes it, it may still read pending, but its time is offered again and it cannot
   * be moved. confirmed: agreed and expected. checked_in: the customer arrived. completed: attendance recorded
   * and booking closed. no_show: the customer did not arrive. left_early: the customer
   * arrived and left before the end. cancelled. voided: recorded by mistake and
   * withdrawn; not a cancellation.
   */
  status: BookingStatus;
  /**
   * The agreed price. A cancelled booking still shows the agreed terms; they are not an amount owed.
   */
  terms: AcceptedTermsOutput;
  /**
   * The visit this booking is one service or one guest of. Absent for a booking on its own.
   */
  visit?: VisitRef;
  /**
   * Position in the waiting line of the session, starting at 1. Absent when not waiting.
   */
  waitlist_position?: number;
  /**
   * IANA time zone in which to show start_at and end_at. Absent when none is stored.
   */
  zone?: string;
}

export interface BookingAllocation {
  /**
   * Last minute of it. Both or neither; phases set neither.
   */
  end_at?: string;
  /**
   * What it is: a person, a room or equipment.
   */
  kind: ResourceKind;
  /**
   * Name of the staff member, room or equipment.
   */
  label: string;
  /**
   * label in the language chosen for this request, and which language that is.
   */
  localized: ResourceLocalized;
  /**
   * Id of the requirement of the service that is filled. Absent for a person added to the booking beside those the
   * service asks for.
   */
  requirement_id?: string;
  /**
   * Id of the staff member, room or equipment.
   */
  resource_id: string;
  /**
   * Language label was written in.
   */
  source_language: Language;
  /**
   * First minute of the part without buffers. Only a handover sets it.
   */
  start_at?: string;
}

/**
 * A rule the proposed booking violates and whether you can proceed.
 */
export interface BookingFinding {
  /**
   * Which rule is broken, for example APPOINTMENT_OUTSIDE_HOURS.
   */
  code: string;
  /**
   * The time the finding is about.
   */
  details: BookingFindingDetails;
  /**
   * notify: the write goes through and notes it. confirm, block: the write is refused; only staff in
   * the GatherDeal web app can accept a confirm finding.
   */
  enforcement: Enforcement;
  /**
   * What the finding is about.
   */
  subject: ConstraintSubject;
}

/**
 * The time interval checked when the booking preview found a rule violation.
 */
export interface BookingFindingDetails {
  /**
   * End of the checked time (UTC).
   */
  end_at: string;
  /**
   * Start of the checked time (UTC).
   */
  start_at: string;
}

/**
 * The display name of a customer whose record you do not have permission to read.
 */
export interface BookingGuest {
  /**
   * Display name of the customer.
   */
  name: string;
}

/**
 * What a message to the customer is about. `upcoming` is the reminder, sent some
 * time before the start, and `after_service` is sent some days after a completed
 * booking; the others are sent when the change happens.
 */
export type BookingMessageKind = "after_service" | "cancelled" | "changed" | "confirmed" | "created" | "rescheduled" | "upcoming" | "waitlist_closed" | "waitlist_offer" | "waitlisted" | (string & {});

/**
 * Whether the booking was made normally or recorded by an administrator after the appointment ended.
 */
export type BookingOrigin = "normal" | "recorded" | (string & {});

/**
 * A group of places of the same seat type in a new booking.
 */
export interface BookingPlace {
  /**
   * CRM contact ids of the people taking these places, at most one per place.
   */
  contact_ids?: string[] | null;
  /**
   * Id of the class (seat type) of these places. Required when the session sells classes.
   */
  place_class_id?: string;
  /**
   * Number of places.
   */
  quantity: number;
}

export type BookingStatus = "cancelled" | "checked_in" | "completed" | "confirmed" | "left_early" | "no_show" | "pending" | "voided" | "waitlisted" | (string & {});

export type BookingStatusParam = "cancelled" | "checked_in" | "completed" | "confirmed" | "left_early" | "no_show" | "pending" | "voided" | "waitlisted";

/**
 * A finding of cancelBooking, discriminated by code: one of APPOINTMENT_CANCEL_CUTOFF.
 */
export type CancelBookingFinding = AppointmentCancelCutoffFinding;

export interface CancelBookingRequest {
  /**
   * Ties the write to the preview. A delegated login or an API key has to send
   * it.
   */
  expected_review_digest?: string;
  /**
   * Version of the booking that was shown.
   */
  expected_version: number;
  /**
   * Why it is cancelled, in the caller's words. The customer may see it. Send
   * this or reason_code.
   */
  reason?: string;
  /**
   * A preset reason, worded in the customer's language. Send this or reason.
   */
  reason_code?: CancelReasonCode;
  /**
   * Who asked for the cancellation: the customer or the business. Never claim the customer did when
   * they did not.
   */
  requested_by: MoveRequesterParam;
}

/**
 * The booking to cancel, who requested the cancellation and which notifications may follow.
 */
export interface CancelBookingReview {
  /**
   * Id of the booking.
   */
  booking_id: string;
  /**
   * Version of the booking.
   */
  booking_version: number;
  /**
   * Time after which a cancellation by the customer is late.
   */
  cancellation_deadline_at: string;
  /**
   * Id of the contact who booked.
   */
  contact_id: string;
  /**
   * End of the appointment.
   */
  end_at: string;
  /**
   * Whether waitlisted customers may be told that a place is free.
   */
  has_waitlist_notice: boolean;
  /**
   * Whether staff is still to be assigned.
   */
  is_unassigned: boolean;
  /**
   * Fingerprint of the meeting link. Absent without a link.
   */
  meeting_link_hash?: string;
  /**
   * Messages that will be queued for the customer.
   */
  messages: ReviewedMessage[];
  /**
   * Why no message is queued. Absent when there are messages.
   */
  no_message_reason?: NoMessageReason;
  /**
   * Codes of the rules the cancellation breaks without being refused.
   */
  notice_codes: string[];
  /**
   * Id of the session or time booked.
   */
  occurrence_id: string;
  /**
   * Id of the service.
   */
  offering_id: string;
  /**
   * Id of the outlet. Absent without outlets.
   */
  outlet_id?: string;
  /**
   * Price of the booking.
   */
  price: AcceptedPriceOutput;
  /**
   * Reason given. The customer may see it.
   */
  reason: string;
  /**
   * Who asked for the cancellation.
   */
  requested_by: MoveRequester;
  /**
   * Ids of the assigned staff, rooms and equipment.
   */
  resource_ids: string[];
  /**
   * Start of the appointment.
   */
  start_at: string;
  /**
   * Time zone of the appointment.
   */
  time_zone: string;
}

/**
 * A preset cancellation reason. The wording depends on who reads it. Send either this code or a free-text reason, not both.
 */
export type CancelReasonCode = "customer_request" | "customer_unwell" | "duplicate_booking" | "rescheduled_elsewhere" | "staff_unavailable";

export interface CancelWriteInputs {
  /**
   * Ties the cancellation to the preview. A delegated login or an API key has
   * to send it.
   */
  expected_review_digest: string;
  /**
   * Version of the booking that was shown.
   */
  expected_version: number;
}

/**
 * One part of an appointment. Its position in the list, from 0, is what
 * phase_positions refers to.
 */
export interface CatalogPhaseOutput {
  /**
   * Length of this part in minutes.
   */
  duration_minutes: number;
}

/**
 * Details of the CLIENT_UPGRADE_REQUIRED error: the client version is too old.
 */
export interface ClientUpgradeRequiredDetails {
  /**
   * Product name from the user agent, for example "gatherdeal-cli".
   */
  client: string;
  /**
   * Version the request presented.
   */
  current_version: string;
  /**
   * Minimum accepted version (SemVer).
   */
  min_version: string;
}

export interface ConstraintDetails {
  /**
   * The cancellation deadline that has passed (UTC). Absent for other rules.
   */
  cutoff_at?: string;
  /**
   * End of the checked time (UTC).
   */
  end_at: string;
  /**
   * Start of the checked time (UTC).
   */
  start_at: string;
}

export interface ConstraintSubject {
  /**
   * What the finding is about: offering (service), person (staff), resource, occurrence (session) or
   * booking.
   */
  kind: ConstraintSubjectKind;
}

export type ConstraintSubjectKind = "booking" | "occurrence" | "offering" | "person" | "resource" | (string & {});

export interface ContactMergedDetails {
  /**
   * ID of the surviving CRM contact.
   */
  merged_into: string;
}

/**
 * A finding of createBooking, discriminated by code: one of APPOINTMENT_CLOSED_EXCEPTION, APPOINTMENT_CUSTOMER_OVERLAP, APPOINTMENT_HORIZON, APPOINTMENT_LEAD, APPOINTMENT_OFF_GRID, APPOINTMENT_OUTSIDE_HOURS, APPOINTMENT_PERSON_OVERLAP, APPOINTMENT_SPACE_CAPACITY, APPOINTMENT_STAFF_CAPACITY.
 */
export type CreateBookingFinding = AppointmentClosedExceptionFinding | AppointmentCustomerOverlapFinding | AppointmentHorizonFinding | AppointmentLeadFinding | AppointmentOffGridFinding | AppointmentOutsideHoursFinding | AppointmentPersonOverlapFinding | AppointmentSpaceCapacityFinding | AppointmentStaffCapacityFinding;

export interface CreateBookingRequest {
  /**
   * The price shown.
   */
  accepted_terms: SentTerms;
  /**
   * CRM contact id of the customer who books.
   */
  contact_id: string;
  /**
   * Session or free time to book.
   */
  destination: PrivateBookingDestination | ScheduledBookingDestination;
  /**
   * Ties the write to the preview. A delegated login or an API key has to send
   * it.
   */
  expected_review_digest?: string;
  /**
   * True, or left out, creates the booking as confirmed. False holds it as pending until staff confirm it in
   * the web app; otherwise it is cancelled when the hold ends, and the customer may be told. With
   * is_waitlist_accepted a full session puts the booking on the waitlist, and true is refused.
   */
  is_confirmed_immediately?: boolean | null;
  /**
   * True joins the waitlist when the session is full.
   */
  is_waitlist_accepted?: boolean;
  /**
   * The places booked. A free time takes exactly one entry, without a class.
   */
  places: BookingPlace[];
  /**
   * CRM contact id of the person served, when it is not the customer.
   */
  recipient_contact_id?: string;
}

/**
 * Details of the proposed booking to review before creating it.
 */
export interface CreateBookingReview {
  /**
   * People serving beside the main person; their ids are in resource_ids too. Absent without any.
   */
  additional_staff?: ReviewedStaff[];
  /**
   * Time after which a cancellation by the customer is late.
   */
  cancellation_deadline_at: string;
  /**
   * Id of the contact who books.
   */
  contact_id: string;
  /**
   * End of the appointment.
   */
  end_at: string;
  /**
   * How long a pending booking is held, in seconds; the hold ends at the start of the appointment at the
   * latest. Absent for other statuses.
   */
  hold_seconds?: number;
  /**
   * Whether staff is still to be assigned.
   */
  is_unassigned: boolean;
  /**
   * Fingerprint of the meeting link. Absent without a link.
   */
  meeting_link_hash?: string;
  /**
   * Messages that will be queued for the customer.
   */
  messages: ReviewedMessage[];
  /**
   * Why no message is queued. Absent when there are messages.
   */
  no_message_reason?: NoMessageReason;
  /**
   * Codes of the rules the booking breaks without being refused.
   */
  notice_codes: string[];
  /**
   * Id of the session. Absent when a free time is booked.
   */
  occurrence_id?: string;
  /**
   * Id of the service.
   */
  offering_id: string;
  /**
   * Id of the outlet. Absent without outlets.
   */
  outlet_id?: string;
  /**
   * Number of places booked.
   */
  place_count: number;
  /**
   * Price of the booking.
   */
  price: AcceptedPriceOutput;
  /**
   * Ids of the assigned staff, rooms and equipment.
   */
  resource_ids: string[];
  /**
   * Start of the appointment.
   */
  start_at: string;
  /**
   * Status the new booking gets. A pending one is cancelled unless staff confirm it in the web app before
   * its hold ends, and the customer may be told.
   */
  status: BookingStatus;
  /**
   * Time zone of the appointment.
   */
  time_zone: string;
}

/**
 * A success warning of createBooking, discriminated by code: one of APPOINTMENT_CUSTOMER_OVERLAP, APPOINTMENT_LEAD, APPOINTMENT_PERSON_OVERLAP.
 */
export type CreateBookingWarning = AppointmentCustomerOverlapWarning | AppointmentLeadWarning | AppointmentPersonOverlapWarning;

export interface CreateWriteInputs {
  /**
   * The price shown.
   */
  accepted_terms: SentTermsOutput;
  /**
   * Ties the booking to the preview. A delegated login or an API key has to
   * send it.
   */
  expected_review_digest: string;
}

/**
 * ISO 4217 currency code.
 */
export type Currency = "AED" | "AFN" | "ALL" | "AMD" | "ANG" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BDT" | "BGN" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BOV" | "BRL" | "BSD" | "BTN" | "BWP" | "BYN" | "BZD" | "CAD" | "CDF" | "CHE" | "CHF" | "CHW" | "CLF" | "CLP" | "CNH" | "CNY" | "COP" | "COU" | "CRC" | "CUC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EGP" | "ERN" | "ETB" | "EUR" | "FJD" | "FKP" | "GBP" | "GEL" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HTG" | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRU" | "MUR" | "MVR" | "MWK" | "MXN" | "MXV" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SLE" | "SLL" | "SOS" | "SRD" | "SSP" | "STN" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USN" | "UYI" | "UYU" | "UYW" | "UZS" | "VED" | "VES" | "VND" | "VUV" | "WST" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XDR" | "XOF" | "XPD" | "XPF" | "XPT" | "XSU" | "XUA" | "XXX" | "YER" | "ZAR" | "ZMW" | "ZWL" | (string & {});

export type CustomerAction = "amend" | "book" | "cancel" | "reschedule" | (string & {});

export interface CustomerActionDetails {
  /**
   * The action the service does not offer to customers.
   */
  action: CustomerAction;
}

/**
 * What happens to a booking customers make themselves: auto_confirm (confirmed at
 * once) or staff_review (staff confirm it).
 */
export type CustomerConfirmationPolicy = "auto_confirm" | "staff_review" | (string & {});

export interface CustomerUpcomingLimitDetails {
  /**
   * Most upcoming appointments a customer may hold.
   */
  limit: number;
}

/**
 * Details of a delegated access refusal.
 */
export interface DelegatedAccessDeniedDetails {
  /**
   * Permission keys the delegated access lacks; set with reason
   * missing_permissions.
   */
  missing_permissions?: string[];
  reason: DelegatedAccessDenyReason;
}

/**
 * Why a request made with delegated access was refused.
 */
export type DelegatedAccessDenyReason = "audience_mismatch" | "credential_location" | "effect_not_allowed" | "expansion_not_allowed" | "feature_not_entitled" | "filter_not_allowed" | "impersonation_not_allowed" | "kind_not_allowed" | "missing_permissions" | "organization_key_not_admitted" | "organization_mismatch" | "outlet_not_allowed" | "principal_inactive" | "route_not_allowed" | "target_mismatch" | (string & {});

/**
 * Details of the DELEGATED_ACCESS_INACTIVE error.
 */
export interface DelegatedAccessInactiveDetails {
  reason: DelegatedAccessInactiveReason;
}

/**
 * Why a delegated access credential is no longer active.
 */
export type DelegatedAccessInactiveReason = "expired" | "idle" | "revoked" | (string & {});

/**
 * Details of the DELEGATED_ACCESS_UNSUPPORTED error: the client supports too old a
 * delegated access version.
 */
export interface DelegatedAccessUnsupportedDetails {
  contract_version: number;
}

export interface EffectiveAppointmentSetting {
  /**
   * What happens when a booking is cancelled or changed after its cancellation deadline. block:
   * refused. confirm: only staff may accept it, in the web app.
   */
  cancel_cutoff_enforcement: PolicyEnforcement;
  /**
   * The cancellation deadline of a booking, in minutes before the start. 0 means up to the start.
   */
  cancellation_cutoff_minutes: number;
  /**
   * Check-in closes this many minutes after the end.
   */
  check_in_after_minutes: number;
  /**
   * Check-in opens this many minutes before the start.
   */
  check_in_before_minutes: number;
  /**
   * Minutes kept free after each appointment for cleanup.
   */
  cleanup_buffer_minutes: number;
  /**
   * What happens for a time on a closure such as a holiday. block: refused. confirm: only staff may
   * accept it, in the web app.
   */
  closed_exception_enforcement: PolicyEnforcement;
  /**
   * For bookings customers make themselves, for example in chat. auto_confirm: confirmed at once.
   * staff_review: staff confirm them.
   */
  customer_confirmation_policy: CustomerConfirmationPolicy;
  /**
   * What happens when a customer would have two appointments at once. block: refused. confirm: only
   * staff may accept it, in the web app. notify: accepted with a warning. allow: not checked.
   */
  customer_overlap_enforcement: PolicyEnforcement;
  /**
   * Start times fall on multiples of this many minutes, counted from midnight in the zone.
   */
  grid_minutes: number;
  /**
   * How many days ahead of today can be booked.
   */
  horizon_days: number;
  /**
   * What happens for a time further ahead than horizon_days. block: refused. confirm: only staff may
   * accept it, in the web app. allow: not checked.
   */
  horizon_enforcement: PolicyEnforcement;
  /**
   * Whether a make-up booking costs nothing.
   */
  is_makeup_free: boolean;
  /**
   * Whether a make-up must be in the same series as the missed session.
   */
  is_makeup_same_series_only: boolean;
  /**
   * Whether booking status messages to customers are really sent: a messaging channel is set and
   * they are switched on.
   */
  is_status_messaging_active: boolean;
  /**
   * Most sessions of a series that may already be missed when a customer joins it late.
   */
  late_enrollment_max_missed: number;
  /**
   * What happens with less notice than lead_minutes. block: refused. confirm: only staff may accept
   * it, in the web app. notify: staff get a warning, anyone else is treated as with confirm. allow:
   * not checked.
   */
  lead_enforcement: PolicyEnforcement;
  /**
   * Shortest notice before the start, in minutes.
   */
  lead_minutes: number;
  /**
   * Days after a missed session within which a make-up session can be booked. 0 means no make-ups.
   */
  makeup_window_days: number;
  /**
   * A booking can be marked as a no-show from this many minutes after the start.
   */
  no_show_after_minutes: number;
  /**
   * Marking a no-show closes this many minutes after the end.
   */
  no_show_close_after_minutes: number;
  /**
   * What happens for a start time that is not on the grid of grid_minutes. block: refused. confirm:
   * only staff may accept it, in the web app. allow: not checked.
   */
  off_grid_enforcement: PolicyEnforcement;
  /**
   * What happens for a time outside opening hours. block: refused. confirm: only staff may accept
   * it, in the web app.
   */
  outside_hours_enforcement: PolicyEnforcement;
  /**
   * How long, in seconds, an unconfirmed booking holds its place before it lapses; it lapses at the
   * start at the latest.
   */
  pending_booking_ttl_seconds: number;
  /**
   * What happens when a staff member would have two appointments at once. block: refused. confirm:
   * only staff may accept it, in the web app. notify: accepted with a warning. allow: not checked.
   */
  person_overlap_enforcement: PolicyEnforcement;
  /**
   * Minutes kept free before each appointment for preparation.
   */
  setup_buffer_minutes: number;
  /**
   * Most bookings on the waiting list of one session. 0 means no waiting list.
   */
  waitlist_limit: number;
  /**
   * How long, in seconds, a waiting customer has to accept a place offered.
   */
  waitlist_offer_ttl_seconds: number;
  /**
   * IANA time zone the rules are applied in.
   */
  zone: string;
}

export interface EffectiveDay {
  /**
   * Calendar date in the time zone of the week.
   */
  date: string;
  /**
   * The day cut into open and closed spans, in time order.
   * One a minute at most, over 26 hours on the longest day of a clock change (Antarctica/Troll).
   */
  intervals: EffectiveInterval[];
}

export interface EffectiveInterval {
  /**
   * End of the span (UTC), not included.
   */
  end_at: string;
  /**
   * Set when a dated exception decides instead of the weekly hours: open (extra opening), closed
   * (closure such as a holiday) or busy (time blocked, such as time off).
   */
  exception?: string;
  /**
   * Whether it is open for appointments by opening hours. Existing bookings are not considered.
   */
  is_open: boolean;
  /**
   * Whose hours decide this span: organization, outlet or resource.
   */
  level: HoursLevel;
  /**
   * Start of the span (UTC).
   */
  start_at: string;
}

export interface EffectiveWeek {
  /**
   * Seven days from from_date. With exactly one resource_id they are that resource; otherwise those
   * of the outlet or organization.
   */
  days: EffectiveDay[];
  /**
   * Hours of the outlet or organization. Present only with resource_id.
   */
  outlet_week?: ResolvedWeek;
  /**
   * Hours of each requested resource. Present only with resource_id.
   */
  resource_weeks?: ResourceEffectiveWeek[];
  /**
   * IANA time zone of days.
   */
  zone: string;
}

/**
 * How a finding applies: block refuses the request and cannot be waived;
 * confirm refuses it until a permitted caller acknowledges the finding and,
 * where the finding asks for one, gives a reason; notify does not refuse and is reported as a warning.
 */
export type Enforcement = "block" | "confirm" | "notify" | (string & {});

/**
 * Whether what a requirement takes may serve other appointments at the same
 * time: exclusive or shareable.
 */
export type Engagement = "exclusive" | "shareable" | (string & {});

/**
 * FeatureKey identifies one feature that a plan can include, such as
 * "crm.access". An operation that requires a feature outside the organization's
 * plan is refused, and the refusal names the missing features.
 */
export type FeatureKey = "agentic.access" | "appointment.access" | "billing.access" | "commission.access" | "crm.access" | "form.access" | "inference.access" | "inventory.access" | "knowledge.access" | "marketing.access" | "messaging.access" | "pages.access" | "pos.access" | "workflow.access" | (string & {});

/**
 * Details of the FEATURE_NOT_ENTITLED error.
 */
export interface FeatureNotEntitledDetails {
  /**
   * Required feature keys that the organization does not hold, sorted.
   */
  missing_features: FeatureKey[];
}

/**
 * The policy outcome of the finding: block refuses the request, confirm refuses it until a permitted caller confirms, notify never refuses. Treat an unknown value as a refusal: offer no confirmation and do not write.
 */
export type FindingEnforcement = "block" | "confirm" | "notify" | (string & {});

/**
 * The setting a finding's rule comes from; present only for callers allowed to read it.
 */
export interface FindingGovernedBy {
  /**
   * The scope whose value applied.
   */
  effective_scope: string;
  /**
   * The scope's identifier; absent for the default layer.
   */
  scope_id?: string;
  /**
   * The setting the rule comes from.
   */
  setting: string;
}

export interface FixedDurationOutput {
  kind: "fixed";
  /**
   * Length of an appointment in minutes.
   */
  minutes: number;
}

/**
 * Whose opening hours decide: organization, outlet or resource (a staff member,
 * room or equipment).
 */
export type HoursLevel = "organization" | "outlet" | "resource" | (string & {});

export type Language = string;

export interface MakeupRefusalDetails {
  /**
   * JSON pointer to the refused part of the request.
   */
  pointer: string;
}

/**
 * The current booking and the proposed changes to review before moving it.
 */
export interface MoveBookingReview {
  /**
   * People serving beside the main person before the move; their ids are in resource_ids too. Absent without any.
   */
  additional_staff?: ReviewedStaff[];
  /**
   * Id of the booking.
   */
  booking_id: string;
  /**
   * Version of the booking.
   */
  booking_version: number;
  /**
   * Time after which a cancellation by the customer is late.
   */
  cancellation_deadline_at: string;
  /**
   * Id of the contact who booked.
   */
  contact_id: string;
  /**
   * End of the appointment.
   */
  end_at: string;
  /**
   * Whether waitlisted customers may be told that a place is free.
   */
  has_waitlist_notice: boolean;
  /**
   * Whether staff is still to be assigned after the move.
   */
  is_new_unassigned: boolean;
  /**
   * Whether staff is still to be assigned.
   */
  is_unassigned: boolean;
  /**
   * Fingerprint of the meeting link. Absent without a link.
   */
  meeting_link_hash?: string;
  /**
   * Messages that will be queued for the customer.
   */
  messages: ReviewedMessage[];
  /**
   * People serving beside the main person after the move. Absent without any.
   */
  new_additional_staff?: ReviewedStaff[];
  /**
   * Time after which a cancellation is late, after the move.
   */
  new_cancellation_deadline_at: string;
  /**
   * End after the move.
   */
  new_end_at: string;
  /**
   * Fingerprint of the meeting link after the move. Absent without a link.
   */
  new_meeting_link_hash?: string;
  /**
   * Id of the session or time after the move.
   */
  new_occurrence_id: string;
  /**
   * Price after the move.
   */
  new_price: AcceptedPriceOutput;
  /**
   * Ids of the staff, rooms and equipment after the move.
   */
  new_resource_ids: string[];
  /**
   * Start after the move.
   */
  new_start_at: string;
  /**
   * Time zone of the appointment after the move.
   */
  new_time_zone: string;
  /**
   * Why no message is queued. Absent when there are messages.
   */
  no_message_reason?: NoMessageReason;
  /**
   * Codes of the rules the move breaks without being refused.
   */
  notice_codes: string[];
  /**
   * Id of the session or time booked.
   */
  occurrence_id: string;
  /**
   * Id of the service.
   */
  offering_id: string;
  /**
   * Id of the outlet. Absent without outlets.
   */
  outlet_id?: string;
  /**
   * Price of the booking.
   */
  price: AcceptedPriceOutput;
  /**
   * Who asked for the move.
   */
  requested_by: MoveRequester;
  /**
   * Ids of the assigned staff, rooms and equipment.
   */
  resource_ids: string[];
  /**
   * Start of the appointment.
   */
  start_at: string;
  /**
   * Time zone of the appointment.
   */
  time_zone: string;
}

export type MoveRequester = "business" | "customer" | (string & {});

export type MoveRequesterParam = "business" | "customer";

export interface MoveWriteInputs {
  /**
   * The price shown. Only for a move the customer asked for.
   */
  accepted_terms?: SentTermsOutput;
  /**
   * Ties the move to the preview. A delegated login or an API key has to send
   * it.
   */
  expected_review_digest: string;
  /**
   * Version of the booking that was shown.
   */
  expected_version: number;
}

/**
 * Why no message will be queued for the customer.
 */
export type NoMessageReason = "no_channel" | "nothing_changed" | "status_messages_off" | "waitlisted" | (string & {});

export interface OccurrenceLocalized {
  /**
   * The label in the best available language for the request, or as
   * originally written when there is none, with the language it is in.
   */
  label?: Valuestring;
}

export interface Offering {
  /**
   * Category of the service. Absent when it has none.
   */
  category_id?: string;
  /**
   * The lowest amount a customer may pay for a single appointment (for each place when basis is per_place), counting
   * the own prices of active staff, rooms and equipment; has_varying_prices true means it depends on who or what
   * is chosen. A starting price, not a quote: not every time or length has it, as the cheapest one may be picked only
   * when the others are busy. It is the service's own price when none has an own price, also when nobody is active.
   * Absent for a scheduled or inactive service: show price then.
   */
  display_price?: Price;
  /**
   * How long one appointment lasts: a fixed length (kind fixed) or a range of lengths (kind range).
   */
  duration: FixedDurationOutput | RangeDurationOutput;
  /**
   * Id of the service. Use it as offering_id in availability.
   */
  id: string;
  /**
   * Whether the service is offered now. An inactive service has no free times.
   */
  is_active: boolean;
  /**
   * The service name in the language chosen for this request, and which language that is.
   */
  localized: OfferingLocalized;
  /**
   * How the service is booked. on_demand: the customer picks a free time. scheduled: the customer
   * takes places in a session set in advance.
   */
  mode: OfferingMode;
  /**
   * Name of the service.
   */
  name: string;
  /**
   * Outlet that offers the service. Absent for a service that belongs to no outlet.
   */
  outlet_id?: string;
  /**
   * Most places (people) one search or booking may ask for.
   */
  party_max: number;
  /**
   * Fewest places (people) one search or booking may ask for.
   */
  party_min: number;
  /**
   * The service's own price. A staff member, room or equipment may have an own price, charged instead when it is
   * chosen for the requirement; seat types priced per_place keep theirs. People added to a booking change neither price
   * nor length. Read it in requirements.members.price when getting one service, or display_price of an availability
   * time. The binding price is fixed when the booking is made.
   */
  price: Price;
  /**
   * What one appointment needs, one entry per requirement: staff, rooms or equipment.
   */
  requirements_summary: OfferingRequirementSummary[];
  /**
   * Language the service texts were written in.
   */
  source_language: Language;
}

/**
 * A group of services.
 */
export interface OfferingCategory {
  /**
   * When the category was created (UTC).
   */
  create_at: string;
  /**
   * Description of the category. Empty when there is none.
   */
  description: string;
  /**
   * Id of the category.
   */
  id: string;
  /**
   * Whether the category is in use.
   */
  is_active: boolean;
  /**
   * The category name in the language chosen for this request, and which language that is.
   */
  localized: OfferingCategoryLocalized;
  /**
   * Name of the category.
   */
  name: string;
  /**
   * Organization that owns the category.
   */
  organization_id?: string;
  /**
   * Outlet the category belongs to. Absent for a category that belongs to no outlet.
   */
  outlet_id?: string;
  /**
   * Language the category texts were written in.
   */
  source_language: Language;
  /**
   * When the category was last changed (UTC).
   */
  update_at: string;
}

export interface OfferingCategoryLocalized {
  /**
   * The name in the best available language for the request, or as
   * originally written when there is none, with the language it is in.
   */
  name?: Valuestring;
}

export interface OfferingDetail {
  /**
   * Category of the service. Absent when it has none.
   */
  category_id?: string;
  /**
   * The lowest amount a customer may pay for a single appointment (for each place when basis is per_place), counting
   * the own prices of active staff, rooms and equipment; has_varying_prices true means it depends on who or what
   * is chosen. A starting price, not a quote: not every time or length has it, as the cheapest one may be picked only
   * when the others are busy. It is the service's own price when none has an own price, also when nobody is active.
   * Absent for a scheduled or inactive service: show price then.
   */
  display_price?: Price;
  /**
   * How long one appointment lasts: a fixed length (kind fixed) or a range of lengths (kind range).
   */
  duration: FixedDurationOutput | RangeDurationOutput;
  /**
   * Id of the service. Use it as offering_id in availability.
   */
  id: string;
  /**
   * Whether the service is offered now. An inactive service has no free times.
   */
  is_active: boolean;
  /**
   * The service name in the language chosen for this request, and which language that is.
   */
  localized: OfferingLocalized;
  /**
   * How the service is booked. on_demand: the customer picks a free time. scheduled: the customer
   * takes places in a session set in advance.
   */
  mode: OfferingMode;
  /**
   * Name of the service.
   */
  name: string;
  /**
   * Outlet that offers the service. Absent for a service that belongs to no outlet.
   */
  outlet_id?: string;
  /**
   * Most places (people) one search or booking may ask for.
   */
  party_max: number;
  /**
   * Fewest places (people) one search or booking may ask for.
   */
  party_min: number;
  /**
   * Consecutive parts of one appointment, in order. Empty when the service is not split into parts.
   */
  phases: CatalogPhaseOutput[];
  /**
   * Seat types of the service, each with its own price and number of places. Absent when the service
   * has none.
   */
  place_classes?: OfferingPlaceClass[];
  /**
   * The service's own price. A staff member, room or equipment may have an own price, charged instead when it is
   * chosen for the requirement; seat types priced per_place keep theirs. People added to a booking change neither price
   * nor length. Read it in requirements.members.price when getting one service, or display_price of an availability
   * time. The binding price is fixed when the booking is made.
   */
  price: Price;
  /**
   * What one appointment needs and who or what can fill each need.
   */
  requirements: OfferingRequirement[];
  /**
   * Language the service texts were written in.
   */
  source_language: Language;
}

/**
 * The service texts in the language chosen for the request.
 */
export interface OfferingLocalized {
  /**
   * The name in the best available language for the request, or as
   * originally written when there is none, with the language it is in.
   */
  name?: Valuestring;
}

export interface OfferingMemberOutput {
  /**
   * Length of the appointment in minutes when this one is chosen for the requirement. Absent when the service
   * duration applies. People added to a booking do not change it.
   */
  duration_minutes?: number;
  /**
   * Own price when this one is chosen for the requirement, as a decimal amount in the currency of the service.
   * Absent when the service price applies. People added to a booking do not change it.
   */
  price?: string;
  /**
   * Id of the staff member, room or equipment (see resources).
   */
  resource_id: string;
}

/**
 * How a service is booked: on_demand (the customer picks a free time) or
 * scheduled (the customer takes places in a session set in advance).
 */
export type OfferingMode = "on_demand" | "scheduled" | (string & {});

/**
 * How a service is booked: on_demand (the customer picks a free time) or
 * scheduled (the customer takes places in a session set in advance).
 */
export type OfferingModeParam = "on_demand" | "scheduled";

export interface OfferingRequirement {
  /**
   * exclusive: the appointment takes each chosen one for itself. shareable: it may run at the same
   * time as other shareable appointments of the same one. Only shareable appointments count against
   * the concurrent_limit of the chosen ones.
   */
  engagement: Engagement;
  /**
   * Id of the requirement. Use it in availability choices.
   */
  id: string;
  /**
   * What is needed: person (staff, someone who performs the service), space (a room or place) or
   * equipment.
   */
  kind: ResourceKind;
  /**
   * The staff, rooms or equipment that can fill this requirement.
   */
  members: OfferingMemberOutput[];
  /**
   * Which entries of phases this requirement is busy in, counted from 0. Empty means the whole
   * appointment.
   */
  phase_positions: number[];
  /**
   * How many of the members one appointment needs.
   */
  quantity: number;
}

export interface OfferingRequirementSummary {
  /**
   * How many staff, rooms or equipment are set up to fill this requirement.
   */
  any_of_count: number;
  /**
   * What is needed: person (staff, someone who performs the service), space (a room or place) or
   * equipment.
   */
  kind: ResourceKind;
  /**
   * How many of them one appointment needs.
   */
  quantity: number;
}

/**
 * Details of the PAGINATION_CURSOR_INVALID error.
 */
export interface PaginationCursorInvalidDetails {
  reason: PaginationCursorReason;
}

/**
 * Why the pagination cursor was refused.
 */
export type PaginationCursorReason = "malformed" | "query_mismatch" | "sort_mismatch" | "version" | (string & {});

/**
 * Details of the PAGINATION_PARAMS_INVALID error.
 */
export interface PaginationParamsInvalidDetails {
  /**
   * Largest number of rows a page request may skip; set with reason
   * offset_too_large.
   */
  max_offset?: number;
  reason: PaginationParamsReason;
}

/**
 * Why the pagination parameters were refused.
 */
export type PaginationParamsReason = "offset_too_large" | "selector_conflict" | "sort_not_seekable" | "sort_unknown" | "total_invalid" | (string & {});

export interface PlaceClassChoice {
  /**
   * Name of the class.
   */
  label: string;
  /**
   * Id of the class in this session.
   */
  place_class_id: string;
  /**
   * Id of the service's class it was made from.
   */
  template_id?: string;
}

export interface PlaceClassLocalized {
  /**
   * The label in the best available language for the request, or as
   * originally written when there is none, with the language it is in.
   */
  label?: Valuestring;
}

export interface PlaceClassRequiredDetails {
  /**
   * The classes to choose from.
   */
  place_classes: PlaceClassChoice[];
  /**
   * JSON pointer to the part of the request that needs a class.
   */
  pointer: string;
}

/**
 * The number of places selected for one seat type.
 */
export interface PlaceSelection {
  /**
   * Id of the class (seat type) of these places.
   */
  place_class_id?: string;
  /**
   * Number of places.
   */
  quantity: number;
}

/**
 * A seat type of a service.
 */
export interface OfferingPlaceClass {
  /**
   * Id of the seat type.
   */
  id: string;
  /**
   * Name of the seat type.
   */
  label: string;
  /**
   * The label in the language chosen for this request, and which language that is.
   */
  localized: PlaceClassLocalized;
  /**
   * Price of one place of this type, as a decimal amount in the currency of the service.
   */
  price: string;
  /**
   * Language the label was written in.
   */
  source_language: Language;
}

/**
 * What a rule does when a booking breaks it: block, confirm, notify or allow.
 */
export type PolicyEnforcement = "allow" | "block" | "confirm" | "notify" | (string & {});

export interface PreviewBookingParam {
  /**
   * CRM contact id of the customer who books.
   */
  contact_id: string;
  /**
   * Session or free time to book.
   */
  destination: PrivateBookingDestination | ScheduledBookingDestination;
  /**
   * True, or left out, creates the booking as confirmed. False holds it as pending until staff confirm it in
   * the web app; otherwise it is cancelled when the hold ends, and the customer may be told. With
   * is_waitlist_accepted a full session puts the booking on the waitlist, and true is refused.
   */
  is_confirmed_immediately?: boolean | null;
  /**
   * True joins the waitlist when the session is full.
   */
  is_waitlist_accepted?: boolean;
  /**
   * The places booked. A free time takes exactly one entry, without a class.
   */
  places: BookingPlace[];
  /**
   * CRM contact id of the person served, when it is not the customer.
   */
  recipient_contact_id?: string;
}

export interface PreviewCancelBookingParam {
  /**
   * Why it is cancelled, in the caller's words. The customer may see it. Send
   * this or reason_code.
   */
  reason?: string;
  /**
   * A preset reason, worded in the customer's language. Send this or reason.
   */
  reason_code?: CancelReasonCode;
  /**
   * Who asked for the cancellation: the customer or the business.
   */
  requested_by: MoveRequesterParam;
}

export interface PreviewRecordBookingParam {
  /**
   * CRM contact id of the customer who booked.
   */
  contact_id: string;
  /**
   * The appointment that took place.
   */
  destination: RecordedDestination;
  /**
   * One place: [{"quantity": 1}].
   */
  places: RecordedPlace[];
  /**
   * CRM contact id of the person served, when it is not the customer.
   */
  recipient_contact_id?: string;
}

export interface PreviewRescheduleBookingParam {
  /**
   * Session or free time to move to.
   */
  destination: PrivateBookingDestination | ScheduledBookingDestination;
  /**
   * Who asked for the move: the customer or the business.
   */
  requested_by: MoveRequesterParam;
}

export interface Price {
  /**
   * The price to show, not a quote: the binding price is fixed when the booking is made. For a scheduled service and
   * for a session this is the lowest price if prices differ by seat type. For an on_demand service, price on the
   * service is its own price for a single appointment, and a staff member, room or equipment chosen for a requirement
   * may have a different one, which display_price counts.
   */
  amount: string;
  /**
   * per_party: one price for the whole booking. per_place: the price is for each place.
   */
  basis: PriceBasis;
  /**
   * ISO 4217 currency code of amount.
   */
  currency: Currency | null;
  /**
   * Whether seat types of a scheduled service or of a session have different prices; amount is then the lowest.
   * In price of an on_demand service it is always false, and says nothing about prices by the staff, room or equipment
   * chosen for a requirement. In display_price of a service it is true when they differ, and amount is the lowest.
   */
  has_varying_prices: boolean;
}

/**
 * What a price is for: per_party (the whole booking) or per_place (each place).
 */
export type PriceBasis = "per_party" | "per_place" | (string & {});

export interface PrivateBookingDestination {
  /**
   * People who serve beside the one staff member that the service asks for; a service that asks for no person or
   * for several takes none. New and recorded bookings only: a move keeps who was added.
   */
  additional_staff?: AdditionalStaffEntry[] | null;
  /**
   * Staff, rooms and equipment picked, one entry per requirement. What is left out is assigned by the service.
   */
  choices?: ResourceChoice[] | null;
  /**
   * Length in minutes, one the service offers.
   */
  duration_minutes: number;
  kind: "on_demand";
  /**
   * Id of the service to book.
   */
  offering_id: string;
  /**
   * Start time, as an RFC 3339 time with offset.
   */
  start_at: string;
}

export interface RangeDurationOutput {
  kind: "range";
  /**
   * Longest length in minutes.
   */
  max_minutes: number;
  /**
   * Shortest length in minutes.
   */
  min_minutes: number;
  /**
   * Step in minutes between allowed lengths, counted from min_minutes.
   */
  step_minutes: number;
}

/**
 * What one request to an operation costs against the per-minute API rate limit,
 * in points: read 1, write 5, send 5, heavy 10, batch 20. Each operation shows
 * its class and points in x-gd-rate. When a request is refused with
 * RATE_LIMITED, wait for retry_after_ms before retrying.
 */
export type RateClass = "batch" | "heavy" | "read" | "send" | "write" | (string & {});

/**
 * The per-minute limit a request counts against. sold: your organization's API
 * allowance (your own if you have no organization), counted in points. web:
 * your use of the GatherDeal web apps, counted as one per request.
 */
export type RateLimitBudget = "sold" | "web" | (string & {});

/**
 * The API rate limit that refused the request. The refused request changed
 * nothing: wait for retry_after_ms, then send it again. A RATE_LIMITED response
 * from any other limit has no details.
 */
export interface RateLimitedDetails {
  /**
   * The limit that was exceeded.
   */
  budget?: RateLimitBudget;
  /**
   * The class of the refused operation.
   */
  class?: RateClass;
  /**
   * What the refused request costs, in the same unit as limit: points for the
   * sold budget, 1 request for the web budget.
   */
  cost?: number;
  /**
   * The most that can be used per minute: points for the sold budget,
   * requests for the web budget.
   */
  limit?: number;
}

/**
 * Include the terms returned by the preview when recording the appointment. If the terms have changed, the request is refused.
 */
export interface RecordBookingWriteInputs {
  /**
   * The terms that the preview of this recording returned. The write is refused when they have changed.
   */
  accepted_terms: SentTermsOutput;
}

/**
 * A finding of recordPastBooking, discriminated by code: one of APPOINTMENT_CLOSED_EXCEPTION, APPOINTMENT_CUSTOMER_OVERLAP, APPOINTMENT_HORIZON, APPOINTMENT_LEAD, APPOINTMENT_OFF_GRID, APPOINTMENT_OUTSIDE_HOURS, APPOINTMENT_PERSON_OVERLAP, APPOINTMENT_SPACE_CAPACITY, APPOINTMENT_STAFF_CAPACITY.
 */
export type RecordPastBookingFinding = AppointmentClosedExceptionFinding | AppointmentCustomerOverlapFinding | AppointmentHorizonFinding | AppointmentLeadFinding | AppointmentOffGridFinding | AppointmentOutsideHoursFinding | AppointmentPersonOverlapFinding | AppointmentSpaceCapacityFinding | AppointmentStaffCapacityFinding;

export interface RecordPastBookingRequest {
  /**
   * The terms that the preview of this recording returned. The write is refused when they have changed.
   */
  accepted_terms: SentTerms;
  /**
   * CRM contact id of the customer who booked.
   */
  contact_id: string;
  /**
   * The appointment that took place.
   */
  destination: RecordedDestination;
  /**
   * Why it is recorded afterwards. Kept on the booking's history.
   */
  note: string;
  /**
   * Whether the customer attended or did not show up.
   */
  outcome: RecordedOutcome;
  /**
   * One place: [{"quantity": 1}].
   */
  places: RecordedPlace[];
  /**
   * CRM contact id of the person served, when it is not the customer.
   */
  recipient_contact_id?: string;
}

/**
 * A success warning of recordPastBooking, discriminated by code: one of APPOINTMENT_CLOSED_EXCEPTION, APPOINTMENT_CUSTOMER_OVERLAP, APPOINTMENT_OFF_GRID, APPOINTMENT_OUTSIDE_HOURS, APPOINTMENT_PERSON_OVERLAP.
 */
export type RecordPastBookingWarning = AppointmentClosedExceptionWarning | AppointmentCustomerOverlapWarning | AppointmentOffGridWarning | AppointmentOutsideHoursWarning | AppointmentPersonOverlapWarning;

/**
 * The on-demand service performed, when it started, how long it lasted and which staff and resources were involved.
 */
export interface RecordedDestination {
  /**
   * People who served beside the one staff member that the service asks for.
   */
  additional_staff?: AdditionalStaffEntry[] | null;
  /**
   * Who and what served: one entry for each requirement of the service, except that no entry names staff when is_staff_unknown is true.
   */
  choices?: ResourceChoice[] | null;
  /**
   * How long it took, in minutes. It must have ended by now.
   */
  duration_minutes: number;
  /**
   * True records the appointment without naming staff, because who served is not known. Then choices names no staff.
   */
  is_staff_unknown?: boolean | null;
  /**
   * Always on_demand.
   */
  kind: OfferingModeParam;
  /**
   * Id of the service that was performed.
   */
  offering_id: string;
  /**
   * When the appointment started, as an RFC 3339 time with offset.
   */
  start_at: string;
}

export type RecordedOutcome = "attended" | "no_show";

/**
 * The single place for a completed appointment. Set quantity to 1.
 */
export interface RecordedPlace {
  /**
   * Always 1.
   */
  quantity: number;
}

/**
 * A finding of rescheduleBooking, discriminated by code: one of APPOINTMENT_CANCEL_CUTOFF, APPOINTMENT_CLOSED_EXCEPTION, APPOINTMENT_CUSTOMER_OVERLAP, APPOINTMENT_HORIZON, APPOINTMENT_LEAD, APPOINTMENT_OFF_GRID, APPOINTMENT_OUTSIDE_HOURS, APPOINTMENT_PERSON_OVERLAP, APPOINTMENT_SPACE_CAPACITY, APPOINTMENT_SPACE_OVERLAP, APPOINTMENT_STAFF_CAPACITY.
 */
export type RescheduleBookingFinding = AppointmentCancelCutoffFinding | AppointmentClosedExceptionFinding | AppointmentCustomerOverlapFinding | AppointmentHorizonFinding | AppointmentLeadFinding | AppointmentOffGridFinding | AppointmentOutsideHoursFinding | AppointmentPersonOverlapFinding | AppointmentSpaceCapacityFinding | AppointmentSpaceOverlapFinding | AppointmentStaffCapacityFinding;

export interface RescheduleBookingRequest {
  /**
   * The price shown. Only for a move the customer asked for.
   */
  accepted_terms?: SentTerms | null;
  /**
   * Session or free time to move to.
   */
  destination: PrivateBookingDestination | ScheduledBookingDestination;
  /**
   * Ties the write to the preview. A delegated login or an API key has to send
   * it.
   */
  expected_review_digest?: string;
  /**
   * Version of the booking that was shown.
   */
  expected_version: number;
  /**
   * Who asked for the move: the customer or the business. Never claim the customer did when they did not.
   */
  requested_by: MoveRequesterParam;
}

/**
 * A success warning of rescheduleBooking, discriminated by code: one of APPOINTMENT_CUSTOMER_OVERLAP, APPOINTMENT_LEAD, APPOINTMENT_PERSON_OVERLAP.
 */
export type RescheduleBookingWarning = AppointmentCustomerOverlapWarning | AppointmentLeadWarning | AppointmentPersonOverlapWarning;

export interface ResolvedWeek {
  /**
   * Seven days in order.
   */
  days: EffectiveDay[];
  /**
   * IANA time zone of these days.
   */
  zone: string;
}

export interface Resource {
  /**
   * Most people it takes at the same time in shareable appointments and sessions, over all outlets.
   * A booking counts with its whole party, a session with all its places, also unsold ones. An
   * exclusive appointment or session takes it whole: it does not count and is not limited by this.
   * Absent when no limit is set.
   */
  concurrent_limit?: number;
  /**
   * Id of the resource.
   */
  id: string;
  /**
   * Whether the resource is in use. An inactive one is not offered for new appointments.
   */
  is_active: boolean;
  /**
   * person (staff, someone who performs services), space (a room or place) or equipment.
   */
  kind: ResourceKind;
  /**
   * Display name of the resource.
   */
  label: string;
  /**
   * The label in the language chosen for this request, and which language that is.
   */
  localized: ResourceLocalized;
  /**
   * Outlet the resource belongs to. Absent for a resource that belongs to no outlet.
   */
  outlet_id?: string;
  /**
   * Most places (people) a room holds. Absent for staff and equipment, and when not set.
   */
  physical_capacity?: number;
  /**
   * Language the label was written in.
   */
  source_language: Language;
}

export interface ResourceChoice {
  /**
   * Id of the service requirement that is filled.
   */
  requirement_id?: string;
  /**
   * Id of the resource (person, room or equipment) that fills it.
   */
  resource_id?: string;
}

export interface ResourceEffectiveWeek {
  /**
   * Seven days in order.
   */
  days: EffectiveDay[];
  /**
   * Id of the resource.
   */
  resource_id: string;
  /**
   * IANA time zone of these days.
   */
  zone: string;
}

/**
 * What a resource is: person (staff, someone who performs services), space (a
 * room or place) or equipment.
 */
export type ResourceKind = "equipment" | "person" | "space" | (string & {});

/**
 * What a resource is: person (staff, someone who performs services), space (a
 * room or place) or equipment.
 */
export type ResourceKindParam = "equipment" | "person" | "space";

export interface ResourceListItem {
  /**
   * Most people it takes at the same time in shareable appointments and sessions, over all outlets.
   * A booking counts with its whole party, a session with all its places, also unsold ones. An
   * exclusive appointment or session takes it whole: it does not count and is not limited by this.
   * Absent when no limit is set.
   */
  concurrent_limit?: number;
  /**
   * Id of the resource.
   */
  id: string;
  /**
   * Whether the resource is in use. An inactive one is not offered for new appointments.
   */
  is_active: boolean;
  /**
   * person (staff, someone who performs services), space (a room or place) or equipment.
   */
  kind: ResourceKind;
  /**
   * Display name of the resource.
   */
  label: string;
  /**
   * The label in the language chosen for this request, and which language that is.
   */
  localized: ResourceLocalized;
  /**
   * Outlet the resource belongs to. Absent for a resource that belongs to no outlet.
   */
  outlet_id?: string;
  /**
   * Most places (people) a room holds. Absent for staff and equipment, and when not set.
   */
  physical_capacity?: number;
  /**
   * Language the label was written in.
   */
  source_language: Language;
}

export interface ResourceLocalized {
  /**
   * The label in the best available language for the request, or as
   * originally written when there is none, with the language it is in.
   */
  label?: Valuestring;
}

/**
 * The display name for an ID in the booking review.
 */
export interface ReviewLabel {
  /**
   * Id as it appears in review.
   */
  id: string;
  /**
   * Display name.
   */
  name: string;
}

/**
 * A message that will be queued for a customer if you proceed.
 */
export interface ReviewedMessage {
  /**
   * Id of the contact who receives it.
   */
  contact_id: string;
  /**
   * When it is sent. Absent for a message sent at once.
   */
  due_at?: string;
  /**
   * What the message tells the customer.
   */
  kind: BookingMessageKind;
}

/**
 * An additional staff member shown in the preview and when they serve.
 */
export interface ReviewedStaff {
  /**
   * together: serves for the whole appointment. takes_over: starts at the handover.
   */
  mode: StaffMode;
  /**
   * Id of the staff member.
   */
  resource_id: string;
  /**
   * Minutes from the appointment start to the handover. Only for takes_over.
   */
  start_offset_minutes?: number;
}

export interface ScheduledBookingDestination {
  kind: "scheduled";
  /**
   * Id of the session.
   */
  occurrence_id: string;
  /**
   * For a move only: the places by class in the new session. Without it the classes stay.
   */
  places?: PlaceSelection[] | null;
}

/**
 * The price in accepted_terms.
 */
export interface SentPrice {
  /**
   * Send back what the preview answered.
   */
  basis: string;
  /**
   * Send back what the preview answered.
   */
  currency: string;
  /**
   * Unique by series_index + place_class_id + unit_price.
   */
  lines: AcceptedLine[];
  /**
   * Total of all lines, as a decimal string.
   */
  total: string;
}

/**
 * The price in accepted_terms.
 */
export interface SentPriceOutput {
  /**
   * Send back what the preview answered.
   */
  basis: string;
  /**
   * Send back what the preview answered.
   */
  currency: string | null;
  /**
   * Unique by series_index + place_class_id + unit_price.
   */
  lines: AcceptedLineOutput[];
  /**
   * Total of all lines, as a decimal string.
   */
  total: string;
}

/**
 * The price you agree to. Send the accepted_terms that the preview answered,
 * unchanged.
 */
export interface SentTerms {
  /**
   * The agreed price.
   */
  price: SentPrice;
}

/**
 * The price you agree to. Send the accepted_terms that the preview answered,
 * unchanged.
 */
export interface SentTermsOutput {
  /**
   * The agreed price.
   */
  price: SentPriceOutput;
}

/**
 * Whether the additional staff member serves for the whole appointment or takes over partway through it.
 */
export type StaffMode = "takes_over" | "together" | (string & {});

/**
 * Whether a list response counts the matching rows: exact counts them, none
 * does not.
 */
export type TotalMode = "exact" | "none";

export interface UnassignedNotAllowedDetails {
  /**
   * policy: the settings do not allow booking before staff are assigned. offering: the service does
   * not allow it.
   */
  reason: UnassignedRefusal;
}

export type UnassignedRefusal = "offering" | "policy" | (string & {});

/**
 * Why a time is not available. Each field of this type names the values it can
 * hold.
 */
export type UnavailabilityReason = "already_ended" | "attendee_already_booked" | "booking_window_closed" | "capacity_unavailable" | "customer_overlap" | "no_availability_rule" | "offering_unavailable" | "outside_availability" | "place_class_retired" | (string & {});

/**
 * A field value together with the language it is in.
 */
export interface Valuestring {
  /**
   * Language the value is actually in, which may not be the requested one.
   */
  language: Language;
  /**
   * The value, in the language given by language.
   */
  value: string;
}

/**
 * What the bookings of a visit are: services (what one customer has in one
 * arrival) or guests (one booking for each of several people booked together, at
 * one time unless a guest was moved).
 */
export type VisitKind = "guests" | "services" | (string & {});

/**
 * The visit this booking belongs to and its position in the visit, when applicable.
 */
export interface VisitRef {
  /**
   * When the customer arrived (UTC). Absent until then.
   */
  arrived_at?: string;
  /**
   * Id of the visit.
   */
  id: string;
  /**
   * Whether the customer has arrived for the visit. A booking of an arrived visit stays confirmed until
   * it is completed. Always false for guests, who are checked in one by one.
   */
  is_arrived: boolean;
  /**
   * What the bookings of the visit are: services of one customer, or guests booked together.
   */
  kind: VisitKind;
  /**
   * Bookings of the visit that are pending, confirmed or checked in.
   */
  open_count: number;
  /**
   * Place of this booking among the counted services, by start, from 1. Absent for a cancelled or voided one,
   * and for guests, who are served side by side.
   */
  position?: number;
  /**
   * Bookings of the visit that are not cancelled or voided: one for each service, or for each guest.
   */
  service_count: number;
}
