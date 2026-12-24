// Generated from the GatherDeal public API contracts. Do not edit.

import * as op from "./operations.js";

/** The appointment API, version v1. */
export const service = {
  name: "appointment",
  version: "v1",
  baseURL: "https://api.gatherdeal.ai/appointment",
} as const;

/** Operations by member path. */
export const operations = {
  availability: {
    /**
     * Get an availability.
     *
     * Lists the times at which a service can be booked within a range of dates: free times of an on_demand service, or sessions with enough free places of a scheduled one.
     *
     * API keys and delegated logins get only times that need no staff confirmation: never a refused time, nor a session that conflicts with opening hours, time off or closures. Listing a time does not reserve it. Overlaps of a customer are checked only when attendee_id is given. An empty list may come without a reason, for example for an inactive service or dates outside the booking window. A large result can exceed the size limits of some clients: ask for a few days at a time.
     *
     * Requires one of the permissions `appointment.availability.read`, `appointment.booking.read`, `appointment.schedule.read`.
     */
    get: op.availabilityGet,
  },
  bookings: {
    /**
     * Cancel Booking
     *
     * Cancels a booking and may message the customer at once. Preview it first and send back the preview's write_inputs.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `appointment.booking.write`.
     */
    cancel: op.bookingsCancel,
    /**
     * Create a booking.
     *
     * Creates a booking for an existing CRM contact and may message the customer at once. The booking is confirmed unless is_confirmed_immediately is false: then it is pending until staff confirm it in the web app, else it is cancelled when the hold ends and the customer may be told. Preview it first and send back the preview's write_inputs.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `appointment.booking.write`.
     */
    create: op.bookingsCreate,
    /**
     * Get a booking.
     *
     * Returns one booking with its time, status, places and agreed price. The customer's name is given also to a caller that may not read customer records; phone numbers and e-mail addresses are never included.
     *
     * Requires the permissions `appointment.booking.read`.
     */
    get: op.bookingsGet,
    /**
     * List bookings.
     *
     * Lists bookings. sort takes one of start_at, -start_at, create_at, -create_at, pending_expires_at or -pending_expires_at; the last two list only pending bookings and need numbered pages. The customer's name is given also to a caller that may not read customer records; phone numbers and e-mail addresses are never included.
     *
     * Requires the permissions `appointment.booking.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.bookingsList,
    /**
     * Preview Cancel Booking
     *
     * Returns what cancelling this booking would do: its terms, findings and review. Nothing is written; the cancellation needs the returned write_inputs.
     *
     * Requires the permissions `appointment.booking.write`.
     */
    previewCancel: op.bookingsPreviewCancel,
    /**
     * Preview Booking
     *
     * Returns what creating this booking would do: its terms, findings and review. review.status says what the booking becomes: confirmed, unless is_confirmed_immediately is false or it joins the waitlist. A pending one is cancelled when review.hold_seconds end, unless staff confirm it in the web app, and the customer may be told. Nothing is written; the create needs the returned write_inputs.
     *
     * Requires the permissions `appointment.booking.write`.
     */
    previewCreate: op.bookingsPreviewCreate,
    /**
     * Preview Record Past Booking
     *
     * Returns the terms and scheduling findings of recording a past appointment. Nothing is written; the record needs the returned write_inputs. Needs the administrator permission.
     *
     * Requires the permissions `appointment.booking.administer`.
     *
     * Organization API keys are not accepted.
     */
    previewRecord: op.bookingsPreviewRecord,
    /**
     * Preview Reschedule Booking
     *
     * Returns what moving this booking would do: its terms, findings and review. Nothing is written; the move needs the returned write_inputs.
     *
     * Requires the permissions `appointment.booking.write`.
     */
    previewReschedule: op.bookingsPreviewReschedule,
    /**
     * Record Past Booking
     *
     * Records an appointment that has already ended. Sends nothing to the customer. Needs the administrator permission. Use one idempotency key per source record.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `appointment.booking.administer`.
     *
     * Organization API keys are not accepted.
     */
    record: op.bookingsRecord,
    /**
     * Reschedule Booking
     *
     * Moves a booking to another session or time and may message the customer at once. Preview it first and send back the preview's write_inputs.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `appointment.booking.write`.
     */
    reschedule: op.bookingsReschedule,
  },
  effectiveWeeks: {
    /**
     * Get an effective week.
     *
     * Returns the opening hours of seven days as they apply, with closures, extra openings and time off taken into account. Existing bookings are not considered: use availability to find free times.
     *
     * Requires one of the permissions `appointment.availability.read`, `appointment.booking.read`, `appointment.schedule.read`.
     */
    get: op.effectiveWeeksGet,
  },
  offeringCategories: {
    /**
     * Get an offering category.
     *
     * Returns one category of services.
     *
     * Requires one of the permissions `appointment.booking.read`, `appointment.offering_category.read`, `appointment.schedule.read`.
     */
    get: op.offeringCategoriesGet,
    /**
     * List offering categories.
     *
     * Lists the categories that group services.
     *
     * Requires one of the permissions `appointment.booking.read`, `appointment.offering_category.read`, `appointment.schedule.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.offeringCategoriesList,
  },
  offerings: {
    /**
     * Get an offering detail.
     *
     * Returns one service with its requirements, the staff, rooms or equipment that can fill them, its parts and its seat types. Use it to learn what to send to availability. price is the service's own price: a staff member, room or equipment chosen for a requirement may have a different one, in requirements.members.price. display_price is the lowest amount a customer may pay for a single appointment. The binding price is fixed when the booking is made.
     *
     * Requires one of the permissions `appointment.booking.read`, `appointment.offering.read`, `appointment.schedule.read`.
     */
    get: op.offeringsGet,
    /**
     * List offering details.
     *
     * Lists the services that can be booked, with their duration, price and what each appointment needs. price is the service's own price: a staff member, room or equipment chosen for a requirement may have a different one, listed under requirements.members when getting one service. display_price is the lowest amount a customer may pay for a single appointment. The binding price is fixed when the booking is made.
     *
     * Requires one of the permissions `appointment.booking.read`, `appointment.offering.read`, `appointment.schedule.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.offeringsList,
  },
  resources: {
    /**
     * Get a resource.
     *
     * Returns one staff member, room or equipment item.
     *
     * Requires one of the permissions `appointment.booking.read`, `appointment.resource.read`, `appointment.schedule.read`.
     */
    get: op.resourcesGet,
    /**
     * List resources.
     *
     * Lists staff (the people who perform services), rooms and equipment.
     *
     * Requires one of the permissions `appointment.booking.read`, `appointment.resource.read`, `appointment.schedule.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.resourcesList,
  },
  settings: {
    /**
     * Get an effective appointment setting.
     *
     * Returns the booking rules in effect for a service, an outlet or the organization: notice, cancellation, opening-hour and overlap rules.
     *
     * Requires one of the permissions `appointment.booking.read`, `appointment.settings.read`.
     */
    get: op.settingsGet,
  },
} as const;
