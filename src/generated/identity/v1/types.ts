// Generated from the GatherDeal public API contracts. Do not edit.

/**
 * Weekly opening hours. A null organization schedule means hours are unset.
 * A null outlet schedule inherits the organization's current hours.
 */
export interface BusinessHours {
  /**
   * Friday opening hours.
   */
  friday: BusinessHoursDay;
  /**
   * Monday opening hours.
   */
  monday: BusinessHoursDay;
  /**
   * Saturday opening hours.
   */
  saturday: BusinessHoursDay;
  /**
   * Sunday opening hours.
   */
  sunday: BusinessHoursDay;
  /**
   * Thursday opening hours.
   */
  thursday: BusinessHoursDay;
  /**
   * Tuesday opening hours.
   */
  tuesday: BusinessHoursDay;
  /**
   * Wednesday opening hours.
   */
  wednesday: BusinessHoursDay;
}

/**
 * Opening hours for one day. An empty `intervals` array means the outlet
 * or organization is closed. The server changes `revision` only when this
 * day is edited or reset.
 */
export interface BusinessHoursDay {
  /**
   * Opening intervals of the day in start order, at most eight; empty when closed.
   */
  intervals: BusinessHoursIntervalOutput[];
  /**
   * Revision of this day, changed only when the day is edited or reset.
   */
  revision: number;
}

/**
 * An opening period within one local day includes the start time but excludes
 * the end time. Hours that cross midnight are split across consecutive days.
 */
