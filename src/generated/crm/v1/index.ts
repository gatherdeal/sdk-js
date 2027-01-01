// Generated from the GatherDeal public API contracts. Do not edit.

import * as op from "./operations.js";

/** The crm API, version v1. */
export const service = {
  name: "crm",
  version: "v1",
  baseURL: "https://api.gatherdeal.ai/crm",
} as const;

/** Operations by member path. */
export const operations = {
  contactDuplicates: {
    /**
     * Dismiss Contact Duplicate
     *
     * Dismisses an open duplicate candidate and records the reason and the review evidence.
     *
     * Requires one of the permissions `crm.contact_duplicate.write`, `crm.contact_merge.write`.
     */
    dismiss: op.contactDuplicatesDismiss,
    /**
     * Get a contact duplicate.
     *
     * Retrieves one contact duplicate candidate, resolved ones included.
     *
     * Requires one of the permissions `crm.contact_duplicate.read`, `crm.contact_merge.read`.
     */
    get: op.contactDuplicatesGet,
    /**
     * List contact duplicates.
     *
     * Lists contact duplicate candidates for review, the open ones unless status asks for resolved ones.
     *
     * Requires one of the permissions `crm.contact_duplicate.read`, `crm.contact_merge.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactDuplicatesList,
  },
  contactExternalEvents: {
    /**
     * Create a contact external event.
     *
     * Records a tenant-defined contact event and returns its ID. Reuse the same type and external ID when retrying a source event.
     *
     * Requires the permissions `crm.contact_external_event.write`.
     */
    create: op.contactExternalEventsCreate,
    /**
     * List contact external events.
     *
     * Lists events recorded for one live contact. Use contact_id to select the contact and occurred_at[gte] to limit the timeline. Results default to newest occurrence first.
     *
     * Requires the permissions `crm.contact_external_event.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactExternalEventsList,
  },
  contactLinkConflicts: {
    /**
     * List contact link conflicts.
     *
     * Lists customer accounts without a contact that wait for staff to decide about them.
     *
     * Requires the permissions `crm.contact_merge.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactLinkConflictsList,
    /**
     * Resolve Contact Link Conflict
     *
     * Resolves an open link conflict, given the contact and link revision the list showed. same_person gives the account the contact and its history; on an unlinked conflict target_contact_id names another contact without an account. The account's phone goes to that contact too. Another account that had the contact gets an unlinked conflict. different_person takes the phone off the contact and links the account as a sign-up does; the conflict stays open when another contact that holds the phone needs the same decision. A contact of an account that still has the number keeps it: the resolved account then gets a contact without it, and is_phone_kept is true.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `crm.contact_merge.write`.
     */
    resolve: op.contactLinkConflictsResolve,
  },
  contactLogs: {
    /**
     * Batch Create Contact Logs
     *
     * Creates up to 100 contact notes in one atomic batch. Use when several contact notes must be saved together.
     *
     * Requires the permissions `crm.contact.read`, `crm.contact.write`.
     */
    batchCreate: op.contactLogsBatchCreate,
    /**
     * Create a contact log.
     *
     * Creates one contact note and returns its ID. Use when recording a single interaction or observation about a contact.
     *
     * Requires the permissions `crm.contact.read`, `crm.contact.write`.
     */
    create: op.contactLogsCreate,
    /**
     * List contact logs.
     *
     * Lists notes recorded for one contact. Use when reviewing that contact's interaction history.
     *
     * Requires the permissions `crm.contact.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactLogsList,
  },
  contactMerges: {
    /**
     * Create a contact merge.
     *
     * Merges two live contacts of the same kind. Keep the linked account as the survivor and use share_outlet_ids for explicit outlet grants. The acknowledgement identifies the merge.
     *
     * Requires the permissions `crm.contact.write`, `crm.contact_merge.write`.
     */
    create: op.contactMergesCreate,
    /**
     * Get a contact merge.
     *
     * Retrieves one contact merge and its participant acknowledgements.
     *
     * Requires the permissions `crm.contact_merge.read`.
     */
    get: op.contactMergesGet,
    /**
     * List contact merges.
     *
     * Lists contact merges and their participant acknowledgements.
     *
     * Requires the permissions `crm.contact_merge.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactMergesList,
  },
  contactOutletShares: {
    /**
     * Share Outlet Contact
     *
     * Shares an existing CRM contact by phone with an authorized outlet and records the reason in contact history. Use for walk-ins or when a customer requests sharing. The home outlet is preserved.
     *
     * Requires the permissions `crm.contact_outlet_share.write`.
     */
    grantAccess: op.contactOutletSharesGrantAccess,
  },
  contactSnapshots: {
    /**
     * List contact snapshots.
     *
     * Lists the contact state used to bootstrap or resynchronize the CRM event feed.
     *
     * Requires one of the permissions `crm.contact.read`, `crm.contact_snapshot.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactSnapshotsList,
  },
  contactTagAssignments: {
    /**
     * Add Contact Tag Assignment
     *
     * Attaches one existing, unarchived tag to one contact; an existing assignment is left unchanged. Use when labeling a single contact with a single tag.
     *
     * Requires the permissions `crm.contact.write` and one of the permissions `crm.contact.read`, `crm.contact_tag.read`.
     */
    add: op.contactTagAssignmentsAdd,
    /**
     * Batch Add Contact Tag Assignments
     *
     * Attaches existing, unarchived tags in one atomic batch of up to 100 distinct contact-and-tag pairs. Use when several assignments must be applied together.
     *
     * Requires the permissions `crm.contact.write` and one of the permissions `crm.contact.read`, `crm.contact_tag.read`.
     */
    batchAdd: op.contactTagAssignmentsBatchAdd,
    /**
     * Batch Remove Contact Tag Assignments
     *
     * Detaches tags in one atomic batch of up to 100 distinct contact-and-tag pairs. Use when several assignments must be removed together.
     *
     * Requires the permissions `crm.contact.write` and one of the permissions `crm.contact.read`, `crm.contact_tag.read`.
     */
    batchRemove: op.contactTagAssignmentsBatchRemove,
    /**
     * Remove Contact Tag Assignment
     *
     * Detaches one tag from one contact. Use when a single contact should no longer carry that tag.
     *
     * Requires the permissions `crm.contact.write` and one of the permissions `crm.contact.read`, `crm.contact_tag.read`.
     */
    remove: op.contactTagAssignmentsRemove,
  },
  contactTagGroups: {
    /**
     * Create a contact tag group.
     *
     * Creates a contact tag group and returns its ID. Use single selection for mutually exclusive tags.
     *
     * Requires one of the permissions `crm.contact_tag.write`, `crm.contact_tag_group.write`.
     */
    create: op.contactTagGroupsCreate,
    /**
     * Delete a contact tag group.
     *
     * Archives a group and retains its tags and existing assignments.
     *
     * Requires one of the permissions `crm.contact_tag.delete`, `crm.contact_tag_group.delete`.
     */
    delete: op.contactTagGroupsDelete,
    /**
     * Get a contact tag group.
     *
     * Retrieves one group and its selection mode.
     *
     * Requires one of the permissions `crm.contact.read`, `crm.contact_tag.read`, `crm.contact_tag_group.read`.
     */
    get: op.contactTagGroupsGet,
    /**
     * List contact tag groups.
     *
     * Lists the organization's groups, including archived groups.
     *
     * Requires one of the permissions `crm.contact.read`, `crm.contact_tag.read`, `crm.contact_tag_group.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactTagGroupsList,
    /**
     * Update a contact tag group.
     *
     * Changes the supplied fields. A switch to single selection requires every contact to satisfy the new limit.
     *
     * Requires one of the permissions `crm.contact_tag.write`, `crm.contact_tag_group.write`.
     */
    update: op.contactTagGroupsUpdate,
  },
  contactTags: {
    /**
     * Batch Create Contact Tags
     *
     * Creates up to 100 contact tag definitions in one atomic batch. Use when adding several reusable labels to the organization's tag catalog.
     *
     * Requires the permissions `crm.contact_tag.write`.
     */
    batchCreate: op.contactTagsBatchCreate,
    /**
     * Create a contact tag.
     *
     * Creates one contact tag definition and returns its ID. Use when adding a reusable label to the organization's tag catalog.
     *
     * Requires the permissions `crm.contact_tag.write`.
     */
    create: op.contactTagsCreate,
    /**
     * List contact tags.
     *
     * Lists the organization's contact tag definitions. Use when finding existing tags and their IDs.
     *
     * Requires one of the permissions `crm.contact.read`, `crm.contact_tag.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactTagsList,
  },
  contacts: {
    /**
     * Batch Create Contacts
     *
     * Creates up to 100 contacts in one outlet in a single atomic batch. Use when several contacts must be added together.
     *
     * Requires the permissions `crm.contact.write`.
     */
    batchCreate: op.contactsBatchCreate,
    /**
     * Create a contact.
     *
     * Creates one CRM contact and returns its ID. Use when adding a single person or business.
     *
     * Requires the permissions `crm.contact.write`.
     */
    create: op.contactsCreate,
    /**
     * Resolve Outlet Contact
     *
     * Finds a CRM contact at the authorized outlet by phone, or creates a person if the phone is unclaimed. Send match.type=phone and the number in match.phone. An existing contact is never modified. A phone held outside the outlet returns a conflict. When the conflict includes a share hint, share the contact to the outlet and retry.
     *
     * Requires the permissions `crm.contact.read`, `crm.contact.write`.
     */
    findOrCreate: op.contactsFindOrCreate,
    /**
     * Get a contact.
     *
     * Retrieves one contact by ID. Use when the contact ID is known and its details are needed.
     *
     * Requires the permissions `crm.contact.read`.
     */
    get: op.contactsGet,
    /**
     * List contacts.
     *
     * Lists CRM contacts visible to the caller, with filters. Use when browsing contacts or finding contacts that match given criteria.
     *
     * Requires the permissions `crm.contact.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.contactsList,
    /**
     * Unlink Contact Account
     *
     * Takes the customer account off a contact, keeps the link history and opens a link conflict for the account. The contact is never given to another account automatically.
     *
     * Requires the permissions `crm.contact_merge.write`.
     */
    unlinkAccount: op.contactsUnlinkAccount,
    /**
     * Update a contact.
     *
     * Updates the supplied fields of an existing contact. The ETag response header carries the contact's new revision. Use when correcting or changing details of a known contact.
     *
     * Requires the permissions `crm.contact.write`.
     *
     * Optionally pass the revision from `crm.contacts.get` as the `ifMatch` request option. A stale revision fails with `PRECONDITION_FAILED`: read again, reapply the change, and retry.
     */
    update: op.contactsUpdate,
  },
  dealContacts: {
    /**
     * List deal contacts.
     *
     * Lists the contacts linked to a deal that the caller may read. Use when the people on a deal are needed; pass contact_id to the contacts operations.
     *
     * Requires the permissions `crm.contact.read`, `crm.deal.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.dealContactsList,
  },
  dealSnapshots: {
    /**
     * List deal snapshots.
     *
     * Lists the deal state used to bootstrap or resynchronize the CRM event feed.
     *
     * Requires one of the permissions `crm.deal.read`, `crm.deal_snapshot.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.dealSnapshotsList,
  },
  deals: {
    /**
     * Create a deal.
     *
     * Creates a deal in a given pipeline stage and returns its ID. Use when adding a sales opportunity.
     *
     * Requires the permissions `crm.deal.read`, `crm.deal.write`.
     */
    create: op.dealsCreate,
    /**
     * Get a deal.
     *
     * Retrieves one deal with its pipeline and stage. Use when a known deal's details or current revision are needed.
     *
     * Requires the permissions `crm.deal.read`.
     */
    get: op.dealsGet,
    /**
     * List deals.
     *
     * Lists deals visible to the caller with their pipelines and stages. Use when browsing deals or finding deals in a pipeline or stage.
     *
     * Requires the permissions `crm.deal.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.dealsList,
    /**
     * Update a deal.
     *
     * Updates a deal's name, stage, priority, type or remark, using its current revision. Use when moving a deal through its pipeline or changing those details.
     *
     * Requires the permissions `crm.deal.read`, `crm.deal.write`.
     *
     * Pass the revision from `crm.deals.get` as the `ifMatch` request option. A stale revision fails with `PRECONDITION_FAILED`: read again, reapply the change, and retry.
     */
    update: op.dealsUpdate,
  },
  events: {
    /**
     * Subscribe Events
     *
     * Requires one of the permissions `crm.contact.read`, `crm.contact_snapshot.read`, `crm.deal.read`, `crm.deal_snapshot.read`, `crm.segment.read`, `crm.task.read`.
     *
     * Send credentials only in the Authorization header.
     *
     * - `event: checkpoint` opens every connection. The frame id is a cursor and its data is `{}`.
     * - `event: data` carries `{id, type, timestamp, organization_id, data}`. Delivery is at least once. Deduplicate by the event object's id. Resume with `Last-Event-ID` set to the last handled frame cursor.
     * - `event: error` carries a problem document. `FEED_RESYNC_REQUIRED` is terminal at open or in a frame.
     *
     * For bootstrap or resync, open without a cursor, take the opening checkpoint, load the REST snapshot, then apply events from that checkpoint and reconcile by entity revision.
     *
     * Replay is available for 72 hours. Streams close after 15 minutes. Reconnect with the cursor. Each replica permits 4 concurrent delegated streams per credential and 16 per organization. Exceeding either limit returns HTTP 429 with `Retry-After` before the stream opens.
     */
    subscribe: op.eventsSubscribe,
  },
  fieldDefinitions: {
    /**
     * Archive Field Definition
     *
     * Hides a definition from records and filters. Its key, identity and reserved unique values are kept. Requiredness is turned off, and restoring the definition does not turn it back on.
     *
     * Requires the permissions `crm.field_definition.delete`.
     */
    archive: op.fieldDefinitionsArchive,
    /**
     * Create a field definition.
     *
     * Creates a tenant-defined field for an object type and returns its ID. An object type holds at most 100 active and 300 total definitions.
     *
     * Requires the permissions `crm.field_definition.write`.
     */
    create: op.fieldDefinitionsCreate,
    /**
     * Unarchive Field Definition
     *
     * Restores an archived definition with the same ID and key, within the 100 active definition limit.
     *
     * Requires the permissions `crm.field_definition.write`.
     */
    unarchive: op.fieldDefinitionsUnarchive,
    /**
     * Update a field definition.
     *
     * Changes a definition's label, appends or renames a choice field's options, or turns requiredness or uniqueness off. Options cannot be removed or reordered.
     *
     * Requires the permissions `crm.field_definition.write`.
     */
    update: op.fieldDefinitionsUpdate,
  },
  fieldSchemas: {
    /**
     * Get a field schema.
     *
     * Reads an object type's field definitions and schema revision as one consistent snapshot. Sensitive definitions appear only with crm.sensitive_field.read at some outlet.
     *
     * Requires one of the permissions `crm.field_definition.read`, `crm.field_schema.read`.
     */
    get: op.fieldSchemasGet,
  },
  leads: {
    /**
     * Batch Update Leads
     *
     * Changes the status, invalid reason or owner of up to 100 leads in a single atomic batch, each by the rules of a single lead update. Use to assign several leads or mark several invalid.
     *
     * Requires the permissions `crm.lead.write`.
     *
     * Organization API keys are not accepted.
     */
    batchUpdate: op.leadsBatchUpdate,
    /**
     * Claim Lead
     *
     * Takes an unowned lead for the caller. Claiming a lead the caller already owns succeeds; a lead owned by someone else is refused.
     *
     * Requires the permissions `crm.lead.write`.
     *
     * Organization API keys are not accepted.
     */
    claim: op.leadsClaim,
    /**
     * Convert Lead
     *
     * Creates a deal for a lead and returns the deal ID. The lead must be qualified and have a person as its contact (needs crm.contact.read). pipeline_id and stage_id come from the sales pipelines list. A lead that already has a deal returns that deal's ID if the caller can read it, else CRM_LEAD_HAS_DEAL.
     *
     * Requires the permissions `crm.deal.read`, `crm.deal.write`, `crm.lead.write`.
     *
     * Organization API keys are not accepted.
     */
    convert: op.leadsConvert,
    /**
     * Get a lead detail.
     *
     * Returns one lead: status, owner, source form, readable deal, and the submitted details while no contact is linked. A linked contact's ID, name and phone are returned only to a caller who may read that contact. Use when the lead ID is known.
     *
     * Requires the permissions `crm.lead.read`.
     *
     * Organization API keys are not accepted.
     */
    get: op.leadsGet,
    /**
     * List lead details.
     *
     * Lists leads at the caller's permitted outlets, newest first, by need with sort=attention or by submission time with sort=submitted_at, with status, owner, contact resolution and phone. A linked contact's ID, name and phone are returned, and searched by q, only for a caller who may read that contact. Use when finding leads to work.
     *
     * Requires the permissions `crm.lead.read`.
     *
     * Organization API keys are not accepted.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.leadsList,
    /**
     * Resolve Lead Contact
     *
     * Resolves or corrects a lead's contact and returns the lead ID. Supply exactly one of link, an existing contact at the lead outlet (needs crm.contact.read), and create, a new person there (needs crm.contact.write).
     *
     * Requires the permissions `crm.lead.write`.
     *
     * Organization API keys are not accepted.
     */
    resolveContact: op.leadsResolveContact,
    /**
     * Update a lead detail.
     *
     * Changes a lead's status, invalid reason or owner. Status moves: new to contacted, qualified or invalid; contacted to qualified or invalid; qualified to invalid; invalid to new. Qualifying needs a linked contact, and a lead with a deal cannot be marked invalid. owner_id takes the user ID of a staff member at the lead outlet; null unassigns.
     *
     * Requires the permissions `crm.lead.write`.
     *
     * Organization API keys are not accepted.
     */
    update: op.leadsUpdate,
  },
  salesPipelines: {
    /**
     * List sales pipelines.
     *
     * Lists the organization's sales pipelines, optionally with their stages in order. Use when finding a pipeline or the stage IDs needed for a deal.
     *
     * Requires one of the permissions `crm.deal.read`, `crm.sales_pipeline.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.salesPipelinesList,
  },
  segmentMemberships: {
    /**
     * Batch Add Segment Memberships
     *
     * Adds contacts to static segments in one atomic batch of up to 100 distinct segment-and-contact pairs.
     *
     * Requires the permissions `crm.segment.write`.
     */
    batchAdd: op.segmentMembershipsBatchAdd,
    /**
     * Batch Remove Segment Memberships
     *
     * Removes contacts from static segments in one atomic batch of up to 100 distinct segment-and-contact pairs.
     *
     * Requires the permissions `crm.segment.write`.
     */
    batchRemove: op.segmentMembershipsBatchRemove,
    /**
     * List segment membership snapshots.
     *
     * Lists the memberships the caller may read, shaped as crm.segment_membership.created. It bootstraps or resynchronizes the event feed.
     *
     * Requires the permissions `crm.contact.read`, `crm.segment.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.segmentMembershipsList,
  },
  segmentSnapshotMembers: {
    /**
     * List segment snapshot members.
     *
     * Lists the live members of a ready snapshot that the caller may read as contacts.
     *
     * Requires the permissions `crm.contact.read`, `crm.segment.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.segmentSnapshotMembersList,
  },
  segmentSnapshots: {
    /**
     * Create a segment snapshot.
     *
     * Freezes the current members of a segment and returns the snapshot ID. A dynamic segment is frozen from its criteria and consent as they match now, and one whose criteria no longer apply answers CRM_SEGMENT_INVALID. The snapshot builds in the background; read its members once its state is ready.
     *
     * Requires the permissions `crm.segment.write`.
     */
    create: op.segmentSnapshotsCreate,
    /**
     * Get a segment snapshot.
     *
     * Retrieves one snapshot, its build state and evaluation time.
     *
     * Requires the permissions `crm.segment.read`.
     */
    get: op.segmentSnapshotsGet,
    /**
     * List segment snapshots.
     *
     * Lists the snapshots of the organization's segments.
     *
     * Requires the permissions `crm.segment.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.segmentSnapshotsList,
  },
  segments: {
    /**
     * Create a segment.
     *
     * Creates a contact segment and returns its ID. A static segment (the default) takes members from segment membership batch add. A dynamic segment (kind dynamic) takes criteria and an optional consent clause, and its members are evaluated in the background: its evaluation_state is pending until the first full evaluation completes.
     *
     * Requires the permissions `crm.segment.write`.
     */
    create: op.segmentsCreate,
    /**
     * Delete a segment.
     *
     * Deletes a segment. Its members leave in the background, each with a crm.segment_membership.deleted event.
     *
     * Requires the permissions `crm.segment.delete`.
     */
    delete: op.segmentsDelete,
    /**
     * Get a segment.
     *
     * Retrieves one segment and the number of its live members the caller may read.
     *
     * Requires the permissions `crm.segment.read`.
     */
    get: op.segmentsGet,
    /**
     * List segments.
     *
     * Lists the organization's segments. A segment whose criteria the caller may not read is listed as restricted, without counts.
     *
     * Requires the permissions `crm.segment.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.segmentsList,
    /**
     * Update a segment.
     *
     * Renames or redescribes a segment of either kind; criteria and consent apply to dynamic segments.
     *
     * Requires the permissions `crm.segment.write`.
     */
    update: op.segmentsUpdate,
  },
  tasks: {
    /**
     * Batch Update Tasks
     *
     * Completes, reopens, cancels, reschedules or reassigns up to 100 follow-up tasks in a single atomic batch, each with an optional note of what happened. Use when the same act applies to several tasks.
     *
     * Requires the permissions `crm.task.write`.
     *
     * Organization API keys are not accepted.
     */
    batchUpdate: op.tasksBatchUpdate,
    /**
     * Cancel Task
     *
     * Cancels an open follow-up task. Use it when the follow-up is no longer needed.
     *
     * Requires the permissions `crm.task.write`.
     *
     * Organization API keys are not accepted.
     */
    cancel: op.tasksCancel,
    /**
     * Complete Task
     *
     * Completes an open task and records the completion actor and time, saving what happened when outcome_note is sent. Use it when the follow-up work is finished.
     *
     * Requires the permissions `crm.task.write`.
     *
     * Organization API keys are not accepted.
     */
    complete: op.tasksComplete,
    /**
     * Create a task.
     *
     * Opens a follow-up task with optional assignment and reminder. Use it to schedule new work for a contact, deal, or outlet.
     *
     * Requires the permissions `crm.task.write`.
     *
     * Organization API keys are not accepted.
     */
    create: op.tasksCreate,
    /**
     * Get a task.
     *
     * Returns one follow-up task and its provenance. Use it when you know the task ID and need its current state or linked records.
     *
     * Requires the permissions `crm.task.read`.
     *
     * Organization API keys are not accepted.
     */
    get: op.tasksGet,
    /**
     * List tasks.
     *
     * Lists follow-up tasks in the selected scope. Use it to find work by assignee, status, deadline, or linked record.
     *
     * Requires the permissions `crm.task.read`.
     *
     * Organization API keys are not accepted.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.tasksList,
    /**
     * Reopen Task
     *
     * Reopens a completed task and clears its completion details. Use it when a completed follow-up needs more work.
     *
     * Requires the permissions `crm.task.write`.
     *
     * Organization API keys are not accepted.
     */
    reopen: op.tasksReopen,
    /**
     * Update a task.
     *
     * Changes the supplied fields of a follow-up task. Use it to revise details, reschedule the deadline, or change the assignee.
     *
     * Requires the permissions `crm.task.write`.
     *
     * Organization API keys are not accepted.
     */
    update: op.tasksUpdate,
  },
} as const;
