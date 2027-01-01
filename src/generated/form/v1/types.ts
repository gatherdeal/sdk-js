// Generated from the GatherDeal public API contracts. Do not edit.

export interface AllOutput {
  /**
   * True when every one of these conditions is true.
   */
  conditions: Array<AllOutput | AnyOutput | BooleanIsOutput | ChoiceContainsOutput | ChoiceIsOutput | CompareOutput | NotOutput | PresentOutput | UnknownCondition>;
  kind: "all";
}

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

export interface AnswerFile {
  /**
   * File ID.
   */
  id: string;
  /**
   * Media type found by checking the file, for example application/pdf.
   */
  mime_type: string;
  /**
   * File name, at most 200 characters.
   */
  name: string;
  /**
   * File size in bytes.
   */
  size: number;
}

export interface AnswerScale {
  /**
   * Highest value of the scale.
   */
  max: number;
  /**
   * Label of the highest value in the response's language. Absent when it has none.
   */
  max_label?: string;
  /**
   * Lowest value of the scale.
   */
  min: number;
  /**
   * Label of the lowest value in the response's language. Absent when it has none.
   */
  min_label?: string;
}

export interface AnswersInvalidDetails {
  /**
   * Problems to correct before submitting again.
   */
  violations: FormAnswerViolation[];
}

export interface AnyOutput {
  /**
   * True when at least one of these conditions is true.
   */
  conditions: Array<AllOutput | AnyOutput | BooleanIsOutput | ChoiceContainsOutput | ChoiceIsOutput | CompareOutput | NotOutput | PresentOutput | UnknownCondition>;
  kind: "any";
}

