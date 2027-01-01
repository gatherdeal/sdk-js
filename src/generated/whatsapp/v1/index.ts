// Generated from the GatherDeal public API contracts. Do not edit.

import * as op from "./operations.js";

/** The whatsapp API, version v1. */
export const service = {
  name: "whatsapp",
  version: "v1",
  baseURL: "https://api.gatherdeal.ai/whatsapp",
} as const;

/** Operations by member path. */
export const operations = {
  agents: {
    /**
     * Create an agent.
     *
     * Creates a WhatsApp agent for the specified outlet and starts its pairing process. Use when setting up a new WhatsApp connection for an outlet.
     *
     * Requires the permissions `whatsapp.agent.create`.
     *
     * Organization API keys are not accepted.
     */
    create: op.agentsCreate,
    /**
     * Delete an agent.
     *
     * Deletes a WhatsApp agent by ID and initiates background logout if its account is still linked. Use when retiring an agent and disconnecting its WhatsApp account.
     *
     * Requires the permissions `whatsapp.agent.delete`.
     *
     * Organization API keys are not accepted.
     */
    delete: op.agentsDelete,
    /**
     * Get an agent.
     *
     * Retrieves one WhatsApp agent by ID. Use when checking the details or connection status of a known agent.
     *
     * Requires the permissions `whatsapp.agent.read`.
     *
     * Organization API keys are not accepted.
     */
    get: op.agentsGet,
    /**
     * List agents.
     *
     * Lists WhatsApp agents visible to the caller with their connection status. Search by name, description, partial phone number or exact agent UUID.
     *
     * Requires the permissions `whatsapp.agent.read`.
     *
     * Organization API keys are not accepted.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.agentsList,
    pairing: {
      /**
       * Get an agent pairing.
       *
       * Retrieves an agent's current WhatsApp pairing state, including a QR code or linking code when available. Use when linking a WhatsApp account or checking whether pairing has finished.
       *
       * Requires one of the permissions `whatsapp.agent.create`, `whatsapp.agent_pairing.read`.
       *
       * Organization API keys are not accepted.
       */
      get: op.agentsPairingGet,
    },
    /**
     * Update an agent.
     *
     * Updates the outlet assignment or group inbox override of a WhatsApp agent. Use null to clear an assignment or inherit the group inbox setting.
     *
     * Requires the permissions `whatsapp.agent.update`.
     *
     * Organization API keys are not accepted.
     *
     * Pass the revision from `whatsapp.agents.get` as the `ifMatch` request option. A stale revision fails with `PRECONDITION_FAILED`: read again, reapply the change, and retry.
     */
    update: op.agentsUpdate,
  },
  broadcastSuppressions: {
    /**
     * Batch Create Broadcast Suppressions
     *
     * Adds up to 100 distinct, previously unsuppressed phone numbers to the organization’s broadcast suppression list atomically. Use when excluding numbers from current and future broadcasts. MCP requests are limited to 256 KiB.
     *
     * Requires one of the permissions `whatsapp.broadcast.write`, `whatsapp.broadcast_suppression.write`.
     */
    batchCreate: op.broadcastSuppressionsBatchCreate,
    /**
     * Create a broadcast suppression.
     *
     * Adds a phone number to the organization's broadcast suppression list. Suppresses pending recipients and queued recipients whose sends are still pending.
     *
     * Requires one of the permissions `whatsapp.broadcast.write`, `whatsapp.broadcast_suppression.write`.
     */
    create: op.broadcastSuppressionsCreate,
    /**
     * Delete a broadcast suppression.
     *
     * Removes a number from the broadcast suppression list while leaving previously suppressed recipients suppressed. Use when allowing the number to receive future broadcasts.
     *
     * Requires the permissions `whatsapp.broadcast_suppression.delete`.
     */
    delete: op.broadcastSuppressionsDelete,
    /**
     * List broadcast suppressions.
     *
     * Lists broadcast suppression entries visible to the caller, optionally filtered by phone number. Use when checking which numbers are excluded from broadcast delivery.
     *
     * Requires one of the permissions `whatsapp.broadcast.read`, `whatsapp.broadcast_suppression.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.broadcastSuppressionsList,
  },
  broadcasts: {
    /**
     * Cancel Broadcast
     *
     * Cancels a broadcast, cancels pending recipients, and recalls sends still waiting to be handed to WhatsApp. Use when ending a broadcast early or discarding a draft.
     *
     * Requires the permissions `whatsapp.broadcast.write`.
     */
    cancel: op.broadcastsCancel,
    /**
     * Create a broadcast.
     *
     * Creates a draft WhatsApp broadcast with the supplied message content and delivery settings. Use when preparing a broadcast before adding recipients and starting delivery.
     *
     * Requires the permissions `whatsapp.broadcast.write`, `whatsapp.message.send`.
     */
    create: op.broadcastsCreate,
    /**
     * Get a broadcast.
     *
     * Retrieves a broadcast by ID with its configuration, status, and recipient counts. Use when checking the settings or delivery progress of a known broadcast.
     *
     * Requires the permissions `whatsapp.broadcast.read`.
     */
    get: op.broadcastsGet,
    /**
     * List broadcasts.
     *
     * Lists broadcasts visible to the caller, optionally filtered by status. Use when finding a draft or reviewing broadcasts by delivery state.
     *
     * Requires the permissions `whatsapp.broadcast.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.broadcastsList,
    /**
     * Pause Broadcast
     *
     * Pauses a scheduled or running broadcast and recalls sends still waiting to be handed to WhatsApp. Use when temporarily suspending broadcast delivery while allowing in-flight sends to finish.
     *
     * Requires the permissions `whatsapp.broadcast.write`.
     */
    pause: op.broadcastsPause,
    recipients: {
      /**
       * Add Broadcast Recipients
       *
       * Adds recipients to a draft broadcast and returns counts of additions and skipped duplicates. Use when building the recipient list before the broadcast starts.
       *
       * Requires the permissions `whatsapp.broadcast.write`.
       */
      add: op.broadcastsRecipientsAdd,
      /**
       * List broadcast recipients.
       *
       * Lists recipients of a broadcast with optional filters for status, sender agent, and phone number. Use when checking who is included or how delivery is progressing for specific recipients.
       *
       * Requires the permissions `whatsapp.broadcast.read`.
       *
       * Use `for await` to iterate over all results.
       */
      list: op.broadcastsRecipientsList,
      /**
       * Delete Broadcast Recipient
       *
       * Removes a recipient from a draft broadcast. Use when taking a recipient off the list before the broadcast starts.
       *
       * Requires the permissions `whatsapp.broadcast.write`.
       */
      remove: op.broadcastsRecipientsRemove,
    },
    /**
     * Resume Broadcast
     *
     * Returns a paused broadcast to scheduled or running status and marks unavailable senders as lost. Use when continuing delivery after a broadcast has been paused.
     *
     * Requires the permissions `whatsapp.broadcast.write`, `whatsapp.message.send`.
     */
    resume: op.broadcastsResume,
    /**
     * Start Broadcast
     *
     * Moves a draft broadcast to scheduled or running status and locks its content, senders, and recipient list. Use when starting delivery for a broadcast with its content, senders, and recipients ready.
     *
     * Requires the permissions `whatsapp.broadcast.write`, `whatsapp.message.send`.
     */
    start: op.broadcastsStart,
    /**
     * Update a broadcast.
     *
     * Updates the supplied settings of a draft broadcast and returns the updated broadcast. Use when changing content, sender agents, or delivery settings before sending starts.
     *
     * Requires the permissions `whatsapp.broadcast.write`, `whatsapp.message.send`.
     */
    update: op.broadcastsUpdate,
  },
  chatMessages: {
    /**
     * Fetch Chat Message Media
     *
     * Starts fetching the file of a received or sent chat message, such as a group's image or document, and returns its media status and, once stored, its file ID. Use when a chat message has media without a file ID; repeat with the same Idempotency-Key, or read the message, to follow it.
     *
     * Requires the permissions `whatsapp.chat.read`.
     */
    fetchMedia: op.chatMessagesFetchMedia,
    /**
     * Get a chat message.
     *
     * Retrieves one WhatsApp chat message record by ID. Use when checking the content or details of a known chat message.
     *
     * Requires one of the permissions `whatsapp.chat.read`, `whatsapp.chat_message.read`, `whatsapp.message.read`.
     */
    get: op.chatMessagesGet,
    /**
     * List chat message feeds.
     *
     * Returns an agent's visible chat message records after a given revision, including updates and records marked as merged. Use when keeping a local copy of an agent's chat messages in sync.
     *
     * Requires one of the permissions `whatsapp.chat.read`, `whatsapp.chat_message.read`, `whatsapp.message.read`.
     */
    list: op.chatMessagesList,
  },
  chats: {
    /**
     * Get a chat.
     *
     * Retrieves one WhatsApp chat by ID. Use when checking the details of a known conversation.
     *
     * Requires the permissions `whatsapp.chat.read`.
     */
    get: op.chatsGet,
    /**
     * List chats.
     *
     * Lists WhatsApp chats for a given agent that are visible to the caller. Use when finding a conversation associated with a known agent.
     *
     * Requires the permissions `whatsapp.chat.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.chatsList,
    members: {
      /**
       * List chat members.
       *
       * Lists members visible to the caller in one WhatsApp chat. Use when reviewing the group membership of a known conversation.
       *
       * Requires the permissions `whatsapp.chat.read`.
       *
       * Use `for await` to iterate over all results.
       */
      list: op.chatsMembersList,
    },
    messages: {
      /**
       * List chat messages.
       *
       * Lists messages visible to the caller in one WhatsApp chat. Use when reviewing the message history of a known conversation.
       *
       * Requires one of the permissions `whatsapp.chat.read`, `whatsapp.chat_message.read`, `whatsapp.message.read`.
       *
       * Use `for await` to iterate over all results.
       */
      list: op.chatsMessagesList,
    },
  },
  groupRequests: {
    /**
     * Create a group request.
     *
     * Create a WhatsApp group, add members or rename a group. Use a unique idempotency key for each intended change. Reuse the same key to retrieve its current status without repeating the operation.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `whatsapp.chat.write`.
     */
    create: op.groupRequestsCreate,
    /**
     * Get a group request.
     *
     * Returns the current request and each member's outcome. Poll while pending.
     *
     * Requires one of the permissions `whatsapp.chat.read`, `whatsapp.chat.write`.
     */
    get: op.groupRequestsGet,
    /**
     * Preview Create Group Request
     *
     * Checks the group change and identifies suppressed members without contacting WhatsApp.
     *
     * Requires the permissions `whatsapp.chat.write`.
     */
    previewCreate: op.groupRequestsPreviewCreate,
  },
  messageTemplates: {
    /**
     * Create a message template.
     *
     * Creates a reusable message template with parameter definitions and text variants. Use when saving wording and placeholders for future WhatsApp messages.
     *
     * Requires the permissions `whatsapp.message_template.write`.
     */
    create: op.messageTemplatesCreate,
    /**
     * Delete a message template.
     *
     * Deletes a saved message template by ID. Use when removing a template that is no longer needed.
     *
     * Requires the permissions `whatsapp.message_template.delete`.
     */
    delete: op.messageTemplatesDelete,
    /**
     * Get a message template.
     *
     * Retrieves a message template by ID with its parameter definitions and text variants. Use when checking the inputs or wording of a known template.
     *
     * Requires one of the permissions `whatsapp.message.send`, `whatsapp.message_template.read`.
     */
    get: op.messageTemplatesGet,
    /**
     * List message templates.
     *
     * Lists message templates visible to the caller, optionally filtered by name prefix. Use when finding a reusable template by name.
     *
     * Requires one of the permissions `whatsapp.message.send`, `whatsapp.message_template.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.messageTemplatesList,
    /**
     * Preview Message Template
     *
     * Renders every variant of a saved message template with the supplied parameter values and flags text that exceeds the message length limit. Use when checking the rendered wording and length before sending.
     *
     * Requires one of the permissions `whatsapp.message.send`, `whatsapp.message_template.read`.
     */
    preview: op.messageTemplatesPreview,
    /**
     * Replace Message Template
     *
     * Replaces a message template's settings, parameter definitions, and complete set of text variants. Use when revising a saved template, including removing variants omitted from the replacement.
     *
     * Requires the permissions `whatsapp.message_template.write`.
     */
    replace: op.messageTemplatesReplace,
  },
  messages: {
    /**
     * Create a message.
     *
     * Submits a WhatsApp text, template, image, video, voice note or document message, reply, reaction, edit, or revocation for delivery to one recipient or chat and returns the outbound message record with its ID. Use when sending or replying to a message, reacting to a message, or editing or revoking a message sent by the agent.
     *
     * Requires the permissions `whatsapp.message.send`.
     */
    create: op.messagesCreate,
    /**
     * Get a message.
     *
     * Retrieves one outbound WhatsApp message record by ID. Use when checking the status or details of a known message.
     *
     * Requires the permissions `whatsapp.message.read`.
     */
    get: op.messagesGet,
    /**
     * List messages.
     *
     * Lists outbound WhatsApp message records visible to the caller, including pending and failed sends. Use when reviewing outbound messages by agent, recipient, status or creation time.
     *
     * Requires the permissions `whatsapp.message.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.messagesList,
    /**
     * Preview Sender
     *
     * Returns the eligible sender and selected outlet for a send confirmation.
     *
     * Requires the permissions `whatsapp.message.send`.
     *
     * Organization API keys are not accepted.
     */
    previewSender: op.messagesPreviewSender,
    /**
     * Send Agent Text
     *
     * Queues one WhatsApp text message from the selected agent. Confirm the sender, recipient and exact message before sending.
     *
     * Requires the permissions `whatsapp.message.send`.
     *
     * Organization API keys are not accepted.
     */
    sendText: op.messagesSendText,
  },
} as const;
