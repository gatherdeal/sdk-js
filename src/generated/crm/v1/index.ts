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
     * Requires the permissions `crm.contact.write`.
     */
    add: op.contactTagAssignmentsAdd,
    /**
     * Batch Add Contact Tag Assignments
     *
     * Attaches existing, unarchived tags in one atomic batch of up to 100 distinct contact-and-tag pairs. Use when several assignments must be applied together.
     *
     * Requires the permissions `crm.contact.write`.
     */
    batchAdd: op.contactTagAssignmentsBatchAdd,
    /**
     * Batch Remove Contact Tag Assignments
     *
     * Detaches tags in one atomic batch of up to 100 distinct contact-and-tag pairs. Use when several assignments must be removed together.
     *
     * Requires the permissions `crm.contact.write`.
     */
    batchRemove: op.contactTagAssignmentsBatchRemove,
    /**
     * Remove Contact Tag Assignment
     *
     * Detaches one tag from one contact. Use when a single contact should no longer carry that tag.
     *
     * Requires the permissions `crm.contact.write`.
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
     * Update a contact.
     *
     * Updates the supplied fields of an existing contact. Use when correcting or changing details of a known contact.
     *
     * Requires the permissions `crm.contact.write`.
     */
    update: op.contactsUpdate,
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
     * Updates a deal's stage, priority, type or remark, using its current revision. Use when moving a deal through its pipeline or changing those details.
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
     * Requires one of the permissions `crm.contact.read`, `crm.contact_snapshot.read`, `crm.deal.read`, `crm.deal_snapshot.read`.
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
} as const;
