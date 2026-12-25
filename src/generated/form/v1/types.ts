// Generated from the GatherDeal public API contracts. Do not edit.

export interface Answer {
  /**
   * Question ID from the published form.
   */
  field_id: string;
  /**
   * Answer matching the question kind.
   */
  value: BooleanValue | DateValue | DatetimeValue | DecimalValue | EmailValue | FileUploadValue | IntegerValue | MultiChoiceValue | PhoneValue | SingleChoiceValue | TextValue;
}

export interface AnswersInvalidDetails {
  /**
   * Problems to correct before submitting again.
   */
  violations: FormAnswerViolation[];
}

/**
 * An acknowledgment can require an affirmative answer.
 */
export interface BooleanSpecOutput {
  /**
   * Accept only true. Absent means false.
   */
  is_true_required?: boolean;
  kind: "boolean";
}

export interface BooleanValue {
  kind: "boolean";
  /**
   * The answer.
   */
  value: boolean;
}

/**
 * The earliest and latest allowed dates are inclusive.
 */
export interface DateSpecOutput {
  kind: "date";
  /**
   * Latest date allowed, inclusive.
   */
  max?: string;
  /**
   * Earliest date allowed, inclusive.
   */
  min?: string;
}

/**
 * A calendar date written as YYYY-MM-DD.
 */
export interface DateValue {
  kind: "date";
  /**
   * The calendar date.
   */
  value: string;
}

/**
 * RFC 3339 instant with offset. Both bounds are inclusive.
 */
export interface DatetimeSpecOutput {
  kind: "datetime";
  /**
   * Latest instant allowed, inclusive.
   */
  max?: string;
  /**
   * Earliest instant allowed, inclusive.
   */
  min?: string;
}

export interface DatetimeValue {
  kind: "datetime";
  /**
   * The instant.
   */
  value: string;
}

/**
 * Why the form no longer accepts responses.
 */
export interface DeadlinePassedDetails {
  /**
   * Why the form no longer accepts responses.
   * deadline: its closing time has passed.
   * closed: it was closed for another reason.
   */
  reason: "closed" | "deadline" | (string & {});
}

/**
 * Limits the number of fractional digits and optionally the numeric range.
 */
export interface DecimalSpecOutput {
  kind: "decimal";
  /**
   * Largest value allowed, inclusive.
   */
  max?: string;
  /**
   * Most fraction digits allowed. Values are never rounded.
   */
  max_scale: number;
  /**
   * Smallest value allowed, inclusive.
   */
  min?: string;
}

/**
 * A decimal number written as text, for example "12.50", without a trailing point.
 * A minus sign is allowed and leading zeros are not: "-5" and "12.50" are valid,
 * "012" and "12." are not. The number of fractional digits is preserved.
 */
