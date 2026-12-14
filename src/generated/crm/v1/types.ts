// Generated from the GatherDeal public API contracts. Do not edit.

export interface BatchAddContactTagAssignmentItem {
  /**
   * Contact whose membership to change.
   */
  contact_id: string;
  /**
   * Organization tag to add or remove.
   */
  tag_id: string;
}

export interface BatchAddSegmentMembershipItem {
  /**
   * Contact entering or leaving it.
   */
  contact_id: string;
  /**
   * Static segment to change.
   */
  segment_id: string;
}

/**
 * BatchCreateContactItem is one contact of contacts.batch_create: the single
 * create's fields without the profile image and attributes.
 */
export interface BatchCreateContactItem {
  /**
   * Primary email address.
   */
  email?: string;
  /**
   * Tenant-defined field values by field key. Every active required field
   * needs a value.
   */
  fields?: Record<string, BooleanValue | DateValue | DecimalValue | EmailValue | IntegerValue | MultiChoiceValue | PhoneValue | SingleChoiceValue | TextValue> | null;
  /**
   * Person or company profile to create.
   */
  kind: ContactKindParam;
  /**
   * Five-digit MSIC code; company contacts only.
   */
  lhdn_msic?: string;
  /**
   * Contact display name.
   */
  name: string;
  /**
   * Primary phone number.
   */
  phone?: string | null;
  /**
   * Preferred language tag.
   */
  preferred_language?: Language;
  /**
   * Contact remark.
   */
  remark?: string;
}

/**
 * BatchCreateContactLogItem is one note of contact_logs.batch_create: the
 * single create's fields without attachments.
 */
export interface BatchCreateContactLogItem {
  /**
   * Contact to record the note against.
   */
  contact_id: string;
  /**
   * Nonblank note text. Whitespace in the submitted text is preserved.
   */
  content: string;
}

/**
 * BatchCreateContactTagItem is one definition of contact_tags.batch_create.
 */
export interface BatchCreateContactTagItem {
  /**
   * Optional tag description.
   */
  description?: string;
  /**
   * Same-organization group.
   */
  group_id?: string | null;
  /**
   * Unique tag name.
   */
  name: string;
}

/**
 * BatchRejectedDetails are the details of BATCH_REJECTED.
 */
export interface BatchRejectedDetails {
  /**
   * Complete is true when errors lists every item the owner found failing,
   * false when the list is partial (a write-time failure or the size
   * budget). Every index not listed is uncommitted with validity unknown.
   */
  complete: boolean;
}

export interface BatchRemoveContactTagAssignmentItem {
  /**
   * Contact whose membership to change.
   */
  contact_id: string;
  /**
   * Organization tag to add or remove.
   */
  tag_id: string;
}

export interface BatchRemoveSegmentMembershipItem {
  /**
   * Contact entering or leaving it.
   */
  contact_id: string;
  /**
   * Static segment to change.
   */
  segment_id: string;
}

export interface BooleanFieldSpec {
  /**
   * Accept only true. Absent means false.
   */
  is_true_required?: boolean;
  kind: "boolean";
}