export interface BusinessHoursIntervalOutput {
  /**
   * Closing time in local HH:mm, after start; "24:00" closes at midnight.
   */
  end: string;
  /**
   * Opening time in local HH:mm, e.g. "09:00".
   */
  start: string;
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

/**
 * Conjunction represents a logical operator used to combine filter Rule values.
 */
export type Conjunction = "AND" | "OR";

/**
 * ISO 4217 currency code.
 */
export type Currency = "AED" | "AFN" | "ALL" | "AMD" | "ANG" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BDT" | "BGN" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BOV" | "BRL" | "BSD" | "BTN" | "BWP" | "BYN" | "BZD" | "CAD" | "CDF" | "CHE" | "CHF" | "CHW" | "CLF" | "CLP" | "CNH" | "CNY" | "COP" | "COU" | "CRC" | "CUC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EGP" | "ERN" | "ETB" | "EUR" | "FJD" | "FKP" | "GBP" | "GEL" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HTG" | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRU" | "MUR" | "MVR" | "MWK" | "MXN" | "MXV" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SLE" | "SLL" | "SOS" | "SRD" | "SSP" | "STN" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USN" | "UYI" | "UYU" | "UYW" | "UZS" | "VED" | "VES" | "VND" | "VUV" | "WST" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XDR" | "XOF" | "XPD" | "XPF" | "XPT" | "XSU" | "XUA" | "XXX" | "YER" | "ZAR" | "ZMW" | "ZWL" | (string & {});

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

/**
 * Group combines `rules` and nested `groups` using `conjunction` (`AND` or
 * `OR`). Set `negated` to true to reverse the result of the whole group.
 *
 * To filter by related resources, set `edge` to the relationship name and
 * choose a supported `quantifier` (`SOME`, `EVERY`, or `NONE`). Use field
 * names from the related resource in that group's rules.
 */
export interface Group {
  conjunction: Conjunction;
  edge?: string;
  groups?: Array<Group | null> | null;
  negated?: boolean;
  quantifier?: Quantifier;
  rules?: Array<Rule | null> | null;
}

export type LocalizedText = Record<string, string>;

/**
 * Opening hours for one local date. When `intervals` is empty, the location
 * is closed if `level` is present. Otherwise, no hours were specified.
 */
export interface OpeningDay {
  /**
   * Gregorian calendar date in YYYY-MM-DD format, with year 0001 through 9999.
   */
  date: string;
  /**
   * Local intervals; empty when closed or when nothing is stated.
   */
  intervals: BusinessHoursIntervalOutput[];
  /**
   * Whose statement decided the date: organization or outlet. Absent when no
   * hours are stated, which differs from closed.
   */
  level?: string;
  /**
   * The special day that applies; absent when the normal week does by itself.
   */
  special_day?: OpeningHoursSpecialDay;
}

/**
 * Opening hours for each local date in the requested range, in date order.
 */
export interface OpeningDays {
  /**
   * What applies on each requested date, in date order.
   */
  days: OpeningDay[];
  /**
   * IANA time zone of the intervals; empty when neither the outlet nor the
   * organization has one.
   */
  timezone: string;
}

/**
 * The ID and name of the public holiday associated with this special day.
 */
export interface OpeningHoursHoliday {
  /**
   * ID of the public holiday.
   */
  id: string;
  /**
   * Name of the public holiday.
   */
  name?: LocalizedText;
}

/**
 * For the specified dates, the organization or outlet closes, sets special
 * hours, or explicitly follows its normal weekly schedule.
 */
export interface OpeningHoursSpecialDay {
  /**
   * Last local date, included.
   */
  end_date: string;
  /**
   * The public holiday this special day is for, if any.
   */
  holiday?: OpeningHoursHoliday;
  /**
   * ID of the special day.
   */
  id: string;
  /**
   * Set only for kind hours.
   */
  intervals?: BusinessHoursIntervalOutput[];
  /**
   * Closed, its own hours, or the normal week.
   */
  kind: SpecialDayKind;
  /**
   * The merchant's own name; without one, show the holiday's.
   */
  name?: LocalizedText;
  /**
   * First local date, included.
   */
  start_date: string;
}

/**
 * Operator represents a comparison operator used in a filter Rule.
 */
export type Operator = "BETWEEN" | "CONTAINS" | "CONTAINS_FOLD" | "DWITHIN" | "ENDS_WITH" | "ENDS_WITH_FOLD" | "EQ" | "EQ_FOLD" | "GT" | "GTE" | "HAS_ALL" | "HAS_ANY" | "IN" | "IS_NOT_NULL" | "IS_NULL" | "LT" | "LTE" | "NEQ" | "NOT_IN" | "STARTS_WITH" | "STARTS_WITH_FOLD";

/**
 * An outlet and its organization, owner, and operating settings. Anonymous
 * callers receive the basic directory projection, which omits the audit
 * instants, description and owner.
 */
export interface Outlet {
  /**
   * Physical address of the outlet. Absent when unset.
   */
  address?: {
    address?: string[];
    attention?: string;
    city?: string;
    /**
     * ISO 3166-1 alpha-2
     */
    country?: string | null;
    latitude?: string;
    longitude?: string;
    /**
     * Phone with an explicit country code: "+<country code> <number>" or "(<country code>)<number>", e.g. "+60 123456789". A space or hyphen may separate a plus-prefixed country code from the number. The number accepts spaces, hyphens, periods, and simple balanced parentheses around area codes. Compact E.164 strings such as "+60123456789" use assigned ITU calling codes, validated at runtime. Output is canonical "(60)123456789".
     */
    phone?: string | null;
    place_id?: string;
    state?: string;
    zip_code?: string;
  };
  /**
   * Weekly opening hours of the outlet. Null inherits the organization's
   * current hours.
   */
  business_hours: BusinessHours | null;
  /**
   * Revision of the outlet's whole business-hours schedule, kept across
   * resets; an inheriting outlet uses its own revision.
   */
  business_hours_revision: number;
  /**
   * Business code of the outlet, unique across organizations. Look an outlet
   * up by code with the list's exact code selector.
   */
  code?: string;
  /**
   * When the outlet was created (UTC). Absent in the basic directory projection.
   */
  create_at?: string;
  /**
   * ISO 4217 currency override for this outlet. Absent means the
   * organization's currency applies (see the organization expansion).
   */
  currency?: Currency;
  /**
   * When the outlet was deleted (UTC). Always absent here: outlet reads never
   * return deleted outlets.
   */
  delete_at?: string;
  /**
   * Free-text description. Absent when unset or in the basic directory projection.
   */
  description?: string;
  /**
   * UUID of the outlet.
   */
  id: string;
  /**
   * Whether this is a master (headquarters) outlet of its organization.
   */
  is_master?: boolean;
  /**
   * Display name of the outlet.
   */
  name: string;
  /**
   * The owning organization; present only when with_organization is true.
   */
  organization?: OutletOrganization;
  /**
   * UUID of the organization that owns the outlet.
   */
  organization_id?: string;
  /**
   * The outlet's owner; present only when with_owner is true outside the
   * basic directory projection.
   */
  owner?: UserBrief;
  /**
   * UUID of the outlet's owner. Absent in the basic directory projection.
   */
  owner_id?: string;
  /**
   * IANA time zone override for this outlet, e.g. "Asia/Kuala_Lumpur". Empty
   * or absent means the organization's timezone applies (see the organization
   * expansion).
   */
  timezone?: string;
  /**
   * When the outlet was last updated (UTC). Absent in the basic directory projection.
   */
  update_at?: string;
}

/**
 * Organization details included in an outlet response. The contact fields
 * (phone, address, email, website) appear only in the basic directory
 * projection.
 */
export interface OutletOrganization {
  /**
   * Public address of the organization. Basic directory projection only; absent when unset.
   */
  address?: {
    address?: string[];
    attention?: string;
    city?: string;
    /**
     * ISO 3166-1 alpha-2
     */
    country?: string | null;
    latitude?: string;
    longitude?: string;
    /**
     * Phone with an explicit country code: "+<country code> <number>" or "(<country code>)<number>", e.g. "+60 123456789". A space or hyphen may separate a plus-prefixed country code from the number. The number accepts spaces, hyphens, periods, and simple balanced parentheses around area codes. Compact E.164 strings such as "+60123456789" use assigned ITU calling codes, validated at runtime. Output is canonical "(60)123456789".
     */
    phone?: string | null;
    place_id?: string;
    state?: string;
    zip_code?: string;
  };
  /**
   * Weekly opening hours of the organization; null when unset. An outlet
   * with null hours inherits these.
   */
  business_hours: BusinessHours | null;
  /**
   * Revision of the organization's whole business-hours schedule, kept across resets.
   */
  business_hours_revision: number;
  /**
   * Business code of the organization.
   */
  code?: string;
  /**
   * Organization currency used as the fallback when the outlet's currency is zero.
   */
  currency?: Currency;
  /**
   * Public contact email of the organization. Basic directory projection only; may be empty.
   */
  email?: string;
  /**
   * UUID of the organization.
   */
  id: string;
  /**
   * Logo of the organization. Absent when unset.
   */
  logo?: string;
  /**
   * Display name of the organization.
   */
  name?: string;
  /**
   * Public contact phone of the organization. Basic directory projection only; absent when unset.
   */
  phone?: string;
  /**
   * Organization timezone used as the fallback when the outlet's timezone is empty.
   */
  timezone?: string;
  /**
   * Website of the organization. Basic directory projection only; may be empty.
   */
  website?: string;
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

/**
 * Quantifier controls how a filter group matches related resources when
 * `edge` is set. Use `SOME` for at least one match, `EVERY` for all, or `NONE`
 * for no matches. Only resources you can read count.
 */
export type Quantifier = "EVERY" | "NONE" | "SOME";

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
 * Rule is a single filter condition. Set `field` to the field name and `op`
 * to the comparison operator. Supply a JSON `value` if the operator takes one.
 */
export interface Rule {
  field?: string;
  op?: Operator;
  value?: unknown;
}

/**
 * SpecialDayKind says what a special day does to its dates.
 */
export type SpecialDayKind = "closed" | "hours" | "regular" | (string & {});

/**
 * Whether a list response counts the matching rows: exact counts them, none
 * does not.
 */
export type TotalMode = "exact" | "none";

/**
 * A user reference with an `id` and, when available, a `name` and
 * `profile_image`.
 */
export interface UserBrief {
  /**
   * UUID of the user.
   */
  id: string;
  /**
   * Display name of the user. Absent when the user has no name.
   */
  name?: string;
  /**
   * Profile image of the user. Absent when unset.
   */
  profile_image?: string;
}