export interface BooleanIsOutput {
  /**
   * ID of the yes or no question.
   */
  field_id: string;
  kind: "boolean_is";
  /**
   * The condition is true when the answer equals this value.
   */
  value: boolean;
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

export interface BooleanValueOutput {
  kind: "boolean";
  /**
   * The answer.
   */
  value: boolean;
}

export interface CheckingUpload {
  kind: "checking";
  /**
   * Milliseconds to wait before asking again.
   */
  retry_after_ms: number;
}

export interface ChoiceContainsOutput {
  /**
   * ID of the multiple choice question.
   */
  field_id: string;
  kind: "choice_contains";
  /**
   * The condition is true when this choice is among those selected.
   */
  option_id: string;
}

export interface ChoiceIsOutput {
  /**
   * ID of the single choice question.
   */
  field_id: string;
  kind: "choice_is";
  /**
   * The condition is true when this choice is selected.
   */
  option_id: string;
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
 * Comparison of an answer with an operand. eq: equal. lt: less. le: less or equal. gt: greater. ge: greater or equal.
 */
export type CompareOp = "eq" | "ge" | "gt" | "le" | "lt" | (string & {});

export interface CompareOutput {
  /**
   * ID of the question whose answer is compared.
   */
  field_id: string;
  kind: "compare";
  /**
   * How the answer is compared with the operand.
   */
  op: CompareOp;
  /**
   * What the answer is compared with.
   */
  operand: FieldOperandOutput | NowOperandOutput | TodayOperandOutput | UnknownOperand | ValueOperandOutput;
}

export interface ContinueUploadParam {
  /**
   * The private ID returned when the file was reserved.
   */
  id: string;
}

export interface CreateResponseParam {
  /**
   * Final answers to the visible questions, one per question. Send an empty array when no question is answered.
   * A choice answer selects at most 50 choices. The request body is at most 64 KiB and five JSON levels deep; beyond these limits
   * the answer is 400 BAD_REQUEST. An answer to a file upload question is refused: files can be sent only on the public form.
   */
  answers: Answer[];
  /**
   * Language the form was answered in. The form's default language is used when it is absent or the form is not complete in it.
   */
  locale?: Language;
  /**
   * ID of the form's current revision, from current_revision_id of the form.
   */
  revision_id: string;
}

export interface CreateUploadParam {
  /**
   * ID of the file upload question. It is not a UUID.
   */
  field_id: string;
  /**
   * Name of the file. Folders are removed and a longer name is cut to 200 characters.
   */
  filename: string;
  /**
   * Leave this field empty and hide it from people and assistive technology. A nonempty value returns 400 BAD_REQUEST.
   */
  honeypot?: string;
  /**
   * Media type of the file. When omitted it is taken from the file extension. A type the question does not accept is refused.
   */
  mime_type?: string;
  /**
   * ID of the current revision of the form.
   */
  revision_id: string;
  /**
   * File size in bytes.
   */
  size: number;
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
 * A calendar date written as YYYY-MM-DD.
 */
export interface DateValueOutput {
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

export interface DatetimeValueOutput {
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
 * A decimal number written as text, for example "12.50", without a trailing point.
 * A minus sign is allowed and leading zeros are not: "-5" and "12.50" are valid,
 * "012" and "12." are not. The number of fractional digits is preserved.
 */
export interface DecimalValueOutput {
  kind: "decimal";
  /**
   * The decimal in its submitted scale.
   */
  value: string;
}

/**
 * Details of the FORM_DEFINITION_NOT_FOUND error.
 */
export interface DefinitionNotFoundDetails {
  /**
   * The form ID in the request.
   */
  definition_id: string;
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

export interface EmailValueOutput {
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

/**
 * FeatureKey identifies one feature that a plan can include, such as
 * "crm.access". An operation that requires a feature outside the organization's
 * plan is refused, and the refusal names the missing features.
 */
export type FeatureKey = "agentic.access" | "appointment.access" | "billing.access" | "commission.access" | "crm.access" | "form.access" | "inference.access" | "inventory.access" | "knowledge.access" | "marketing.access" | "messaging.access" | "pages.access" | "pos.access" | (string & {});

/**
 * Details of the FEATURE_NOT_ENTITLED error.
 */
export interface FeatureNotEntitledDetails {
  /**
   * Required feature keys that the organization does not hold, sorted.
   */
  missing_features: FeatureKey[];
}

export interface FieldOperandOutput {
  /**
   * ID of the other question. Its answer is used.
   */
  field_id: string;
  kind: "field";
}

/**
 * Kind of file. image: JPEG, PNG, WebP, HEIC or HEIF. pdf: PDF.
 */
export type FileGroup = "image" | "pdf" | (string & {});

export interface FileNotAllowedDetails {
  /**
   * Which file constraint was not met.
   */
  reason: "size" | "type" | (string & {});
}

/**
 * The answer is one or more uploaded files.
 */
export interface FileUploadSpecOutput {
  /**
   * Kinds of file accepted.
   */
  accept: FileGroup[];
  kind: "file_upload";
  /**
   * Most files one answer may hold.
   */
  max_files: number;
}

export interface FileUploadValue {
  kind: "file_upload";
  /**
   * File references in display order.
   */
  value: string[];
}

export interface FileUploadValueOutput {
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

/**
 * Why an answer is refused.
 */
export type FormAnswerViolationCode = "answer_count" | "duplicate_answer" | "exclusive_option" | "file_not_allowed" | "file_unavailable" | "hidden_field" | "invalid_answer" | "invalid_format" | "missing_answer" | "rule_failed" | "too_many_files" | "unknown_field" | (string & {});

export interface FormDefinition {
  /**
   * Code in the public link of the form.
   */
  code: string;
  /**
   * When the form was created, in UTC.
   */
  create_at: string;
  /**
   * ID of the published revision. Absent while the form is not published.
   */
  current_revision_id?: string;
  /**
   * Form ID.
   */
  id: string;
  /**
   * Organization that owns the form.
   */
  organization_id: string;
  /**
   * Outlet that owns the form. Absent when the form belongs to the whole organization.
   */
  outlet_id?: string;
  /**
   * When the published form was paused, in UTC. Absent while it is not paused.
   */
  paused_at?: string;
  /**
   * Form title in the latest saved draft. A map from language to text. Each text has at most 120 characters.
   */
  title: Record<string, string> | null;
}

export interface FormResponse {
  /**
   * ID of the form that was answered.
   */
  form_id: string;
  /**
   * Response ID.
   */
  id: string;
  /**
   * Whether the respondent reached the CRM as a lead. Absent when the form version that was answered creates no leads.
   */
  lead_delivery?: LeadDelivery;
  /**
   * Language the form was answered in.
   */
  locale: Language;
  /**
   * Outlet that owns the form. Absent when the form belongs to the whole organization.
   */
  outlet_id?: string;
  /**
   * User ID of the signed-in person who answered. Absent for anonymous answers and for answers sent with an API key.
   */
  respondent_id?: string;
  /**
   * When the response was approved or rejected, in UTC. Absent while it is pending.
   */
  reviewed_at?: string;
  /**
   * ID of the form revision that was answered. Read it for the exact questions the respondent saw.
   */
  revision_id: string;
  /**
   * Review state of the response.
   */
  status: FormResponseStatus;
  /**
   * When the response was saved, in UTC.
   */
  submitted_at: string;
  /**
   * Form title in the version that was answered. A map from language to text.
   */
  title: Record<string, string> | null;
}

export interface FormResponseListItem {
  /**
   * ID of the form that was answered.
   */
  form_id: string;
  /**
   * Response ID.
   */
  id: string;
  /**
   * Whether the respondent reached the CRM as a lead. Absent when the form version that was answered creates no leads.
   */
  lead_delivery?: LeadDelivery;
  /**
   * Language the form was answered in.
   */
  locale: Language;
  /**
   * Outlet that owns the form. Absent when the form belongs to the whole organization.
   */
  outlet_id?: string;
  /**
   * User ID of the signed-in person who answered. Absent for anonymous answers and for answers sent with an API key.
   */
  respondent_id?: string;
  /**
   * When the response was approved or rejected, in UTC. Absent while it is pending.
   */
  reviewed_at?: string;
  /**
   * ID of the form revision that was answered. Read it for the exact questions the respondent saw.
   */
  revision_id: string;
  /**
   * Number of the form revision that was answered. The first revision is 1.
   */
  revision_number: number;
  /**
   * Review state of the response.
   */
  status: FormResponseStatus;
  /**
   * When the response was saved, in UTC.
   */
  submitted_at: string;
  /**
   * Form title in the version that was answered. A map from language to text.
   */
  title: Record<string, string> | null;
}

/**
 * Review state of a response.
 */
export type FormResponseStatus = "approved" | "pending" | "rejected" | (string & {});

export interface FormRevision {
  /**
   * ID of the form.
   */
  definition_id: string;
  /**
   * The questions and settings as published. They never change.
   * The text limits given here were added later, so an older revision can hold longer texts.
   */
  document: PublishedDocument;
  /**
   * SHA-256 of the form as it was published, as 64 hexadecimal digits. It cannot be computed again from this answer.
   */
  document_digest: string;
  /**
   * Version of the document format needed to read every feature this form uses. It grows as new features are added.
   */
  format_version: number;
  /**
   * Revision ID. Use it to submit answers while this revision is the published one.
   */
  id: string;
  /**
   * When the revision was published, in UTC.
   */
  published_at: string;
  /**
   * Number of the revision within the form. The first revision is 1.
   */
  version: number;
}

export interface GoneUpload {
  kind: "gone";
}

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

export interface IntegerValueOutput {
  kind: "integer";
  /**
   * The whole number.
   */
  value: number;
}

export interface LabeledAnswer {
  /**
   * Question ID, chosen by the form's author. It is not a UUID.
   */
  field_id: string;
  /**
   * Files of a file upload answer, in the order the respondent chose. Holds their details only, not their content. Absent for other questions.
   */
  files?: AnswerFile[];
  /**
   * The choices the respondent selected. Absent for questions without choices and when nothing was selected.
   */
  options?: PublicOption[];
  /**
   * How the question was shown, for example rating. Absent for the default control. Ignore a value you do not know.
   */
  presentation?: Presentation;
  /**
   * Question text in the response's language.
   */
  prompt: string;
  /**
   * Ends of the scale. Present only when presentation is scale.
   */
  scale?: AnswerScale;
  /**
   * Unit of a numeric answer, for example RM. Absent when the question has none.
   */
  unit?: string;
  /**
   * The answer. Its kind matches the kind of question. The file references of a file upload answer cannot be used again.
   */
  value: BooleanValueOutput | DateValueOutput | DatetimeValueOutput | DecimalValueOutput | EmailValueOutput | FileUploadValueOutput | IntegerValueOutput | MultiChoiceValueOutput | PhoneValueOutput | SingleChoiceValueOutput | TextValueOutput | UnknownValue;
}

export type Language = string;

export interface LeadCaptureOutput {
  /**
   * Outlet that receives the lead.
   */
  outlet_id?: string;
  /**
   * Questions whose answers fill the lead. Each question and each target is used once.
   */
  targets: LeadTargetFieldOutput[];
}

export interface LeadDelivery {
  /**
   * ID of the CRM lead. Present only when state is delivered.
   */
  lead_id?: string;
  /**
   * Why the lead was refused. Absent unless the CRM refused it.
   */
  rejection_code?: LeadRejectionCode;
  /**
   * When sending the lead started, in UTC. A retry by staff starts it again.
   */
  requested_at: string;
  /**
   * Where the lead stands.
   */
  state: LeadDeliveryState;
}

/**
 * State of sending a response to the CRM. pending: not confirmed yet. overdue: not confirmed for an hour or more.
 * delivered: the lead exists. rejected: the CRM refused it. failed: sending was given up. not_enabled: the plan had no CRM.
 */
export type LeadDeliveryState = "delivered" | "failed" | "not_enabled" | "overdue" | "pending" | "rejected" | (string & {});

/**
 * State of sending a response to the CRM. pending: not confirmed yet. overdue: not confirmed for an hour or more.
 * delivered: the lead exists. rejected: the CRM refused it. failed: sending was given up. not_enabled: the plan had no CRM.
 */
export type LeadDeliveryStateParam = "delivered" | "failed" | "not_enabled" | "overdue" | "pending" | "rejected";

/**
 * Why the CRM refused the lead. invalid_arguments: an answer cannot be used for a lead. not_found: the outlet that receives the leads is not available.
 * failed_precondition: the plan had no CRM. expired: the request came too late. unauthorized: the CRM did not allow it.
 */
export type LeadRejectionCode = "expired" | "failed_precondition" | "invalid_arguments" | "not_found" | "unauthorized" | (string & {});

export interface LeadTargetFieldOutput {
  /**
   * ID of the question that supplies the value.
   */
  field_id: string;
  /**
   * Part of the lead that the answer fills.
   */
  target: LeadTargetOutput;
}

/**
 * Part of a lead that an answer can fill.
 */
export type LeadTargetKind = "email" | "name" | "phone" | (string & {});

export interface LeadTargetOutput {
  /**
   * The name, phone number or email address of the lead.
   */
  kind?: LeadTargetKind;
}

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
 * Order does not matter. Send an empty array for no selections.
 */
export interface MultiChoiceValueOutput {
  kind: "multi_choice";
  /**
   * The selected option IDs, unordered.
   */
  value: string[];
}

export interface NotOutput {
  /**
   * Reverses this condition: true when it is false. Stays false while a question whose value it reads has no valid answer.
   */
  condition: AllOutput | AnyOutput | BooleanIsOutput | ChoiceContainsOutput | ChoiceIsOutput | CompareOutput | NotOutput | PresentOutput | UnknownCondition;
  kind: "not";
}

/**
 * Text shown between questions. It takes no answer.
 */
export interface NoteSpecOutput {
  kind: "note";
}

/**
 * A day is exactly 24 hours, including across daylight saving changes.
 */
export interface NowOperandOutput {
  kind: "now";
  /**
   * Hours or days added to the current time. A negative number is in the past.
   */
  offset: number;
  /**
   * Unit of the offset.
   */
  unit: NowUnit;
}

/**
 * Unit of an offset from the current time. A day is 24 hours.
 */
export type NowUnit = "days" | "hours" | (string & {});

export interface OptionOutput {
  /**
   * True when this choice must be selected alone. Absent means false.
   */
  exclusive?: boolean;
  /**
   * Choice ID, chosen by the form's author and unique within the question. It is not a UUID.
   */
  id: string;
  /**
   * Choice text. A map from language to text. Each text has at most 120 characters.
   */
  label: Record<string, string> | null;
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

export interface PhoneValueOutput {
  kind: "phone";
  /**
   * The phone number. Include the calling code unless the question has a default region.
   */
  value: string;
}

export interface PresentOutput {
  /**
   * ID of the question. The condition is true when it is visible and has a valid answer.
   */
  field_id: string;
  kind: "present";
}

/**
 * How to show a question.
 */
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

export interface PublishedDocument {
  /**
   * Campaign parameters the public form records. Absent when it records none.
   */
  capture_utm?: UTMSource[];
  /**
   * When the form stops accepting responses, in UTC. Absent when it has no closing time.
   */
  closes_at?: string;
  /**
   * Language every text of the form has. It is used when the requested language is incomplete.
   */
  default_locale: Language;
  /**
   * How a response becomes a CRM lead. Absent when the form creates no leads.
   */
  lead_capture?: LeadCaptureOutput;
  /**
   * Most responses the form keeps, counted across all its revisions. Absent when there is no limit.
   */
  response_cap?: number;
  /**
   * Steps in display order. All steps together hold at most 100 questions and notes.
   */
  steps: PublishedStep[];
  /**
   * IANA time zone for date and time questions and for rules about today or now. Absent when the author set none.
   */
  time_zone?: string;
  /**
   * Form title. A map from language to text. Each text has at most 120 characters.
   */
  title: Record<string, string> | null;
}

/**
 * A question or a note of a published form.
 */
export interface PublishedField {
  /**
   * Format a text answer must have. Absent when any text is accepted.
   */
  format?: TextFormat;
  /**
   * Extra instructions, or the text of a note. A map from language to text. Each text has at most 1,000 characters, or 2,000 for a note.
   * Absent when there is none.
   */
  help?: Record<string, string>;
  /**
   * Question ID, chosen by the form's author and unique in the form. It is not a UUID. Later revisions keep the ID of the same question.
   */
  id: string;
  /**
   * The author's message for an answer that is not valid. A map from language to text. Each text has at most 200 characters. Absent when there is none.
   */
  message?: Record<string, string>;
  /**
   * Choices in display order. Absent for questions without choices.
   */
  options?: OptionOutput[];
  /**
   * How to show the question, for example rating. Absent for the default control. Ignore a value you do not know.
   */
  presentation?: Presentation;
  /**
   * Question text. A map from language to text. Each text has at most 300 characters.
   */
  prompt: Record<string, string> | null;
  /**
   * Internal note for staff about this question. Never show it to respondents. Absent when there is none.
   */
  remark?: string;
  /**
   * Whether an answer is needed whenever the question is visible. Absent means false.
   */
  required?: boolean;
  /**
   * An answer is needed when this condition is true and the question is visible. Absent when there is no such condition.
   */
  required_when?: AllOutput | AnyOutput | BooleanIsOutput | ChoiceContainsOutput | ChoiceIsOutput | CompareOutput | NotOutput | PresentOutput | UnknownCondition;
  /**
   * Extra checks on the answer, in the order they run. Absent when there are none.
   */
  rules?: RuleOutput[];
  /**
   * Labels for the ends of a scale. Absent when it has none.
   */
  scale_labels?: ScaleLabelsOutput;
  /**
   * The kind of answer accepted and its limits. A note accepts no answer.
   */
  spec: BooleanSpecOutput | DateSpecOutput | DatetimeSpecOutput | DecimalSpecOutput | EmailSpecOutput | FileUploadSpecOutput | IntegerSpecOutput | MultiChoiceSpecOutput | NoteSpecOutput | PhoneSpecOutput | SingleChoiceSpecOutput | TextSpecOutput | UnknownSpec;
  /**
   * Unit to show beside a numeric answer, for example RM. Absent when there is none.
   */
  unit?: string;
  /**
   * Show the question only when this condition is true. Absent means it is always visible.
   */
  visible_when?: AllOutput | AnyOutput | BooleanIsOutput | ChoiceContainsOutput | ChoiceIsOutput | CompareOutput | NotOutput | PresentOutput | UnknownCondition;
}

export interface PublishedStep {
  /**
   * Questions and notes in display order.
   */
  fields: PublishedField[];
  /**
   * Step ID, chosen by the form's author and unique in the form. It is not a UUID.
   */
  id: string;
  /**
   * Heading of the step. A map from language to text. Absent when it has none.
   */
  title?: Record<string, string>;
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

export interface ReadyUpload {
  kind: "ready";
}

export interface RefusedUpload {
  kind: "refused";
  /**
   * Why the file could not be accepted.
   */
  reason: UploadRefusal;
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
 * Details of the FORM_RESPONSE_NOT_FOUND error.
 */
export interface ResponseNotFoundDetails {
  /**
   * The response ID in the request.
   */
  response_id: string;
}

/**
 * Details of the FORM_REVISION_NOT_FOUND error.
 */
export interface RevisionNotFoundDetails {
  /**
   * The revision ID in the request.
   */
  revision_id: string;
}

export interface RuleOutput {
  /**
   * Message for the respondent when the check fails. A map from language to text. Each text has at most 200 characters.
   */
  message: Record<string, string> | null;
  /**
   * The answer is accepted when this condition is true. The check is skipped while an answer it needs is missing or not valid.
   */
  require: AllOutput | AnyOutput | BooleanIsOutput | ChoiceContainsOutput | ChoiceIsOutput | CompareOutput | NotOutput | PresentOutput | UnknownCondition;
}

export interface ScaleLabelsOutput {
  /**
   * Label for the highest value. A map from language to text. Each text has at most 40 characters. Absent when there is none.
   */
  max?: Record<string, string>;
  /**
   * Label for the lowest value. A map from language to text. Each text has at most 40 characters. Absent when there is none.
   */
  min?: Record<string, string>;
}

export interface SendUpload {
  /**
   * Expiration time of the upload URL.
   */
  expires_at: string;
  /**
   * Send these headers unchanged.
   */
  headers: Record<string, string>;
  kind: "send";
  /**
   * HTTP method for the upload.
   */
  method: "put" | (string & {});
  /**
   * Temporary upload URL. Do not share or log it.
   */
  url: string;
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

export interface SingleChoiceValueOutput {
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

/**
 * Format of a text answer. digits: digits 0 to 9 only. my_postcode: exactly five digits.
 * web_address: an HTTP or HTTPS address. The scheme can be left out.
 */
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

export interface TextValueOutput {
  kind: "text";
  /**
   * The text.
   */
  value: string;
}

export interface TodayOperandOutput {
  kind: "today";
  /**
   * Days, months or years added to today's date in the form's time zone. A negative number is in the past.
   */
  offset: number;
  /**
   * Unit of the offset.
   */
  unit: TodayUnit;
}

/**
 * Unit of an offset from today.
 */
export type TodayUnit = "days" | "months" | "years" | (string & {});

/**
 * Whether a list response counts the matching rows: exact counts them, none
 * does not.
 */
export type TotalMode = "exact" | "none";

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

/**
 * Campaign parameter of a page URL.
 */
export type UTMSource = "utm_campaign" | "utm_content" | "utm_medium" | "utm_source" | "utm_term" | (string & {});

export interface UnknownCondition {
  kind: "unknown";
  wire_kind: string;
}

export interface UnknownOperand {
  kind: "unknown";
  wire_kind: string;
}

export interface UnknownSpec {
  kind: "unknown";
  wire_kind: string;
}

export interface UnknownUploadStep {
  kind: "unknown";
  wire_kind: string;
}

export interface UnknownValue {
  kind: "unknown";
  wire_kind: string;
}

/**
 * Why a visitor upload was refused. form_limit: the form had reached its limit for uploaded files.
 * organization_limit: the forms of the organization had reached their limit together.
 * no_space: the file storage was full. no_grant: the file storage did not allow it.
 */
export type UploadNoticeReason = "form_limit" | "no_grant" | "no_space" | "organization_limit" | (string & {});

/**
 * Why a file was refused. type: the file is not of an accepted type. check_failed: the file did not pass its check.
 * not_possible_now: the upload cannot be accepted at the moment.
 */
export type UploadRefusal = "check_failed" | "not_possible_now" | "type" | (string & {});

export interface UploadRefusalNotice {
  /**
   * Why the upload was refused. Treat a value you do not know as a refusal for another reason.
   */
  reason: UploadNoticeReason;
  /**
   * When the upload was refused, in UTC.
   */
  refused_at: string;
}

export interface ValueOperandOutput {
  kind: "value";
  /**
   * The fixed value, of the same kind as the question.
   */
  value: BooleanValueOutput | DateValueOutput | DatetimeValueOutput | DecimalValueOutput | EmailValueOutput | FileUploadValueOutput | IntegerValueOutput | MultiChoiceValueOutput | PhoneValueOutput | SingleChoiceValueOutput | TextValueOutput | UnknownValue;
}

/**
 * Identifies why a value or its spec is invalid.
 */
export type ViolationCode = "above_maximum" | "below_minimum" | "duplicate_option" | "invalid_currency" | "invalid_date" | "invalid_datetime" | "invalid_decimal" | "invalid_definition" | "invalid_email" | "invalid_phone" | "invalid_spec" | "invalid_text" | "invalid_url" | "missing_value" | "must_be_true" | "unknown_option" | "wrong_kind" | (string & {});