export interface BooleanFieldSpecOutput {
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

export type CRMEvent = ContactCreated | ContactDeleted | ContactMergedEvent | ContactUpdated | DealCreated | DealDeleted | DealUpdated | SegmentMembershipCreated | SegmentMembershipDeleted | SegmentMembershipUpdated;

/**
 * ChoiceOptionLabel is the label of one option of a choice field.
 */
export interface ChoiceOptionLabel {
  /**
   * Label by locale.
   */
  label: Record<string, string> | null;
  /**
   * Option the label names, as listed in the spec.
   */
  option: string;
}

/**
 * ClientUpgradeRequiredDetails are the details of CLIENT_UPGRADE_REQUIRED.
 */
export interface ClientUpgradeRequiredDetails {
  /**
   * Client is the user-agent product name, e.g. "gatherdeal-cli".
   */
  client: string;
  /**
   * CurrentVersion is the version the request presented.
   */
  current_version: string;
  /**
   * MinVersion is the minimum accepted version (SemVer).
   */
  min_version: string;
}

/**
 * Conjunction represents a logical operator used to combine filter Rule values.
 */
export type Conjunction = "AND" | "OR" | (string & {});

/**
 * Conjunction represents a logical operator used to combine filter Rule values.
 */
export type ConjunctionParam = "AND" | "OR";

export type ConsentChannel = "whatsapp" | (string & {});

export type ConsentChannelParam = "whatsapp";

export type ConsentPurpose = "marketing" | "utility" | (string & {});

export type ConsentPurposeParam = "marketing" | "utility";

export interface ContactAttributeBrief {
  /**
   * Definition of the assigned attribute.
   */
  attribute: ContactAttributeDefinition;
  /**
   * Attribute definition identifier.
   */
  attribute_id: string;
  /**
   * Contact holding the attribute.
   */
  contact_id: string;
  /**
   * When the attribute was assigned.
   */
  create_at: string;
  /**
   * Attribute association identifier.
   */
  id: string;
  /**
   * When the association was last updated.
   */
  update_at: string;
}

export interface ContactAttributeDefinition {
  /**
   * When the definition was created.
   */
  create_at: string;
  /**
   * Definition identifier.
   */
  id: string;
  /**
   * Whether the definition is enabled.
   */
  is_enabled: boolean;
  /**
   * Whether the definition is required.
   */
  is_required: boolean;
  /**
   * Whether values must be unique.
   */
  is_unique: boolean;
  /**
   * Attribute value kind.
   */
  kind: ContactAttributeKind;
  /**
   * Definition display name.
   */
  name: string;
  /**
   * Namespace governing the definition.
   */
  namespace: ContactAttributeNamespace;
  /**
   * Organization that owns the definition.
   */
  organization_id: string;
  /**
   * When the definition was last updated.
   */
  update_at: string;
}

/**
 * The kind of value an attribute accepts: text, number, or a selection.
 */
export type ContactAttributeKind = "number" | "select" | "text" | (string & {});

/**
 * ContactAttributeNamespace partitions attributes between built-in
 * system attributes and tenant-defined custom attributes.
 */
export type ContactAttributeNamespace = "custom" | "system" | (string & {});

export type ContactAuditActorKind = "organization" | "service" | "system" | "user" | (string & {});

export interface ContactCompanyProfile {
  /**
   * Incorporation country code, when specified.
   */
  incorporation_country?: string;
}

export interface ContactCreated {
  data: ContactSnapshot;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.contact.created";
}

export interface ContactDeleted {
  data: FeedDeleted;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.contact.deleted";
}

export interface ContactDuplicate {
  /**
   * First contact in the canonical candidate pair.
   */
  contact_a_id: string;
  /**
   * Second contact in the canonical candidate pair.
   */
  contact_b_id: string;
  /**
   * Recorded evidence for manual review.
   */
  evidence: string;
  /**
   * Record identifier.
   */
  id: string;
  /**
   * Reason this pair was recorded as a duplicate candidate.
   */
  reason: ContactDuplicateReason;
  /**
   * Identifier of the most recent reviewer.
   */
  resolved_by_id?: string;
  /**
   * Current processing state.
   */
  status: ContactDuplicateStatus;
}

export type ContactDuplicateReason = "channel_alias" | "channel_phone" | "messaging_relink" | "same_phone" | (string & {});

export type ContactDuplicateStatus = "dismissed" | "merged" | "open" | (string & {});

export interface ContactEmailBrief {
  /**
   * Contact that owns the email record.
   */
  contact_id: string;
  /**
   * When the email record was created.
   */
  create_at: string;
  /**
   * Email address.
   */
  email: string;
  /**
   * Email record identifier.
   */
  id: string;
  /**
   * Whether this is the primary email.
   */
  is_primary: boolean;
  /**
   * When the email record was last updated.
   */
  update_at: string;
}

export interface ContactExpansionLimitDetails {
  /**
   * Query parameter requesting the oversized expansion.
   */
  expansion: string;
  /**
   * Maximum items per contact.
   */
  limit: number;
}

export interface ContactExternalEvent {
  /**
   * Credential or staff user that recorded the event.
   */
  actor: ExternalEventActor;
  /**
   * Contact the event belongs to.
   */
  contact_id: string;
  /**
   * Field values, indexed by schema field name.
   */
  data: Record<string, ExternalEventBoolean | ExternalEventNumber | ExternalEventString>;
  /**
   * Source system's event ID.
   */
  external_id: string;
  /**
   * Recorded event ID.
   */
  id: string;
  /**
   * When the event happened in the source system.
   */
  occurred_at: string;
  /**
   * Owning organization.
   */
  organization_id: string;
  /**
   * Contact's home when the event was recorded.
   */
  outlet_id?: string;
  /**
   * When CRM recorded the event.
   */
  recorded_at: string;
  /**
   * Tenant-defined type key.
   */
  type_key: string;
}

export interface ContactFieldArchivedDetails {
  /**
   * Key of the archived field in the request.
   */
  field_key: string;
}

export interface ContactFieldValueOccupiedDetails {
  /**
   * Key of the unique field whose value another contact holds.
   */
  field_key: string;
}

export interface ContactIdentifierNotApplicableDetails {
  /**
   * Identifier type the request cannot set or keep.
   */
  identifier_type: ContactIdentifierType;
  /**
   * Why: insufficient_data or not_applicable.
   */
  state: IdentifierState;
}

/**
 * ContactIdentifierType names a sealed platform-defined identifier.
 */
export type ContactIdentifierType = "my_brn" | "my_lhdn_tin" | "my_nric" | "my_passport" | (string & {});

/**
 * ContactKind represents the kind of contact (personal vs company).
 */
export type ContactKind = "company" | "personal" | (string & {});

/**
 * ContactKind represents the kind of contact (personal vs company).
 */
export type ContactKindParam = "company" | "personal";

export interface ContactLog {
  /**
   * Identifier of the contact the note belongs to.
   */
  contact_id: string;
  /**
   * Full note text, which may be empty on historical notes.
   */
  content: string;
  /**
   * When the note was created.
   */
  create_at: string;
  /**
   * Identifier of the recorded author when available.
   */
  create_by_user_id?: string;
  /**
   * Identifier of the contact note.
   */
  id: string;
  /**
   * When the note was last updated.
   */
  update_at: string;
}

export interface ContactMerge {
  /**
   * Instant when local work and all acknowledgements completed.
   */
  completed_at?: string;
  /**
   * Record identifier.
   */
  id: string;
  /**
   * Identifier of the merged contact.
   */
  loser_id: string;
  /**
   * Acknowledgement state of each registered participant.
   */
  participants: ContactMergeParticipant[];
  /**
   * Identifier of the requesting user.
   */
  requested_by_id: string;
  /**
   * Current processing state.
   */
  status: ContactMergeStatus;
  /**
   * Identifier of the surviving contact.
   */
  survivor_id: string;
}

export interface ContactMergeIdentifierConflictDetails {
  /**
   * Types both contacts hold with different values; no values.
   */
  types: ContactIdentifierType[];
}

export interface ContactMergeParticipant {
  /**
   * Instant when the participant applied the merge.
   */
  applied_at?: string;
  /**
   * Current attempt number; a retry increments it.
   */
  attempt: number;
  /**
   * Messages placed under review by this transfer.
   */
  held?: number;
  /**
   * Number of references moved by the participant.
   */
  moved: number;
  /**
   * Why the participant failed or was rejected.
   */
  reason?: ContactMergeParticipantReason;
  /**
   * Bare name of the participant service.
   */
  service: ContactMergeService;
  /**
   * Current processing state.
   */
  status: ContactMergeParticipantStatus;
}

/**
 * ContactMergeParticipantReason is why a participant is failed or rejected.
 */
export type ContactMergeParticipantReason = "fenced" | "job_exhausted" | "pending_exhausted" | (string & {});

export type ContactMergeParticipantStatus = "accepted" | "applied" | "failed" | "pending" | "rejected" | (string & {});

export type ContactMergeService = "agentic" | "appointment" | "billing" | "commission" | "ecommerce" | "marketing" | "messaging" | "pos" | (string & {});

export type ContactMergeStatus = "blocked" | "completed" | "pending" | (string & {});

/**
 * ContactMergedDetails identifies the surviving contact for CRM_CONTACT_MERGED.
 */
export interface ContactMergedDetails {
  /**
   * Identifier of the surviving contact.
   */
  merged_into: string;
  /**
   * Equivalent alias for merged_into. The server always supplies it.
   */
  merged_into_id?: string;
}

/**
 * ContactMergedEvent replaces a deletion for a merged loser. Only readers of both
 * ends receive merged_into_id; loser-only readers invalidate by ID and revision.
 */
export interface ContactMergedEvent {
  data: FeedMerged;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.contact.merged";
}

export type ContactOutletShareReason = "customer_request" | "other" | "walk_in";

export interface ContactPersonProfile {
  /**
   * Date of birth, when available.
   */
  birthday?: string;
  /**
   * Citizenship country code, when specified.
   */
  citizenship_country?: string;
  /**
   * Recorded ethnicity, or empty when unspecified.
   */
  ethnicity: string;
  /**
   * Recorded gender, when specified.
   */
  gender?: PersonGender;
  /**
   * Nationality country code, when specified.
   */
  nationality?: string;
}

export interface ContactPhoneBrief {
  /**
   * Contact that owns the phone record.
   */
  contact_id: string;
  /**
   * When the phone record was created.
   */
  create_at: string;
  /**
   * Phone record identifier.
   */
  id: string;
  /**
   * Whether this is the primary phone.
   */
  is_primary: boolean;
  /**
   * Phone number with dialing code.
   */
  phone: string | null;
  /**
   * When the phone record was last updated.
   */
  update_at: string;
}

export interface ContactPhoneOccupiedShareAvailableDetails {
  /**
   * Whether the caller may share the contact to the selected outlet.
   */
  is_outlet_share_available: boolean;
}

export interface ContactResolvePhoneMatch {
  /**
   * Phone number to resolve.
   */
  phone: string;
  type: "phone";
}

export interface ContactSnapshot {
  /**
   * Contact identifier.
   */
  id: string;
  /**
   * Whether the contact is archived.
   */
  is_archived: boolean;
  /**
   * Personal or company contact.
   */
  kind: ContactKind;
  /**
   * Number of merges directly into this contact.
   */
  merge_count?: number;
  /**
   * Monotonic feed revision.
   */
  revision: number;
}

/**
 * ContactTagAddOutcome is what contact_tag_assignments.batch_add did to one pair.
 */
export type ContactTagAddOutcome = "added" | "unchanged" | (string & {});

/**
 * ContactTagAddResult reports one pair of contact_tag_assignments.batch_add.
 */
export interface ContactTagAddResult {
  /**
   * added: the contact now has the tag; unchanged: it already had it.
   */
  outcome: ContactTagAddOutcome;
}

export interface ContactTagAssignment {
  /**
   * When the tag was assigned.
   */
  assigned_at: string;
  /**
   * Assigned tag identifier.
   */
  id: string;
  /**
   * Assigned tag name.
   */
  name: string;
}

export interface ContactTagGroup {
  /**
   * When the group was created.
   */
  create_at: string;
  /**
   * Group identifier.
   */
  id: string;
  /**
   * Whether the group is archived.
   */
  is_archive: boolean;
  /**
   * Name of the group.
   */
  name: string;
  /**
   * Organization that owns the group.
   */
  organization_id: string;
  /**
   * How many tags from the group each contact may hold.
   */
  selection: ContactTagGroupSelection;
  /**
   * Position in the group list. Lower numbers appear first.
   */
  sort: number;
  /**
   * When the group was last updated.
   */
  update_at: string;
}

export interface ContactTagGroupConflictDetails {
  /**
   * Contacts holding more than one tag that would be in the single-selection group.
   */
  conflicting_contacts: number;
}

export type ContactTagGroupSelection = "multiple" | "single" | (string & {});

export type ContactTagGroupSelectionParam = "multiple" | "single";

export interface ContactTag {
  /**
   * When the tag was created.
   */
  create_at: string;
  /**
   * Tag description, or empty when unset.
   */
  description: string;
  /**
   * Group identifier, when the tag belongs to a group.
   */
  group_id?: string;
  /**
   * Selection mode of the tag's group.
   */
  group_selection?: ContactTagGroupSelection;
  /**
   * Tag identifier.
   */
  id: string;
  /**
   * Whether the tag is archived.
   */
  is_archived: boolean;
  /**
   * Tag name.
   */
  name: string;
  /**
   * When the tag was last updated.
   */
  update_at: string;
}

/**
 * ContactTagRemoveOutcome is what contact_tag_assignments.batch_remove did to one pair.
 */
export type ContactTagRemoveOutcome = "removed" | "unchanged" | (string & {});

/**
 * ContactTagRemoveResult reports one pair of contact_tag_assignments.batch_remove.
 */
export interface ContactTagRemoveResult {
  /**
   * removed: the contact no longer has the tag; unchanged: it did not have it.
   */
  outcome: ContactTagRemoveOutcome;
}

export interface ContactUpdated {
  data: UpdatedContactSnapshot;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.contact.updated";
}

/**
 * Contact details returned by the contact list and detail endpoints.
 */
export interface Contact {
  /**
   * Name to address the customer by: the account name of a verified
   * contact; absent otherwise, never the organization's label.
   */
  addressing_name?: string;
  /**
   * Up to 100 visible attribute associations and definitions.
   */
  attributes?: ContactAttributeBrief[];
  /**
   * Row actions authorized for this caller.
   */
  capabilities: ContactCapabilities;
  /**
   * Profile of a company contact.
   */
  company?: ContactCompanyProfile;
  /**
   * When the contact was created.
   */
  create_at: string;
  /**
   * User who created the contact, when recorded.
   */
  create_by_user_id?: string;
  /**
   * When the contact was deleted, if applicable.
   */
  delete_at?: string;
  /**
   * Primary email, when present.
   */
  emails?: ContactEmailBrief[];
  /**
   * Tenant-defined field values by field key. Archived fields are omitted,
   * and sensitive fields appear only with crm.sensitive_field.read on the
   * contact's outlets.
   */
  fields?: Record<string, BooleanValueOutput | DateValueOutput | DecimalValueOutput | EmailValueOutput | IntegerValueOutput | MultiChoiceValueOutput | PhoneValueOutput | SingleChoiceValueOutput | TextValueOutput>;
  /**
   * Contact identifier.
   */
  id: string;
  /**
   * Whether the contact is linked to a verified account.
   */
  is_verified: boolean;
  /**
   * Class of contact, which determines its profile.
   */
  kind: ContactKind;
  /**
   * Five-digit MSIC code; company contacts only, absent when unset.
   */
  lhdn_msic?: string;
  /**
   * Contact display name: the organization's label for the contact.
   */
  name: string;
  /**
   * Organization that owns the contact.
   */
  organization_id: string;
  /**
   * Home outlet, when assigned.
   */
  outlet_id?: string;
  /**
   * Profile of a personal contact.
   */
  person?: ContactPersonProfile;
  /**
   * Primary phone, when present.
   */
  phones?: ContactPhoneBrief[];
  /**
   * Preferred language code, or empty when unset.
   */
  preferred_language: string;
  /**
   * Reference to the contact's profile image, when set.
   */
  profile_image?: string;
  /**
   * Referring contact, when present.
   */
  referrer_id?: string;
  /**
   * Contact remark.
   */
  remark: string;
  /**
   * Up to 100 visible tag assignments.
   */
  tags?: ContactTagAssignment[];
  /**
   * When the contact was last updated.
   */
  update_at: string;
  /**
   * Linked user account, when present.
   */
  user_id?: string;
  /**
   * Linked account's name, synced from identity; read-only.
   */
  user_name?: string;
}

export interface ContactCapabilities {
  /**
   * Whether staff attachments may be read.
   */
  can_attachment_read_staff: boolean;
  /**
   * Whether contact attachments may be shared.
   */
  can_attachment_share: boolean;
  /**
   * Whether the caller may read the customer information for this contact.
   */
  can_customer_read: boolean;
  /**
   * Whether the caller may delete the contact.
   */
  can_delete: boolean;
  /**
   * Whether the caller may read the contact.
   */
  can_read: boolean;
  /**
   * Whether the caller may reference the contact.
   */
  can_reference: boolean;
  /**
   * Whether the caller may read the contact statement.
   */
  can_statement_read: boolean;
  /**
   * Whether the caller may share the contact statement.
   */
  can_statement_share: boolean;
  /**
   * Whether the caller may update the contact.
   */
  can_update: boolean;
  /**
   * Whether the caller may update the contact's identity.
   */
  can_update_identity: boolean;
  /**
   * Contact identifier.
   */
  id: string;
}

/**
 * Supply `person` or `company` to set profile details for the matching
 * `kind`. Omitting profile details creates an empty profile.
 */
export interface CreateContactParam {
  /**
   * Primary email address.
   */
  email?: string;
  /**
   * Tenant-defined field values by field key. Every active required field
   * needs a value.
   */
  fields?: Record<string, BooleanValue | DateValue | DecimalValue | EmailValue | IntegerValue | MultiChoiceValue | PhoneValue | SingleChoiceValue | TextValue> | null;
  /**
   * Sensitive identifiers by type. Needs crm.sensitive_field.write.
   */
  identifiers?: IdentifierParam | null;
  /**
   * Person or company profile to create.
   */
  kind: ContactKindParam;
  /**
   * Five-digit MSIC code; company contacts only.
   */
  lhdn_msic?: string;
  /**
   * Contact display name.
   */
  name: string;
  /**
   * Primary phone number.
   */
  phone?: string | null;
  /**
   * Preferred language tag.
   */
  preferred_language?: Language;
  /**
   * Contact remark.
   */
  remark?: string;
}

export interface CreateContactLogParam {
  /**
   * Contact to record the note against.
   */
  contact_id: string;
  /**
   * Nonblank note text. Whitespace in the submitted text is preserved.
   */
  content: string;
}

export interface CreateContactMergeParam {
  /**
   * CandidateID is the open duplicate candidate under review. Staff send it with PreviewVersion.
   */
  candidate_id?: string;
  /**
   * IdentifierResolutions picks the side whose value is kept for each identifier
   * type both contacts hold with different values. It names exactly those types:
   * a missing one answers 409, an extra one 422.
   */
  identifier_resolutions?: IdentifierResolutions | null;
  /**
   * Live contact to redirect.
   */
  loser_id: string;
  /**
   * PreviewVersion is the version a merge preview of this pair returned; a local change since then answers 409.
   */
  preview_version?: string;
  /**
   * Additional authorized outlets from the losing contact.
   */
  share_outlet_ids?: string[] | null;
  /**
   * Live contact to keep.
   */
  survivor_id: string;
}

export interface CreateContactTagGroupParam {
  /**
   * Group name, unique in the organization.
   */
  name: string;
  /**
   * Selection mode.
   */
  selection: ContactTagGroupSelectionParam;
  /**
   * Lower numbers appear first.
   */
  sort?: number;
}

export interface CreateContactTagParam {
  /**
   * Optional tag description.
   */
  description?: string;
  /**
   * Same-organization group.
   */
  group_id?: string | null;
  /**
   * Unique tag name.
   */
  name: string;
}

export interface CreateFieldDefinitionParam {
  /**
   * Allow list filters on the field. Fixed at creation.
   */
  is_filterable: boolean;
  /**
   * Require a value when a user creates a record. Can be turned off later, never on.
   */
  is_required: boolean;
  /**
   * Reserve each value for one record. Can be turned off later, never on.
   */
  is_unique: boolean;
  /**
   * Lowercase snake_case key, unique per object type including archived fields. Immutable.
   */
  key: string;
  /**
   * Field label by locale.
   */
  label: Record<string, string>;
  /**
   * Object type the field belongs to. Immutable.
   */
  object_type: FieldObjectTypeParam;
  /**
   * Sensitive fields need the sensitive field keys and cannot be required or filterable. Fixed at creation.
   */
  sensitivity: SensitivityParam;
  /**
   * Value constraints.
   */
  spec: BooleanFieldSpec | DateFieldSpec | DecimalFieldSpec | EmailFieldSpec | IntegerFieldSpec | MultiChoiceFieldSpec | PhoneFieldSpec | SingleChoiceFieldSpec | TextFieldSpec;
}

/**
 * The deal is homed at the selected outlet, or at the caller's only deal-write
 * outlet when none is selected.
 */
export interface CreateSalesPipelineDealParam {
  /**
   * ISO 4217 code. Defaults to the organization currency or MYR.
   */
  currency?: CurrencyParam | null;
  /**
   * Pipeline that holds the deal.
   */
  pipeline_id: string;
  /**
   * Deal priority.
   */
  priority?: SalesPipelineDealPriorityParam;
  /**
   * Deal remark of at most 500 characters.
   */
  remark?: string;
  /**
   * Initial stage; it must belong to the pipeline.
   */
  stage_id: string;
  /**
   * New or existing business.
   */
  type?: SalesPipelineDealTypeParam;
}

export interface CreateSegmentParam {
  /**
   * Dynamic only: optional consent clause with an explicit rule.
   */
  consent?: SegmentConsent | null;
  /**
   * Dynamic only: the criteria, over contact profile columns and tags, with at least one rule.
   */
  criteria?: GroupParam | null;
  /**
   * Optional description.
   */
  description?: string;
  /**
   * static (default) or dynamic. A dynamic segment needs criteria.
   */
  kind?: SegmentKindParam;
  /**
   * Display name.
   */
  name: string;
}

export interface CreateSegmentSnapshotParam {
  /**
   * Segment to freeze.
   */
  segment_id: string;
}

export interface CreateTaskParam {
  /**
   * User ID of a staff member in the task's scope.
   */
  assignee_user_id?: string | null;
  /**
   * Live contact to link. Mutually exclusive with deal_id.
   */
  contact_id?: string | null;
  /**
   * Deal to link. Mutually exclusive with contact_id.
   */
  deal_id?: string | null;
  /**
   * Deadline for the follow-up.
   */
  due_at?: string | null;
  /**
   * Optional follow-up details.
   */
  note?: string | null;
  /**
   * Home outlet for unlinked tasks.
   */
  outlet_id?: string | null;
  /**
   * Requested reminder time, on or before the deadline.
   */
  remind_at?: string | null;
  /**
   * Follow-up title.
   */
  title: string;
}

/**
 * Currency represents an ISO 4217 currency code.
 */
export type Currency = "AED" | "AFN" | "ALL" | "AMD" | "ANG" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BDT" | "BGN" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BOV" | "BRL" | "BSD" | "BTN" | "BWP" | "BYN" | "BZD" | "CAD" | "CDF" | "CHE" | "CHF" | "CHW" | "CLF" | "CLP" | "CNH" | "CNY" | "COP" | "COU" | "CRC" | "CUC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EGP" | "ERN" | "ETB" | "EUR" | "FJD" | "FKP" | "GBP" | "GEL" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HTG" | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRU" | "MUR" | "MVR" | "MWK" | "MXN" | "MXV" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SLE" | "SLL" | "SOS" | "SRD" | "SSP" | "STN" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USN" | "UYI" | "UYU" | "UYW" | "UZS" | "VED" | "VES" | "VND" | "VUV" | "WST" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XDR" | "XOF" | "XPD" | "XPF" | "XPT" | "XSU" | "XUA" | "XXX" | "YER" | "ZAR" | "ZMW" | "ZWL" | (string & {});

/**
 * Currency represents an ISO 4217 currency code.
 */
export type CurrencyParam = "AED" | "AFN" | "ALL" | "AMD" | "ANG" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BDT" | "BGN" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BOV" | "BRL" | "BSD" | "BTN" | "BWP" | "BYN" | "BZD" | "CAD" | "CDF" | "CHE" | "CHF" | "CHW" | "CLF" | "CLP" | "CNH" | "CNY" | "COP" | "COU" | "CRC" | "CUC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EGP" | "ERN" | "ETB" | "EUR" | "FJD" | "FKP" | "GBP" | "GEL" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HTG" | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRU" | "MUR" | "MVR" | "MWK" | "MXN" | "MXV" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SLE" | "SLL" | "SOS" | "SRD" | "SSP" | "STN" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USN" | "UYI" | "UYU" | "UYW" | "UZS" | "VED" | "VES" | "VND" | "VUV" | "WST" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XDR" | "XOF" | "XPD" | "XPF" | "XPT" | "XSU" | "XUA" | "XXX" | "YER" | "ZAR" | "ZMW" | "ZWL";

export interface DateFieldSpec {
  kind: "date";
  /**
   * Latest date allowed, inclusive.
   */
  max?: string | null;
  /**
   * Earliest date allowed, inclusive.
   */
  min?: string | null;
}

export interface DateFieldSpecOutput {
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

export interface DateValue {
  kind: "date";
  /**
   * The calendar date.
   */
  value: string;
}

export interface DateValueOutput {
  kind: "date";
  /**
   * The calendar date.
   */
  value: string;
}

export interface Deal {
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * ISO 4217 currency of the deal.
   */
  currency: Currency;
  /**
   * Deal identifier.
   */
  id: string;
  /**
   * Deal name.
   */
  name: string;
  /**
   * Current pipeline reference.
   */
  pipeline: DealPipeline;
  /**
   * ID of the pipeline containing the deal.
   */
  pipeline_id: string;
  /**
   * Deal priority, when specified.
   */
  priority?: SalesPipelineDealPriority;
  /**
   * Deal remark, when present.
   */
  remark?: string;
  /**
   * Revision is the deal's opaque strong entity tag, quotes included. Send it
   * unchanged as If-Match to update the deal; any write to the deal changes
   * it.
   */
  revision: string;
  /**
   * Current stage reference within the pipeline.
   */
  stage: DealStage;
  /**
   * ID of the deal's current stage.
   */
  stage_id: string;
  /**
   * New or existing business, when specified.
   */
  type?: SalesPipelineDealType;
  /**
   * Last update time in UTC.
   */
  update_at: string;
}

export interface DealSummary {
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * ISO 4217 currency of the deal.
   */
  currency: Currency;
  /**
   * Deal identifier.
   */
  id: string;
  /**
   * Deal name.
   */
  name: string;
  /**
   * Current pipeline reference.
   */
  pipeline: DealPipeline;
  /**
   * ID of the pipeline containing the deal.
   */
  pipeline_id: string;
  /**
   * Deal priority, when specified.
   */
  priority?: SalesPipelineDealPriority;
  /**
   * Revision is the deal's opaque strong entity tag, quotes included. Send it
   * unchanged as If-Match to update the deal; any write to the deal changes
   * it.
   */
  revision: string;
  /**
   * Current stage reference within the pipeline.
   */
  stage: DealStage;
  /**
   * ID of the deal's current stage.
   */
  stage_id: string;
  /**
   * New or existing business, when specified.
   */
  type?: SalesPipelineDealType;
  /**
   * Last update time in UTC.
   */
  update_at: string;
}

export interface DealCreated {
  data: DealSnapshot;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.deal.created";
}

export interface DealDeleted {
  data: FeedDeleted;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.deal.deleted";
}

export interface DealPipeline {
  /**
   * ID of the deal's pipeline.
   */
  id: string;
  /**
   * Current pipeline name.
   */
  name: string;
}

export interface DealSnapshot {
  /**
   * Deal identifier.
   */
  id: string;
  /**
   * Pipeline holding the deal.
   */
  pipeline_id: string;
  /**
   * Monotonic feed revision.
   */
  revision: number;
  /**
   * Current stage in that pipeline.
   */
  stage_id: string;
}

export interface DealStage {
  /**
   * ID of the deal's stage.
   */
  id: string;
  /**
   * Current stage name.
   */
  name: string;
  /**
   * Zero-based position within the pipeline.
   */
  sequence: number;
}

export interface DealUpdated {
  data: UpdatedDealSnapshot;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.deal.updated";
}

export interface DecimalFieldSpec {
  kind: "decimal";
  /**
   * Largest value allowed, inclusive.
   */
  max?: string | null;
  /**
   * Most fraction digits allowed. Values are never rounded.
   */
  max_scale: number;
  /**
   * Smallest value allowed, inclusive.
   */
  min?: string | null;
}

export interface DecimalFieldSpecOutput {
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
 * DecimalValue holds a decimal in its submitted scale.
 */
export interface DecimalValue {
  kind: "decimal";
  /**
   * The decimal in its submitted scale.
   */
  value: string;
}

/**
 * DecimalValue holds a decimal in its submitted scale.
 */
export interface DecimalValueOutput {
  kind: "decimal";
  /**
   * The decimal in its submitted scale.
   */
  value: string;
}

/**
 * DelegatedAccessDeniedDetails are the details of a delegated-access refusal.
 */
export interface DelegatedAccessDeniedDetails {
  /**
   * MissingPermissions lists the permission keys the access lacks (reason
   * missing_permissions).
   */
  missing_permissions?: string[];
  reason: DelegatedAccessDenyReason;
}

/**
 * DelegatedAccessDenyReason names why the delegated-access gate refused a
 * request. It is the wire reason of every 403 DELEGATED_ACCESS_* code (and of
 * the 401 DELEGATED_ACCESS_CREDENTIAL_LOCATION).
 */
export type DelegatedAccessDenyReason = "audience_mismatch" | "credential_location" | "effect_not_allowed" | "expansion_not_allowed" | "feature_not_entitled" | "filter_not_allowed" | "impersonation_not_allowed" | "kind_not_allowed" | "missing_permissions" | "organization_key_not_admitted" | "organization_mismatch" | "outlet_not_allowed" | "principal_inactive" | "route_not_allowed" | "target_mismatch" | (string & {});

/**
 * DelegatedAccessInactiveDetails are the details of DELEGATED_ACCESS_INACTIVE.
 */
export interface DelegatedAccessInactiveDetails {
  reason: DelegatedAccessInactiveReason;
}

/**
 * DelegatedAccessInactiveReason names why the server reports a delegated
 * credential inactive.
 */
export type DelegatedAccessInactiveReason = "expired" | "idle" | "revoked" | (string & {});

/**
 * DelegatedAccessUnsupportedDetails are the details of
 * DELEGATED_ACCESS_UNSUPPORTED: ContractVersion is the minimum
 * delegated_access_contract_version the server requires.
 */
export interface DelegatedAccessUnsupportedDetails {
  contract_version: number;
}

export interface DismissContactDuplicateParam {
  /**
   * Reason for dismissing this candidate.
   */
  evidence: string;
}

export interface EmailFieldSpec {
  kind: "email";
}

export interface EmailFieldSpecOutput {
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

export interface ExternalEventActor {
  /**
   * Kind of principal that recorded the event.
   */
  kind: ExternalEventActorKind;
}

export type ExternalEventActorKind = "organization" | "user" | (string & {});

export interface ExternalEventBoolean {
  /**
   * Boolean value.
   */
  is_true: boolean;
  kind: "boolean";
}

export interface ExternalEventNumber {
  kind: "number";
  /**
   * Exact JSON number represented as decimal text.
   */
  value: string;
}

export interface ExternalEventString {
  kind: "string";
  /**
   * Text, enum choice, or ISO calendar date.
   */
  value: string;
}

/**
 * Deleted is the data of a deleted event: the entity's last revision + 1.
 */
export interface FeedDeleted {
  id: string;
  revision: number;
}

/**
 * Merged invalidates the loser. The target is omitted, never null, unless the
 * reader can see both ends of the redirect.
 */
export interface FeedMerged {
  id: string;
  merged_into_id?: string;
  revision: number;
}

/**
 * FieldDefinition is a tenant-defined field as discovery returns it.
 */
export interface FieldDefinition {
  /**
   * Immutable field identity.
   */
  id: string;
  /**
   * Archived definitions keep their key and identity and are hidden from records.
   */
  is_archive: boolean;
  /**
   * Records can be filtered on the field.
   */
  is_filterable: boolean;
  /**
   * A value is required when a user creates a record.
   */
  is_required: boolean;
  /**
   * Each value is reserved for one record.
   */
  is_unique: boolean;
  /**
   * Immutable lowercase snake_case key, unique per object type.
   */
  key: string;
  /**
   * Field label by locale.
   */
  label: Record<string, string> | null;
  /**
   * Option labels in the spec's option order. Present for choice fields.
   */
  option_labels?: ChoiceOptionLabel[];
  /**
   * Sensitive values need separate read and write permission.
   */
  sensitivity: Sensitivity;
  /**
   * Value constraints.
   */
  spec: BooleanFieldSpecOutput | DateFieldSpecOutput | DecimalFieldSpecOutput | EmailFieldSpecOutput | IntegerFieldSpecOutput | MultiChoiceFieldSpecOutput | PhoneFieldSpecOutput | SingleChoiceFieldSpecOutput | TextFieldSpecOutput;
}

export interface FieldDefinitionLimitDetails {
  /**
   * Definitions allowed: 100 active, or 300 in total including archived.
   */
  limit: number;
}

/**
 * FieldObjectType names an object type that carries tenant-defined fields.
 */
export type FieldObjectType = "contact" | (string & {});

/**
 * FieldObjectType names an object type that carries tenant-defined fields.
 */
export type FieldObjectTypeParam = "contact";

/**
 * FieldSchema is the consistent set of an object type's definitions at one
 * schema revision.
 */
export interface FieldSchema {
  /**
   * Definitions in creation order.
   */
  definitions: FieldDefinition[];
  /**
   * Object type the definitions belong to.
   */
  object_type: FieldObjectType;
  /**
   * Advances on every definition change.
   */
  schema_revision: number;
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
  conjunction?: Conjunction;
  edge?: string;
  groups?: Array<Group | null> | null;
  negated?: boolean;
  quantifier?: Quantifier;
  rules?: Array<Rule | null> | null;
}

/**
 * Group combines `rules` and nested `groups` using `conjunction` (`AND` or
 * `OR`). Set `negated` to true to reverse the result of the whole group.
 *
 * To filter by related resources, set `edge` to the relationship name and
 * choose a supported `quantifier` (`SOME`, `EVERY`, or `NONE`). Use field
 * names from the related resource in that group's rules.
 */
export interface GroupParam {
  conjunction?: ConjunctionParam;
  edge?: string;
  groups?: Array<GroupParam | null> | null;
  negated?: boolean;
  quantifier?: QuantifierParam;
  rules?: Array<RuleParam | null> | null;
}

/**
 * IdentifierInput holds the sensitive identifiers to set on create. Needs
 * crm.sensitive_field.write; responses never carry the values.
 */
export interface IdentifierParam {
  /**
   * Malaysian business registration number.
   */
  my_brn?: string | null;
  /**
   * LHDN tax identification number.
   */
  my_lhdn_tin?: string | null;
  /**
   * Malaysian NRIC number.
   */
  my_nric?: string | null;
  /**
   * Passport number, as COUNTRY:NUMBER.
   */
  my_passport?: string | null;
}

/**
 * IdentifierPatchInput is the merge patch of the identifiers: a value sets its
 * type and a member null clears it.
 */
export interface IdentifierPatchParam {
  /**
   * Malaysian business registration number.
   */
  my_brn?: string | null;
  /**
   * LHDN tax identification number.
   */
  my_lhdn_tin?: string | null;
  /**
   * Malaysian NRIC number.
   */
  my_nric?: string | null;
  /**
   * Passport number, as COUNTRY:NUMBER.
   */
  my_passport?: string | null;
}

/**
 * IdentifierResolution names the contact whose identifier value survives the merge.
 */
export type IdentifierResolution = "loser" | "survivor";

/**
 * IdentifierResolutions is the client's choice per identifier type.
 */
export interface IdentifierResolutions {
  /**
   * Side kept for a conflicting BRN.
   */
  my_brn?: IdentifierResolution;
  /**
   * Side kept for a conflicting LHDN TIN.
   */
  my_lhdn_tin?: IdentifierResolution;
  /**
   * Side kept for a conflicting NRIC.
   */
  my_nric?: IdentifierResolution;
  /**
   * Side kept for a conflicting passport.
   */
  my_passport?: IdentifierResolution;
}

/**
 * IdentifierState is a type's applicability to one contact: applicable,
 * insufficient_data or not_applicable.
 */
export type IdentifierState = "applicable" | "insufficient_data" | "not_applicable" | (string & {});

export interface IntegerFieldSpec {
  kind: "integer";
  /**
   * Largest value allowed, inclusive.
   */
  max?: number | null;
  /**
   * Smallest value allowed, inclusive.
   */
  min?: number | null;
}

export interface IntegerFieldSpecOutput {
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

/**
 * KeyedAcknowledgment confirms a keyed write and names the resource it
 * affected. Retrying the write with the same idempotency key returns the same
 * acknowledgment.
 */
export interface KeyedAcknowledgment {
  /**
   * Identifier of the affected resource.
   */
  id: string;
}

export type Language = string;

export interface LeadCapture {
  /**
   * Time CRM recorded the submission.
   */
  create_at: string;
  /**
   * Capture identifier for manual linking.
   */
  id: string;
  /**
   * Mapping approved for the submitted revision.
   */
  mapping_id: string;
  /**
   * Mapping version used at submission.
   */
  mapping_version: number;
  /**
   * Masked email while review data is retained.
   */
  masked_email?: string;
  /**
   * Masked phone while review data is retained.
   */
  masked_phone?: string;
  /**
   * Outlet that owns this capture.
   */
  outlet_id: string;
  /**
   * Why this submission needs review.
   */
  reason?: LeadCaptureReviewReason;
  /**
   * Form response identifier.
   */
  response_id: string;
  /**
   * Current capture state.
   */
  state: LeadCaptureState;
}

export type LeadCaptureReviewReason = "cross_outlet_holder" | "email_only" | "no_phone" | "task_invalid" | (string & {});

export type LeadCaptureState = "created" | "linked" | "needs_review" | "resolved" | (string & {});

export type LeadCaptureStateParam = "created" | "linked" | "needs_review" | "resolved";

export interface MultiChoiceFieldSpec {
  kind: "multi_choice";
  /**
   * Most options to select. Absent means every option.
   */
  max_selections?: number | null;
  /**
   * Fewest options to select. Absent means zero.
   */
  min_selections?: number;
  /**
   * Selectable option IDs in display order.
   */
  options: string[];
}

export interface MultiChoiceFieldSpecOutput {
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
 * MultiChoiceValue is an unordered selection. An explicit empty selection uses
 * a non-nil empty slice, which encodes as [].
 */
export interface MultiChoiceValue {
  kind: "multi_choice";
  /**
   * The selected option IDs, unordered.
   */
  value: string[];
}

/**
 * MultiChoiceValue is an unordered selection. An explicit empty selection uses
 * a non-nil empty slice, which encodes as [].
 */
export interface MultiChoiceValueOutput {
  kind: "multi_choice";
  /**
   * The selected option IDs, unordered.
   */
  value: string[];
}

/**
 * Operator represents a comparison operator used in a filter Rule.
 */
export type Operator = "BETWEEN" | "CONTAINS" | "CONTAINS_FOLD" | "DWITHIN" | "ENDS_WITH" | "ENDS_WITH_FOLD" | "EQ" | "EQ_FOLD" | "GT" | "GTE" | "HAS_ALL" | "HAS_ANY" | "IN" | "IS_NOT_NULL" | "IS_NULL" | "LT" | "LTE" | "NEQ" | "NOT_IN" | "STARTS_WITH" | "STARTS_WITH_FOLD" | (string & {});

/**
 * Operator represents a comparison operator used in a filter Rule.
 */
export type OperatorParam = "BETWEEN" | "CONTAINS" | "CONTAINS_FOLD" | "DWITHIN" | "ENDS_WITH" | "ENDS_WITH_FOLD" | "EQ" | "EQ_FOLD" | "GT" | "GTE" | "HAS_ALL" | "HAS_ANY" | "IN" | "IS_NOT_NULL" | "IS_NULL" | "LT" | "LTE" | "NEQ" | "NOT_IN" | "STARTS_WITH" | "STARTS_WITH_FOLD";

/**
 * PaginationCursorInvalidDetails are the details of PAGINATION_CURSOR_INVALID.
 */
export interface PaginationCursorInvalidDetails {
  reason: PaginationCursorReason;
}

/**
 * PaginationCursorReason refines PAGINATION_CURSOR_INVALID.
 */
export type PaginationCursorReason = "malformed" | "query_mismatch" | "sort_mismatch" | "version" | (string & {});

/**
 * PaginationParamsInvalidDetails are the details of PAGINATION_PARAMS_INVALID.
 */
export interface PaginationParamsInvalidDetails {
  /**
   * MaxOffset is the offset cap, set with reason offset_too_large.
   */
  max_offset?: number;
  reason: PaginationParamsReason;
}

/**
 * PaginationParamsReason refines PAGINATION_PARAMS_INVALID.
 */
export type PaginationParamsReason = "offset_too_large" | "selector_conflict" | "sort_not_seekable" | "sort_unknown" | "total_invalid" | (string & {});

/**
 * Omitted fields keep their values. Null clears the primary phone, email,
 * remark or preferred language. The contact name must remain nonempty.
 */
export interface PartialUpdateContactByIDParam {
  /**
   * Primary email. Pass null to remove.
   */
  email?: string | null;
  /**
   * Tenant-defined field values to set, by field key. Omitted fields keep
   * their values; a key cannot also appear in unset_fields.
   */
  fields?: Record<string, BooleanValue | DateValue | DecimalValue | EmailValue | IntegerValue | MultiChoiceValue | PhoneValue | SingleChoiceValue | TextValue> | null;
  /**
   * Sensitive identifiers as a JSON Merge Patch: a value sets its type, a
   * member null clears that type, and null clears every type. Needs
   * crm.sensitive_field.write.
   */
  identifiers?: IdentifierPatchParam | null;
  /**
   * Company MSIC code. Pass null to clear.
   */
  lhdn_msic?: string | null;
  /**
   * Nonempty contact display name.
   */
  name?: string;
  /**
   * Primary phone. Pass null to remove.
   */
  phone?: string | null;
  /**
   * Language tag, or null to clear.
   */
  preferred_language?: Language | null;
  /**
   * Contact remark. Pass null to clear.
   */
  remark?: string | null;
  /**
   * Keys of tenant-defined fields to clear. A required field cannot be cleared.
   */
  unset_fields?: string[] | null;
}

/**
 * One RFC 6902 operation: add, remove or replace (no move, copy or test). Apply the ops in order.
 */
export type PatchOp = PatchOpAdd | PatchOpRemove | PatchOpReplace;

export interface PatchOpAdd {
  op: "add";
  /**
   * RFC 6901 JSON Pointer into the entity document.
   */
  path: string;
  /**
   * Any JSON value, null included.
   */
  value: unknown;
}

export interface PatchOpRemove {
  op: "remove";
  /**
   * RFC 6901 JSON Pointer into the entity document.
   */
  path: string;
}

export interface PatchOpReplace {
  op: "replace";
  /**
   * RFC 6901 JSON Pointer into the entity document.
   */
  path: string;
  /**
   * Any JSON value, null included.
   */
  value: unknown;
}

/**
 * PersonGender records the contact's reported gender.
 */
export type PersonGender = "female" | "male" | "non_binary" | "other" | "prefer_not_to_say" | (string & {});

export interface PhoneFieldSpec {
  kind: "phone";
}

export interface PhoneFieldSpecOutput {
  kind: "phone";
}

export interface PhoneValue {
  kind: "phone";
  /**
   * The phone number with its calling code.
   */
  value: string;
}

export interface PhoneValueOutput {
  kind: "phone";
  /**
   * The phone number with its calling code.
   */
  value: string;
}

export interface SalesPipeline {
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * Pipeline identifier.
   */
  id: string;
  /**
   * Pipeline name.
   */
  name: string;
  /**
   * Stages ordered by sequence and ID, when requested.
   */
  stages?: SalesPipelineStage[];
}

export interface SalesPipelineStage {
  /**
   * Stage identifier.
   */
  id: string;
  /**
   * Stage name.
   */
  name: string;
  /**
   * Closing probability in percent.
   */
  probability: number;
  /**
   * Zero-based position within the pipeline.
   */
  sequence: number;
}

/**
 * Quantifier controls how a filter group matches related resources when
 * `edge` is set. Use `SOME` for at least one match, `EVERY` for all, or `NONE`
 * for no matches. Only resources you can read count.
 */
export type Quantifier = "EVERY" | "NONE" | "SOME" | (string & {});

/**
 * Quantifier controls how a filter group matches related resources when
 * `edge` is set. Use `SOME` for at least one match, `EVERY` for all, or `NONE`
 * for no matches. Only resources you can read count.
 */
export type QuantifierParam = "EVERY" | "NONE" | "SOME";

export interface RecordContactExternalEventParam {
  /**
   * Live CRM contact that the source event belongs to.
   */
  contact_id: string;
  /**
   * Object of source event values, validated against the selected type. Maximum 16 KiB.
   */
  data: Record<string, unknown>;
  /**
   * Event identifier assigned by the source system.
   */
  external_id: string;
  /**
   * Time the source event occurred, as an RFC 3339 instant.
   */
  occurred_at: string;
  /**
   * Tenant-defined event type key.
   */
  type_key: string;
}

/**
 * ReferenceNotFoundDetails locates a failed reference supplied in the request.
 */
export interface ReferenceNotFoundDetails {
  /**
   * JSON pointer fragment locating the unavailable reference in the request body.
   */
  pointer?: string;
}

export interface ResolveOutletContactParam {
  /**
   * Primary email for a new contact.
   */
  email?: string;
  /**
   * Tenant-defined field values by field key for a new contact. Every
   * active required field needs a value; a matched contact is not modified.
   */
  fields?: Record<string, BooleanValue | DateValue | DecimalValue | EmailValue | IntegerValue | MultiChoiceValue | PhoneValue | SingleChoiceValue | TextValue> | null;
  /**
   * Identity to match.
   */
  match: ContactResolvePhoneMatch;
  /**
   * Name for a new person. Defaults to Unnamed contact.
   */
  name?: string;
  /**
   * Preferred language tag for a new contact.
   */
  preferred_language?: Language;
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
 * Rule is a single filter condition. Set `field` to the field name and `op`
 * to the comparison operator. Supply a JSON `value` if the operator takes one.
 */
export interface RuleParam {
  field?: string;
  op?: OperatorParam;
  value?: unknown;
}

/**
 * SalesPipelineDealPriority is the urgency level applied to a deal.
 */
export type SalesPipelineDealPriority = "high" | "low" | "medium" | (string & {});

/**
 * SalesPipelineDealPriority is the urgency level applied to a deal.
 */
export type SalesPipelineDealPriorityParam = "high" | "low" | "medium";

/**
 * SalesPipelineDealType distinguishes new acquisitions from
 * existing-customer expansion deals.
 */
export type SalesPipelineDealType = "existing" | "new" | (string & {});

/**
 * SalesPipelineDealType distinguishes new acquisitions from
 * existing-customer expansion deals.
 */
export type SalesPipelineDealTypeParam = "existing" | "new";

export interface SalesPipelineStageLimitDetails {
  /**
   * Requested expansion.
   */
  expansion: string;
  /**
   * Maximum stages per pipeline.
   */
  limit: number;
}

export interface Segment {
  /**
   * Dynamic segments only: the consent clause, when set.
   */
  consent?: SegmentConsentOutput;
  /**
   * When the segment was created.
   */
  create_at: string;
  /**
   * Dynamic segments the caller may read: the criteria as sent.
   */
  criteria?: Group;
  /**
   * restricted: criteria hidden from the caller; no counts.
   */
  criteria_access: SegmentCriteriaAccess;
  /**
   * Advances on every criteria or consent change.
   */
  criteria_revision: number;
  /**
   * Description; empty when none.
   */
  description: string;
  /**
   * Dynamic segments only: when the last full evaluation completed.
   */
  evaluated_at?: string;
  /**
   * Dynamic only: pending, current, or invalid when criteria no longer apply.
   */
  evaluation_state?: SegmentEvaluationState;
  /**
   * Segment identifier.
   */
  id: string;
  /**
   * Static (edited by hand) or dynamic (evaluated).
   */
  kind: SegmentKind;
  /**
   * Display name.
   */
  name: string;
  /**
   * Kind of record the segment holds.
   */
  object_type: SegmentObjectType;
  /**
   * When the segment was last updated.
   */
  update_at: string;
  /**
   * Live members the caller may read now; never a stored total.
   */
  visible_member_count?: number;
}

/**
 * SegmentConsent is the optional consent clause of a dynamic segment. It is a
 * membership filter, not proof of consent: senders re-check consent at send
 * time.
 */
export interface SegmentConsent {
  /**
   * Channel whose consent state is read.
   */
  channel: ConsentChannelParam;
  /**
   * Purpose whose consent state is read.
   */
  purpose: ConsentPurposeParam;
  /**
   * exclude_denied: not denied; keeps all but withdrawn or objected. require_granted: status granted only.
   */
  rule: SegmentConsentRuleParam;
}

/**
 * SegmentConsent is the optional consent clause of a dynamic segment. It is a
 * membership filter, not proof of consent: senders re-check consent at send
 * time.
 */
export interface SegmentConsentOutput {
  /**
   * Channel whose consent state is read.
   */
  channel: ConsentChannel;
  /**
   * Purpose whose consent state is read.
   */
  purpose: ConsentPurpose;
  /**
   * exclude_denied: not denied; keeps all but withdrawn or objected. require_granted: status granted only.
   */
  rule: SegmentConsentRule;
}

/**
 * SegmentConsentRule: exclude_denied means "not denied": it keeps every
 * contact that is not withdrawn or objected, consent unknown included, and
 * never means consented. require_granted keeps contacts whose status is
 * granted.
 */
export type SegmentConsentRule = "exclude_denied" | "require_granted" | (string & {});

/**
 * SegmentConsentRule: exclude_denied means "not denied": it keeps every
 * contact that is not withdrawn or objected, consent unknown included, and
 * never means consented. require_granted keeps contacts whose status is
 * granted.
 */
export type SegmentConsentRuleParam = "exclude_denied" | "require_granted";

/**
 * SegmentCriteriaAccess says whether the reader may see a segment's criteria.
 */
export type SegmentCriteriaAccess = "full" | "restricted" | (string & {});

/**
 * SegmentEvaluationState is set on dynamic segments only.
 */
export type SegmentEvaluationState = "current" | "invalid" | "pending" | (string & {});

export type SegmentKind = "dynamic" | "static" | (string & {});

export type SegmentKindParam = "dynamic" | "static";

export interface SegmentLimitDetails {
  /**
   * Dynamic segments allowed per organization.
   */
  limit: number;
}

/**
 * SegmentMembershipAddOutcome is what segment_memberships.batch_add did to one pair.
 */
export type SegmentMembershipAddOutcome = "added" | "unchanged" | (string & {});

/**
 * SegmentMembershipAddResult reports one pair of segment_memberships.batch_add.
 */
export interface SegmentMembershipAddResult {
  /**
   * added: the contact entered the segment; unchanged: it was already a member.
   */
  outcome: SegmentMembershipAddOutcome;
}

/**
 * SegmentMembershipCause is why the member entered. It is fixed at insert and
 * repeated unchanged when the row is re-emitted.
 */
export type SegmentMembershipCause = "criteria_change" | "data_change" | "initial_evaluation" | "manual" | (string & {});

export interface SegmentMembershipCreated {
  data: SegmentMembershipSnapshot;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.segment_membership.created";
}

export interface SegmentMembershipDeleted {
  data: FeedDeleted;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.segment_membership.deleted";
}

/**
 * SegmentMembershipRemoveOutcome is what segment_memberships.batch_remove did to one pair.
 */
export type SegmentMembershipRemoveOutcome = "removed" | "unchanged" | (string & {});

/**
 * SegmentMembershipRemoveResult reports one pair of segment_memberships.batch_remove.
 */
export interface SegmentMembershipRemoveResult {
  /**
   * removed: the contact left the segment; unchanged: it was not a member.
   */
  outcome: SegmentMembershipRemoveOutcome;
}

export interface SegmentMembershipSnapshot {
  /**
   * Why the member entered; never why a frame was delivered.
   */
  cause: SegmentMembershipCause;
  /**
   * Member contact.
   */
  contact_id: string;
  /**
   * Segment criteria revision when the member entered.
   */
  criteria_revision: number;
  /**
   * When the member entered.
   */
  entered_at: string;
  /**
   * Membership identifier; a new stint gets a new one.
   */
  id: string;
  /**
   * Monotonic feed revision.
   */
  revision: number;
  /**
   * Segment holding the contact.
   */
  segment_id: string;
  /**
   * Manual edit or evaluation.
   */
  source: SegmentMembershipSource;
}

export type SegmentMembershipSource = "evaluation" | "manual" | (string & {});

export interface SegmentMembershipUpdated {
  data: UpdatedSegmentMembershipSnapshot;
  id: string;
  organization_id: string;
  timestamp: string;
  type: "crm.segment_membership.updated";
}

export type SegmentObjectType = "contact" | (string & {});

export interface SegmentSnapshot {
  /**
   * Consent clause the snapshot copies, when set.
   */
  consent?: SegmentConsentOutput;
  /**
   * When the snapshot was requested.
   */
  create_at: string;
  /**
   * restricted: criteria hidden from the caller; no counts.
   */
  criteria_access: SegmentCriteriaAccess;
  /**
   * Segment criteria revision the snapshot copies.
   */
  criteria_revision: number;
  /**
   * When the members were evaluated. Not proof of current consent.
   */
  evaluated_at?: string;
  /**
   * Snapshot identifier.
   */
  id: string;
  /**
   * Segment kind at build time.
   */
  kind: SegmentKind;
  /**
   * Segment the snapshot was built from.
   */
  segment_id: string;
  /**
   * building, ready or failed; members are readable once ready.
   */
  state: SegmentSnapshotState;
  /**
   * Live snapshot members the caller may read now.
   */
  visible_member_count?: number;
}

export interface SegmentSnapshotMember {
  /**
   * Member contact.
   */
  contact_id: string;
}

export type SegmentSnapshotState = "building" | "failed" | "ready" | (string & {});

/**
 * Sensitivity classifies how a field's values are exposed.
 */
export type Sensitivity = "normal" | "sensitive" | (string & {});

/**
 * Sensitivity classifies how a field's values are exposed.
 */
export type SensitivityParam = "normal" | "sensitive";

export interface ShareOutletContactParam {
  /**
   * Optional note recorded in contact history.
   */
  note?: string;
  /**
   * Phone number of the existing contact.
   */
  phone: string;
  /**
   * Reason for sharing this contact.
   */
  reason: ContactOutletShareReason;
}

export interface SingleChoiceFieldSpec {
  kind: "single_choice";
  /**
   * Selectable option IDs in display order.
   */
  options: string[];
}

export interface SingleChoiceFieldSpecOutput {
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

export interface Task {
  /**
   * Durable Agentic operation that created the task.
   */
  agent_operation_id?: string;
  /**
   * Agent execution that created the task.
   */
  agent_run_id?: string;
  /**
   * Assigned staff user.
   */
  assignee_user_id?: string;
  /**
   * The caller's authorization for this task.
   */
  capabilities: TaskCapabilities;
  /**
   * When the task was completed.
   */
  completed_at?: string;
  /**
   * Actor that completed the task.
   */
  completed_by?: TaskActor;
  /**
   * Linked contact.
   */
  contact_id?: string;
  /**
   * Creation time.
   */
  create_at: string;
  /**
   * Actor that opened the task.
   */
  created_by: TaskActor;
  /**
   * Linked deal.
   */
  deal_id?: string;
  /**
   * Follow-up deadline.
   */
  due_at?: string;
  /**
   * Task identifier.
   */
  id: string;
  /**
   * Follow-up details.
   */
  note?: string;
  /**
   * Organization that owns the task.
   */
  organization_id: string;
  /**
   * Home outlet, when applicable.
   */
  outlet_id?: string;
  /**
   * Scheduled assignee reminder.
   */
  remind_at?: string;
  /**
   * Current lifecycle state.
   */
  status: TaskStatus;
  /**
   * Follow-up title.
   */
  title: string;
  /**
   * Last modification time.
   */
  update_at: string;
}

export interface TaskActor {
  /**
   * Kind of principal responsible for the action.
   */
  kind: ContactAuditActorKind;
}

/**
 * TaskCapabilities exposes the update authorization shared by editing and
 * status transitions. Lifecycle checks still apply.
 */
export interface TaskCapabilities {
  /**
   * Whether the caller is authorized to edit or change the status of this task.
   */
  can_update: boolean;
  /**
   * Identifier of the task this decision applies to.
   */
  id: string;
}

export type TaskStatus = "cancelled" | "done" | "open" | (string & {});

export type TaskStatusParam = "cancelled" | "done" | "open";

export interface TextFieldSpec {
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

export interface TextFieldSpecOutput {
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

/**
 * TotalMode selects whether a list response counts its rows.
 */
export type TotalMode = "exact" | "none";

export interface UpdateContactTagGroupParam {
  /**
   * New group name.
   */
  name?: string;
  /**
   * New selection mode.
   */
  selection?: ContactTagGroupSelectionParam;
  /**
   * New sort order.
   */
  sort?: number;
}

/**
 * An omitted field keeps its value and null clears it. A remark keeps 1 to 500
 * characters after trimming each line.
 */
export interface UpdateDealParam {
  /**
   * Supplying a different currency or null fails validation.
   */
  currency?: CurrencyParam | null;
  /**
   * Deal priority; null clears it.
   */
  priority?: SalesPipelineDealPriorityParam | null;
  /**
   * Deal remark; null clears it.
   */
  remark?: string | null;
  /**
   * Target stage; it must belong to the deal's current pipeline.
   */
  stage_id?: string;
  /**
   * New or existing business; null clears it.
   */
  type?: SalesPipelineDealTypeParam | null;
}

export interface UpdateFieldDefinitionParam {
  /**
   * Set false to stop requiring a value; true is refused unless already set.
   */
  is_required?: boolean;
  /**
   * Set false to stop reserving values; true is refused unless already set.
   */
  is_unique?: boolean;
  /**
   * New label by locale.
   */
  label?: Record<string, string> | null;
}

export interface UpdateSegmentParam {
  /**
   * Dynamic only: new consent clause, or null to remove it. Restarts evaluation.
   */
  consent?: SegmentConsent | null;
  /**
   * Dynamic only: new criteria; restarts evaluation and recovers an invalid segment.
   */
  criteria?: GroupParam;
  /**
   * New description; an empty string clears it.
   */
  description?: string;
  /**
   * New display name.
   */
  name?: string;
}

export interface UpdateTaskParam {
  /**
   * New staff user ID or null to unassign.
   */
  assignee_user_id?: string | null;
  /**
   * New contact link or null to clear.
   */
  contact_id?: string | null;
  /**
   * Replacement deal link or null to clear it.
   */
  deal_id?: string | null;
  /**
   * Replacement deadline or null to clear it.
   */
  due_at?: string | null;
  /**
   * Replacement note or null to clear it.
   */
  note?: string | null;
  /**
   * New reminder time or null to clear.
   */
  remind_at?: string | null;
  /**
   * Replacement title.
   */
  title?: string;
}

/**
 * Updated is the data of an updated event: a patch from the document at
 * BaseRevision to the document at Revision. T is the entity DTO the patch
 * applies to. Object is the full DTO after the change, set on webhooks only.
 */
export interface UpdatedContactSnapshot {
  base_revision: number;
  id: string;
  object?: ContactSnapshot;
  patch: PatchOp[];
  revision: number;
}

/**
 * Updated is the data of an updated event: a patch from the document at
 * BaseRevision to the document at Revision. T is the entity DTO the patch
 * applies to. Object is the full DTO after the change, set on webhooks only.
 */
export interface UpdatedDealSnapshot {
  base_revision: number;
  id: string;
  object?: DealSnapshot;
  patch: PatchOp[];
  revision: number;
}

/**
 * Updated is the data of an updated event: a patch from the document at
 * BaseRevision to the document at Revision. T is the entity DTO the patch
 * applies to. Object is the full DTO after the change, set on webhooks only.
 */
export interface UpdatedSegmentMembershipSnapshot {
  base_revision: number;
  id: string;
  object?: SegmentMembershipSnapshot;
  patch: PatchOp[];
  revision: number;
}
