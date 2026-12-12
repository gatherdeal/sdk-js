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
  fields?: Record<string, TextFieldValue> | null;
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
   * Preferred language code.
   */
  preferred_language?: string;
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

export type CRMEvent = ContactCreated | ContactDeleted | ContactUpdated | DealCreated | DealDeleted | DealUpdated | SegmentMembershipCreated | SegmentMembershipDeleted | SegmentMembershipUpdated;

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
  kind: ContactAttributeKind;
  /**
   * Definition display name.
   */
  name: string;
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
  reason: ContactDuplicateReason;
  /**
   * Identifier of the most recent reviewer.
   */
  resolved_by_id?: string;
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
  identifier_type: ContactIdentifierType;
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
   * Number of references moved by the participant.
   */
  moved: number;
  service: ContactMergeService;
  status: ContactMergeParticipantStatus;
}

export type ContactMergeParticipantStatus = "applied" | "pending" | "rejected" | (string & {});

export type ContactMergeService = "agentic" | "appointment" | "billing" | "commission" | "ecommerce" | "marketing" | "messaging" | "pos" | (string & {});

export type ContactMergeStatus = "completed" | "pending" | (string & {});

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
  capabilities: ContactCapabilities;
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
  fields?: Record<string, TextFieldValueOutput>;
  /**
   * Contact identifier.
   */
  id: string;
  /**
   * Whether the contact is linked to a verified account.
   */
  is_verified: boolean;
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
  fields?: Record<string, TextFieldValue> | null;
  identifiers?: IdentifierParam | null;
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
   * Preferred language code.
   */
  preferred_language?: string;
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
  identifier_resolutions?: IdentifierResolutions | null;
  /**
   * Live contact to redirect.
   */
  loser_id: string;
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
  object_type: FieldObjectTypeParam;
  sensitivity: SensitivityParam;
  spec: TextFieldSpec;
}

/**
 * The deal is homed at the selected outlet, or at the caller's only deal-write
 * outlet when none is selected.
 */
export interface CreateSalesPipelineDealParam {
  currency?: CurrencyParam | null;
  /**
   * Pipeline that holds the deal.
   */
  pipeline_id: string;
  priority?: SalesPipelineDealPriorityParam;
  /**
   * Deal remark of at most 500 characters.
   */
  remark?: string;
  /**
   * Initial stage; it must belong to the pipeline.
   */
  stage_id: string;
  type?: SalesPipelineDealTypeParam;
}

export interface CreateSegmentParam {
  consent?: SegmentConsent | null;
  criteria?: GroupParam | null;
  /**
   * Optional description.
   */
  description?: string;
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

export interface Deal {
  /**
   * Creation time in UTC.
   */
  create_at: string;
  currency: Currency;
  /**
   * Deal identifier.
   */
  id: string;
  /**
   * Deal name.
   */
  name: string;
  pipeline: DealPipeline;
  /**
   * ID of the pipeline containing the deal.
   */
  pipeline_id: string;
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
  stage: DealStage;
  /**
   * ID of the deal's current stage.
   */
  stage_id: string;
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
  currency: Currency;
  /**
   * Deal identifier.
   */
  id: string;
  /**
   * Deal name.
   */
  name: string;
  pipeline: DealPipeline;
  /**
   * ID of the pipeline containing the deal.
   */
  pipeline_id: string;
  priority?: SalesPipelineDealPriority;
  /**
   * Revision is the deal's opaque strong entity tag, quotes included. Send it
   * unchanged as If-Match to update the deal; any write to the deal changes
   * it.
   */
  revision: string;
  stage: DealStage;
  /**
   * ID of the deal's current stage.
   */
  stage_id: string;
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

export interface ExternalEventActor {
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
  sensitivity: Sensitivity;
  spec: TextFieldSpecOutput;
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
 * IdentifierResolutions is the client's choice per identifier type. A choice for
 * a type that is not in conflict is ignored.
 */
export interface IdentifierResolutions {
  my_brn?: IdentifierResolution;
  my_lhdn_tin?: IdentifierResolution;
  my_nric?: IdentifierResolution;
  my_passport?: IdentifierResolution;
}

/**
 * IdentifierState is a type's applicability to one contact: applicable,
 * insufficient_data or not_applicable.
 */
export type IdentifierState = "applicable" | "insufficient_data" | "not_applicable" | (string & {});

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
  fields?: Record<string, TextFieldValue> | null;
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
   * Language code, or null to clear.
   */
  preferred_language?: string | null;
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
  fields?: Record<string, TextFieldValue> | null;
  match: ContactResolvePhoneMatch;
  /**
   * Name for a new person. Defaults to Unnamed contact.
   */
  name?: string;
  /**
   * Preferred language code for a new contact.
   */
  preferred_language?: string;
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
  consent?: SegmentConsentOutput;
  /**
   * When the segment was created.
   */
  create_at: string;
  criteria?: Group;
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
  evaluation_state?: SegmentEvaluationState;
  /**
   * Segment identifier.
   */
  id: string;
  kind: SegmentKind;
  /**
   * Display name.
   */
  name: string;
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
  channel: ConsentChannelParam;
  purpose: ConsentPurposeParam;
  rule: SegmentConsentRuleParam;
}

/**
 * SegmentConsent is the optional consent clause of a dynamic segment. It is a
 * membership filter, not proof of consent: senders re-check consent at send
 * time.
 */
export interface SegmentConsentOutput {
  channel: ConsentChannel;
  purpose: ConsentPurpose;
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
  outcome: SegmentMembershipRemoveOutcome;
}

export interface SegmentMembershipSnapshot {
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
  consent?: SegmentConsentOutput;
  /**
   * When the snapshot was requested.
   */
  create_at: string;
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
  kind: SegmentKind;
  /**
   * Segment the snapshot was built from.
   */
  segment_id: string;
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
  reason: ContactOutletShareReason;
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
  capabilities: TaskCapabilities;
  /**
   * When the task was completed.
   */
  completed_at?: string;
  completed_by?: TaskActor;
  /**
   * Linked contact.
   */
  contact_id?: string;
  /**
   * Creation time.
   */
  create_at: string;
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

/**
 * TextFieldSpec bounds a text value by code points.
 */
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

/**
 * TextFieldSpec bounds a text value by code points.
 */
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

/**
 * TextFieldValue is a text value, kept verbatim.
 */
export interface TextFieldValue {
  kind: "text";
  /**
   * Text as submitted.
   */
  value: string;
}

/**
 * TextFieldValue is a text value, kept verbatim.
 */
export interface TextFieldValueOutput {
  kind: "text";
  /**
   * Text as submitted.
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
  currency?: CurrencyParam | null;
  priority?: SalesPipelineDealPriorityParam | null;
  /**
   * Deal remark; null clears it.
   */
  remark?: string | null;
  /**
   * Target stage; it must belong to the deal's current pipeline.
   */
  stage_id?: string;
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
  consent?: SegmentConsent | null;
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
