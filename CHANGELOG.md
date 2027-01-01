# Changelog

## 0.13.0

### Added

- `client.storage.files.upload` creates a file and returns where to `PUT` its
  bytes, and `.read` returns the state of files and their download URLs. Types
  are in `@gatherdeal/sdk/storage`.
- `client.whatsapp.chatMessages.create` sends `audio`, `document`, `image` and
  `video` messages from a storage `file_id`, and takes `chat_id` to send to a
  chat. `chatMessages.fetchMedia` fetches the file of a chat message.
- `client.whatsapp.chats.members.list`, and
  `client.whatsapp.groupRequests.previewCreate`, `.create` and `.get`.
- `client.crm.leads.batchUpdate` and `client.crm.tasks.batchUpdate`, and a
  `crm.task.changed` event in the CRM event feed.
- `client.crm.tasks.complete` can record an outcome note and contact.
- `client.identity.organizations.openingDays.get`.
- More filters on CRM lists of contacts, contact duplicates, contact merges,
  deals, leads, segments and tasks.
- `client.crm.contacts.update` takes an optional `ifMatch`. Without it the
  write applies whatever the current revision is.

### Changed

- **Breaking:** `FeatureKey` no longer lists `ecommerce.access`.
- **Breaking:** `MessageOperationRefusal` no longer lists `group_chat`.
- **Breaking:** `resource_id` is optional in the
  `AdditionalStaffNotAllowedDetails` and `AssignedPerformerDetails` types.
- **Breaking:** `client.crm.deals.update` sends an idempotency key, so it is
  retried with the same key and `ifMatch`, and a failure whose outcome is
  unknown is no longer an `OutcomeUnknownError`: you get the connection or API
  error. To repeat it, pass the same `idempotencyKey`.
- These CRM writes send an idempotency key, accept `idempotencyKey` and are
  retried again: `contactTagGroups.update`, `contacts.update`,
  `fieldDefinitions.update` and `.unarchive`, `leads.claim` and `.update`, and
  `segments.update`. `fieldDefinitions.archive` sends one too.
- Booking statuses and attendance states can be `left_early`, and CRM writes
  can fail with `FEATURE_NOT_ENTITLED`.

## 0.12.0

### Added

- `client.identity.outlets.openingDays.get`: the hours that apply to an outlet
  on each date of a range.
- `client.crm.fieldDefinitions.create` takes `option_labels` to name the options
  of a choice field, and `.update` takes `option_labels` and `add_options`.

### Changed

- **Breaking:** `client.crm.contacts.list` and `.get` no longer take
  `with_attributes`, and `Contact` has no `attributes`. Custom field values are
  in `fields`.
- **Breaking:** the `ContactAttributeBrief`, `ContactAttributeDefinition`,
  `ContactAttributeKind`, `ContactAttributeNamespace` and
  `ContactMergeAttributeConflictDetails` types and the
  `CRM_CONTACT_MERGE_ATTRIBUTE_CONFLICT` error are removed.
- `FieldDefinition.option_labels` is typed as `ChoiceOptionLabelOutput[]`.

## 0.11.0

### Added

- `@gatherdeal/sdk/form`: show a published form in your own page with your own
  components, without an API key. Its `trafficSource` option records the page
  and link that brought a visitor. `campaignNotice` says what is recorded beside
  the answers: campaign parameters, the traffic source or both.
- `client.crm.dealContacts.list`.
- CRM deals carry their outcome, owner, outlet, amount and close dates, and a
  booking that is part of a visit carries `visit`.
- CRM writes can fail with `QUOTA_EXCEEDED`, and contact writes with
  `CRM_CONTACT_REFERRER_NOT_ALLOWED`.

### Changed

- These CRM writes are no longer retried after a connection failure or server
  error, because repeating them is not safe: `contactTagAssignments.add` and
  `.remove`, `contactTagGroups.update`, `contacts.update`, `deals.update`,
  `fieldDefinitions.update` and `.unarchive`, `leads.claim` and `.update`, and
  `segments.update`.
- `client.crm.deals.create` sends `outlet_id` in the body as the deal's home
  outlet, no longer as the outlet the request acts in; it is required if you can
  write deals at several outlets and have none selected.
- `client.whatsapp.broadcasts.resume` sends an idempotency key and accepts
  `idempotencyKey`.
- A resource's `concurrent_limit` counts people in shareable appointments and
  sessions, not appointments.
- CRM field definitions: the API refuses `is_required: true` for now, takes
  `is_filterable` on text fields only, and limits labels to 100 characters.
- `ContactMergeService` no longer lists `ecommerce`.

## 0.10.0

### Added

- `client.appointment` and `@gatherdeal/sdk/appointment`: services, staff, rooms,
  opening hours, free times and bookings. Creating, moving and cancelling a
  booking take a preview first and can message the customer. Keys limited to
  some outlets work only in those outlets. API keys cannot record past
  appointments.
- `client.crm.leads` (list, get, update, claim, convert, resolveContact). These
  need a user's access token; organization API keys are not accepted.
- `client.crm.contactLinkConflicts`, `client.crm.contactDuplicates.get` and
  `client.crm.contacts.unlinkAccount`.
- `RATE_LIMITED` errors can carry the budget, class, cost and limit.

### Changed

- **Breaking:** `client.crm.leadCaptures.list` and the `LeadCapture`,
  `LeadCaptureListParams`, `LeadCaptureReviewReason`, `LeadCaptureState` and
  `LeadCaptureStateParam` types are removed. Use `client.crm.leads.list`; its
  permission is `crm.lead.read`.
- **Breaking:** the `CreateContactMergeParam` type is now
  `CreateContactMergeRequest`.
- `client.crm.contactMerges.create` can report findings in
  `CONFIRMATION_REQUIRED` and `FINDINGS_BLOCKED`.
- These WhatsApp writes are no longer retried after a connection failure or
  server error, because repeating them is not safe: `agents.update`,
  `broadcastSuppressions.delete`, `broadcasts.pause`,
  `broadcasts.recipients.remove`, `broadcasts.update` and
  `messageTemplates.replace`.
- Retries are safer: only calls that are safe to repeat are retried, a problem
  marked `retryable: false` is not retried, and a retry never starts before the
  server's hint.
- **Breaking:** if the server asks you to wait more than 10 seconds before
  retrying, the error is now thrown at once. Before, the SDK waited up to 60
  seconds.
- **Breaking:** no retry starts more than 15 seconds after the first attempt,
  whatever `maxRetries` says. With the default 60-second timeout, a call that
  timed out is no longer retried.