export interface DecimalValue {
  kind: "decimal";
  /**
   * The decimal in its submitted scale.
   */
  value: string;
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
 * The answer is one email address.
 */
export interface EmailSpecOutput {
  kind: "email";
}

export interface EmailValue {
  kind: "email";
  /**
   * The email address.
   */
  value: string;
}

export interface EvaluateFormParam {
  /**
   * Answers so far. Send an empty list to start.
   * Send at most 100 answers and select at most 50 options per answer. The request body may be at most 64 KiB
   * and five JSON levels deep. Exceeding any of these limits returns 400 BAD_REQUEST.
   * Use YYYY-MM-DD for dates, an optional minus sign, digits without leading zeros and an optional fractional part
   * without a trailing point for decimals (for example -5 or 12.50, not 012 or 12.), and no fractional part for integers.
   * Invalid formats return 422 VALIDATION_FAILED.
   */
  answers: Answer[];
  /**
   * The language returned with the form.
   */
  locale?: Language;
}

export type FileGroup = "image" | "pdf" | (string & {});

export interface FileUploadSpecOutput {
  accept: FileGroup[];
  kind: "file_upload";
  max_files: number;
}

export interface FileUploadValue {
  kind: "file_upload";
  /**
   * File references in display order.
   */
  value: string[];
}

export interface FormAnswerEvaluation {
  /**
   * Clear answers for these hidden question IDs.
   */
  discard: string[];
  /**
   * Language selected for this evaluation.
   */
  locale: Language;
  /**
   * Visible questions that must be answered.
   */
  required: string[];
  /**
   * Problems with the answers in display order.
   */
  violations: FormAnswerViolation[];
  /**
   * Question IDs to display in order.
   */
  visible: string[];
}

export interface FormAnswerViolation {
  /**
   * Reason the answer is invalid.
   */
  code: FormAnswerViolationCode;
  /**
   * Question ID. Omitted for a problem with the whole form.
   */
  field_id?: string;
  /**
   * Zero-based position of the file in this answer.
   */
  index?: number;
  /**
   * Explanation from the form owner in the selected language.
   */
  message?: string;
  /**
   * More specific reason when code is invalid_answer. Published forms never return invalid_spec or invalid_definition.
   */
  scalar_code?: ViolationCode;
}

export type FormAnswerViolationCode = "answer_count" | "duplicate_answer" | "exclusive_option" | "file_not_allowed" | "file_unavailable" | "hidden_field" | "invalid_answer" | "invalid_format" | "missing_answer" | "rule_failed" | "too_many_files" | "unknown_field" | (string & {});

/**
 * The smallest and largest allowed integers are inclusive.
 */
export interface IntegerSpecOutput {
  kind: "integer";
  /**
   * Largest value allowed, inclusive.
   */
  max?: number;
  /**
   * Smallest value allowed, inclusive.
   */
  min?: number;
}

export interface IntegerValue {
  kind: "integer";
  /**
   * The whole number.
   */
  value: number;
}

export type Language = string;

/**
 * Selection limits are inclusive. Without a maximum you can select every option. A published question has at most 50.
 */
export interface MultiChoiceSpecOutput {
  kind: "multi_choice";
  /**
   * Most options to select. Absent means every option.
   */
  max_selections?: number;
  /**
   * Fewest options to select. Absent means zero.
   */
  min_selections?: number;
  /**
   * Selectable option IDs in display order.
   */
  options: string[];
}

/**
 * Order does not matter. Send an empty array for no selections.
 */
export interface MultiChoiceValue {
  kind: "multi_choice";
  /**
   * The selected option IDs, unordered.
   */
  value: string[];
}

/**
 * Text shown between questions. It takes no answer.
 */
export interface NoteSpecOutput {
  kind: "note";
}

/**
 * The answer is a phone number. The default region is used to read a number without a country code.
 */
export interface PhoneSpecOutput {
  /**
   * MY or SG. Omit to require international input.
   */
  default_region?: string;
  kind: "phone";
}

export interface PhoneValue {
  kind: "phone";
  /**
   * The phone number. Include the calling code unless the question has a default region.
   */
  value: string;
}

export type Presentation = "dropdown" | "long" | "option_detail" | "rating" | "scale" | "short" | (string & {});

export interface PublicOption {
  /**
   * Select this choice only by itself.
   */
  exclusive?: boolean;
  /**
   * Choice ID to send in the answer.
   */
  id: string;
  /**
   * Choice text in the selected language.
   */
  label: string;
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

export interface RenderedField {
  /**
   * Whether this item accepts an answer.
   */
  answerable: boolean;
  /**
   * Text format checked by the server.
   */
  format?: TextFormat;
  /**
   * Extra instructions for this question.
   */
  help?: string;
  /**
   * Question ID to use when sending an answer.
   */
  id: string;
  /**
   * Choices in display order.
   */
  options?: PublicOption[];
  /**
   * Control hint. Ignore unknown values.
   */
  presentation?: Presentation;
  /**
   * Question text in the selected language.
   */
  prompt: string;
  /**
   * Scale endpoint labels in the selected language.
   */
  scale_labels?: RenderedScaleLabels;
  /**
   * The kind of answer accepted and its constraints.
   */
  spec: BooleanSpecOutput | DateSpecOutput | DatetimeSpecOutput | DecimalSpecOutput | EmailSpecOutput | FileUploadSpecOutput | IntegerSpecOutput | MultiChoiceSpecOutput | NoteSpecOutput | PhoneSpecOutput | SingleChoiceSpecOutput | TextSpecOutput | UnknownSpec;
  /**
   * Unit to display beside a numeric answer.
   */
  unit?: string;
  /**
   * File limits for file upload questions only.
   */
  upload?: RenderedUpload;
}

export interface RenderedForm {
  /**
   * Campaign parameters the form accepts.
   */
  capture_utm?: UTMSource[];
  /**
   * The code from the form link.
   */
  code: string;
  /**
   * IDs of questions that affect other questions.
   */
  depends_on: string[];
  /**
   * Which questions to show and require initially.
   */
  evaluation: FormAnswerEvaluation;
  /**
   * Link to start over on the hosted form.
   */
  hosted_url: string;
  /**
   * Language used for all form text.
   */
  locale: Language;
  /**
   * Languages with complete translations. The default comes first.
   */
  locales: Language[];
  /**
   * Use this revision ID when checking or submitting answers.
   */
  revision_id: string;
  /**
   * Steps in display order.
   */
  steps: RenderedStep[];
  /**
   * IANA time zone for entering and displaying datetime answers.
   */
  time_zone?: string;
  /**
   * Form title in the selected language.
   */
  title: string;
}

export interface RenderedScaleLabels {
  /**
   * Label for the highest value.
   */
  max?: string;
  /**
   * Label for the lowest value.
   */
  min?: string;
}

export interface RenderedStep {
  /**
   * Questions in display order. Show only those listed as visible.
   */
  fields: RenderedField[];
  /**
   * Step ID within this revision.
   */
  id: string;
  /**
   * Heading for this step.
   */
  title?: string;
}

export interface RenderedUpload {
  /**
   * Whether visitor uploads are enabled.
   */
  is_available: boolean;
  /**
   * Maximum size in bytes of each file.
   */
  max_file_bytes: number;
  /**
   * Accepted file media types.
   */
  mime_types: string[];
}

/**
 * Choose one of the listed options. A published question has at most 50.
 */
export interface SingleChoiceSpecOutput {
  kind: "single_choice";
  /**
   * Selectable option IDs in display order.
   */
  options: string[];
}

export interface SingleChoiceValue {
  kind: "single_choice";
  /**
   * The selected option ID.
   */
  value: string;
}

export interface SubmitResponseParam {
  /**
   * Final answers to the visible questions.
   * Send at most 100 answers and select at most 50 options per answer. The request body may be at most 64 KiB
   * and five JSON levels deep. Exceeding any of these limits returns 400 BAD_REQUEST.
   * Use YYYY-MM-DD for dates, an optional minus sign, digits without leading zeros and an optional fractional part
   * without a trailing point for decimals (for example -5 or 12.50, not 012 or 12.), and no fractional part for integers.
   * Invalid formats return 422 VALIDATION_FAILED.
   */
  answers: Answer[];
  /**
   * Leave this field empty and hide it from people and assistive technology. A nonempty value returns 400 BAD_REQUEST.
   */
  honeypot?: string;
  /**
   * The language returned with the form.
   */
  locale?: Language;
  /**
   * The revision ID returned with the form.
   */
  revision_id: string;
  /**
   * The GatherDeal page and link the visitor came from, when the site knows them. An invalid value is left out; the submission is still accepted.
   */
  traffic_source?: TrafficSourceParam | null;
  /**
   * A campaign parameter is stored only if the form lists its name in capture_utm. A value over 128 characters is left out.
   */
  utm?: UTMAttribution | null;
}

export type TextFormat = "digits" | "my_postcode" | "web_address" | (string & {});

/**
 * Text length is measured in Unicode code points. A maximum of zero permits only empty text.
 */
export interface TextSpecOutput {
  kind: "text";
  /**
   * Most code points allowed.
   */
  max_length: number;
  /**
   * Fewest code points allowed. Absent means zero.
   */
  min_length?: number;
}

export interface TextValue {
  kind: "text";
  /**
   * The text.
   */
  value: string;
}

/**
 * Unverified hint of the page and link that brought the visitor. Do not include personal data, identifiers or secrets.
 */
export interface TrafficSourceParam {
  /**
   * Code of the link: up to 32 lowercase letters or digits or hyphens.
   */
  code?: string | null;
  /**
   * ID of that GatherDeal page. Without a valid one nothing is stored.
   */
  page_id?: string | null;
  /**
   * Host name only of the referring site.
   */
  referrer_host?: string | null;
}

/**
 * Unverified campaign parameters from the page URL. Do not include personal data, identifiers or secrets.
 */
export interface UTMAttribution {
  /**
   * Campaign name.
   */
  utm_campaign?: string | null;
  /**
   * Campaign content or variation.
   */
  utm_content?: string | null;
  /**
   * Marketing channel.
   */
  utm_medium?: string | null;
  /**
   * Source of the visit.
   */
  utm_source?: string | null;
  /**
   * Campaign keyword.
   */
  utm_term?: string | null;
}

export type UTMSource = "utm_campaign" | "utm_content" | "utm_medium" | "utm_source" | "utm_term" | (string & {});

export interface UnknownSpec {
  kind: "unknown";
  wire_kind: string;
}

/**
 * Identifies why a value or its spec is invalid.
 */
export type ViolationCode = "above_maximum" | "below_minimum" | "duplicate_option" | "invalid_currency" | "invalid_date" | "invalid_datetime" | "invalid_decimal" | "invalid_definition" | "invalid_email" | "invalid_phone" | "invalid_spec" | "invalid_text" | "invalid_url" | "missing_value" | "must_be_true" | "unknown_option" | "wrong_kind" | (string & {});
