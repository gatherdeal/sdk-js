// Generated from the GatherDeal public API contracts. Do not edit.

export interface AddBroadcastRecipientsParam {
  /**
   * Up to 1000 recipients; a number the broadcast already has is a
   * duplicate (the first wins).
   */
  recipients: BroadcastRecipientParam[];
}

/**
 * A WhatsApp connection used to send messages.
 */
export interface Agent {
  /**
   * When the agent was created.
   */
  create_at: string;
  /**
   * The run currently serving the agent, when one exists.
   */
  current_run?: AgentCurrentRun;
  /**
   * Free-text description; empty when none was set.
   */
  description: string;
  /**
   * Distribution the agent belongs to.
   */
  distribution_id?: string;
  /**
   * The agent's egress assignment; visible only to platform operators.
   */
  egress?: AgentEgress;
  /**
   * Safe explanation of the agent's last failure; absent when there is none.
   */
  error_message?: string;
  /**
   * Stable reason for the agent's last failure; absent when there is none.
   */
  error_reason?: AgentFailureReason;
  /**
   * Agent ID.
   */
  id: string;
  /**
   * Whether to keep group messages. Null inherits the outlet or organization setting.
   */
  is_group_inbox_enabled: boolean | null;
  /**
   * Whether the agent is reserved for platform use; visible only to platform operators.
   */
  is_system?: boolean;
  /**
   * When the agent last reported a heartbeat; absent until its first one.
   */
  last_heartbeat_at?: string;
  /**
   * Display name; empty when none was set.
   */
  name: string;
  /**
   * Organization that owns the agent.
   */
  organization_id?: string;
  /**
   * Outlet the agent is assigned to; null when it is not assigned to an outlet.
   */
  outlet_id: string | null;
  /**
   * The WhatsApp phone number the agent is linked to; absent until paired.
   */
  phone?: string;
  /**
   * Whether the primary phone was seen recently. Omitted for unpaired or
   * logged-out agents; unknown means no sighting yet.
   */
  phone_activity?: AgentPhoneActivity;
  /**
   * Time of the last attempt to check the primary phone. Visible only to
   * platform operators.
   */
  phone_last_pinged_at?: string;
  /**
   * When the primary phone was last seen. Omitted until first seen.
   */
  phone_last_seen_at?: string;
  /**
   * The agent's revision, an opaque quoted entity tag. Send it in If-Match
   * to update the agent; it changes when the outlet or group inbox override changes.
   */
  revision: string;
  /**
   * The connection runtime, such as eks; absent when the agent has none.
   */
  runtime?: string;
  /**
   * The agent's runtime generation; visible only to platform operators.
   */
  runtime_generation?: number;
  /**
   * Spacing between outbound sends in milliseconds; defaults to 5000-10000 when absent.
   */
  send_pacing?: SendPacingOutput;
  /**
   * Connection status.
   */
  status: AgentStatus;
  /**
   * Time when the connection status last changed.
   */
  status_changed_at?: string;
  /**
   * Cause of the agent's last stop; cleared once the agent is online again.
   */
  stop_reason?: AgentStopReason;
  /**
   * When the agent was last changed.
   */
  update_at: string;
  /**
   * Last reported WhatsApp web client version; visible only to platform operators.
   */
  wa_version?: string;
}

export interface AgentCurrentRun {
  /**
   * Whether the run holds runtime capacity or waits for it.
   */
  capacity_state: RunCapacityState;
  /**
   * Runtime generation the run belongs to.
   */
  generation: number;
  /**
   * Run ID.
   */
  id: string;
  /**
   * Runtime node hosting the run; visible only to platform operators.
   */
  node_ref?: string;
  /**
   * When the run first came online; absent until then.
   */
  online_at?: string;
  /**
   * When the run started; absent until it starts.
   */
  started_at?: string;
}

export interface AgentDeletion {
  /**
   * The agent being deleted.
   */
  agent_id: string;
  /**
   * When the deletion was requested.
   */
  requested_at: string;
  /**
   * Deletion progress: deleted when the agent was removed at once, deleting
   * while its WhatsApp session is logged out before removal.
   */
  status: AgentDeletionStatus;
}

export type AgentDeletionStatus = "deleted" | "deleting" | (string & {});

export interface AgentEgress {
  /**
   * Active IPv6 egress address (/128); absent when the group has none active.
   */
  active_ipv6?: string;
  /**
   * Egress group the agent sends through.
   */
  egress_group_id: string;
  /**
   * Egress shard of the active address, when one is active.
   */
  shard_id?: string;
}

export type AgentFailureReason = "LOCAL_LAUNCH_FAILED" | "LOCAL_RESTART_FAILED" | "LOGGED_OUT" | "PAIRING_TIMEOUT" | "UNKNOWN_FAILURE" | (string & {});

/**
 * Identifies the agent that cannot be found.
 */
export interface AgentNotFoundDetails {
  /**
   * The agent that was not found.
   */
  agent_id: string;
}

export interface AgentPairing {
  /**
   * When the pairing attempt expires.
   */
  expires_at: string;
  /**
   * The current linking code to enter on the phone; present only while
   * pending, when a phone number was given at create.
   */
  pairing_code?: string;
  /**
   * The current QR code payload to render and scan; present only while
   * pending and the code has not yet rotated out.
   */
  qr?: string;
  /**
   * Pairing progress: pending until the phone links, then connected; expired
   * or failed when pairing ended without a link.
   */
  status: AgentPairingStatus;
}

export type AgentPairingStatus = "connected" | "expired" | "failed" | "pending" | (string & {});

/**
 * The pending message count and the maximum allowed for the agent.
 */
export interface AgentPendingMessagesLimitReachedDetails {
  /**
   * Maximum pending messages allowed for the agent.
   */
  limit: number;
  /**
   * Messages currently pending for the agent.
   */
  pending: number;
}

export type AgentPhoneActivity = "active" | "inactive" | "unknown" | (string & {});

/**
 * The current connection status of a WhatsApp agent.
 */
export type AgentStatus = "error" | "exiting" | "initializing" | "logged_out" | "offline" | "online" | "pairing" | "queued" | "restarting" | "starting" | "terminating" | (string & {});

/**
 * The reason the agent last stopped. The capacity_timeout value means
 * the wait for connection capacity expired.
 */
export type AgentStopReason = "EXIT_COMMAND_RECEIVED" | "LOGGED_OUT" | "NATS_CONNECTION_CLOSED" | "PAIRING_ACCOUNT_MISMATCH" | "PAIRING_FAILED" | "PAIRING_TIMEOUT" | "SHUTDOWN" | "UNKNOWN_ERROR" | "WHATSAPP_CONNECTION_TIMEOUT" | "WHATSAPP_RECONNECTION_TIMEOUT" | "WHATSAPP_TEMPORARY_BAN" | "WHATSAPP_TERMINAL_FAILURE" | "capacity_timeout" | "quota_revoked" | (string & {});

export interface BatchCreateBroadcastSuppressionItem {
  /**
   * Note recorded when the number is first added.
   */
  note?: string;
  /**
   * Phone number to exclude from broadcast delivery.
   */
  to: string;
}

export interface BatchCreateBroadcastSuppressionResult {
  /**
   * ID of the suppression created for the corresponding input item.
   */
  id: string;
}

/**
 * Details of the BATCH_REJECTED error.
 */
export interface BatchRejectedDetails {
  /**
   * True when errors lists every item found failing, false when the list is
   * partial. No item was written; whether an unlisted item is valid is then
   * unknown.
   */
  complete: boolean;
}

export interface Broadcast {
  /**
   * What happens to an affinity recipient whose sender is gone.
   */
  affinity_fallback: BroadcastAffinityFallback;
  /**
   * When the broadcast completed or was canceled.
   */
  completed_at?: string;
  /**
   * The content every recipient receives.
   */
  content: BroadcastContentOutput;
  /**
   * When the broadcast was created.
   */
  create_at: string;
  /**
   * How recipients are spread across the senders.
   */
  distribution: BroadcastDistribution;
  /**
   * Broadcast ID.
   */
  id: string;
  /**
   * Cooldown range between a sender's broadcast messages.
   */
  interval: BroadcastIntervalOutput;
  /**
   * Broadcast name.
   */
  name: string;
  /**
   * Recipients not sent by then expire; set at start (default 30 days).
   */
  not_after?: string;
  /**
   * Sending does not start before this time.
   */
  not_before?: string;
  /**
   * Organization that owns the broadcast.
   */
  organization_id: string;
  /**
   * Why a paused broadcast is paused.
   */
  pause_reason?: BroadcastPauseReason;
  /**
   * Orders the broadcast's messages within the broadcast class.
   */
  priority_offset: number;
  /**
   * Recipient counts by status.
   */
  progress: BroadcastProgress;
  /**
   * The purpose recorded when the broadcast was created.
   */
  purpose: SendPurpose;
  /**
   * Messages are sent only while this window is open.
   */
  send_window?: SendWindowOutput;
  /**
   * The most broadcast messages each sender sends in a rolling 24 hours,
   * counted across every broadcast using it.
   */
  sender_daily_limit: number;
  /**
   * The broadcast's sender agents and their progress.
   */
  senders: BroadcastSender[];
  /**
   * When the broadcast was first started.
   */
  started_at?: string;
  /**
   * Lifecycle status.
   */
  status: BroadcastStatus;
  /**
   * When the broadcast was last changed.
   */
  update_at: string;
}

/**
 * What to do when a recipient's preferred sender is gone: choose another
 * sender by round robin (`round_robin`) or fail the send with `no_sender` (`none`).
 */
export type BroadcastAffinityFallback = "none" | "round_robin" | (string & {});

/**
 * What to do when a recipient's preferred sender is gone: choose another
 * sender by round robin (`round_robin`) or fail the send with `no_sender` (`none`).
 */
export type BroadcastAffinityFallbackParam = "none" | "round_robin";

/**
 * The message to broadcast: the same text for everyone or a template
 * filled in with each recipient's parameter values.
 */
export interface BroadcastContent {
  /**
   * The template rendered for each recipient, for template content.
   */
  template?: BroadcastTemplateReference | null;
  /**
   * The text body, for text content.
   */
  text?: MessageText | null;
  /**
   * Content kind; selects which of text or template is set.
   */
  type: BroadcastContentTypeParam;
}

/**
 * The message to broadcast: the same text for everyone or a template
 * filled in with each recipient's parameter values.
 */
export interface BroadcastContentOutput {
  /**
   * The template rendered for each recipient, for template content.
   */
  template?: BroadcastTemplateReferenceOutput;
  /**
   * The text body, for text content.
   */
  text?: MessageTextOutput;
  /**
   * Content kind; selects which of text or template is set.
   */
  type: BroadcastContentType;
}

export type BroadcastContentType = "template" | "text" | (string & {});

export type BroadcastContentTypeParam = "template" | "text";

/**
 * How the broadcast chooses a sender for each recipient.
 */
export type BroadcastDistribution = "affinity" | "round_robin" | (string & {});

/**
 * How the broadcast chooses a sender for each recipient.
 */
export type BroadcastDistributionParam = "affinity" | "round_robin";

/**
 * Range of delays between broadcast sends. After each broadcast message
 * succeeds or fails, the sender waits for a duration drawn from this range
 * before sending another broadcast message. 10 000 <= min_ms <= max_ms <= 600 000.
 */
export interface BroadcastInterval {
  /**
   * Longest cooldown, in milliseconds; at least min_ms.
   */
  max_ms: number;
  /**
   * Shortest cooldown, in milliseconds.
   */
  min_ms: number;
}

/**
 * Range of delays between broadcast sends. After each broadcast message
 * succeeds or fails, the sender waits for a duration drawn from this range
 * before sending another broadcast message. 10 000 <= min_ms <= max_ms <= 600 000.
 */
export interface BroadcastIntervalOutput {
  /**
   * Longest cooldown, in milliseconds; at least min_ms.
   */
  max_ms: number;
  /**
   * Shortest cooldown, in milliseconds.
   */
  min_ms: number;
}

/**
 * The limit that was reached and the count it applies to.
 */
export interface BroadcastLimitReachedDetails {
  /**
   * The current count the limit applies to; for recipients, it includes the requested ones.
   */
  count: number;
  /**
   * The limit that was reached.
   */
  limit: number;
}

/**
 * Identifies the broadcast that cannot be found.
 */
export interface BroadcastNotFoundDetails {
  /**
   * The broadcast that was not found.
   */
  broadcast_id: string;
}

/**
 * Reason for the pause. Present if and only if the broadcast is paused.
 */
export type BroadcastPauseReason = "authority_lost" | "failure_rate" | "no_senders" | "requested" | "sender_lost" | "sender_outlet_changed" | (string & {});

/**
 * Number of broadcast recipients in total and by status.
 */
export interface BroadcastProgress {
  /**
   * Recipients canceled with the broadcast.
   */
  canceled: number;
  /**
   * Recipients whose message was sent to WhatsApp.
   */
  delivered: number;
  /**
   * Recipients not sent before the broadcast's not_after.
   */
  expired: number;
  /**
   * Recipients whose send failed.
   */
  failed: number;
  /**
   * Recipients not yet handed to a sender.
   */
  pending: number;
  /**
   * Recipients whose message is queued on a sender.
   */
  queued: number;
  /**
   * Recipients skipped because their number is suppressed.
   */
  suppressed: number;
  /**
   * All recipients of the broadcast.
   */
  total: number;
}

export interface BroadcastRecipient {
  /**
   * The WhatsApp connection assigned to send to this recipient.
   */
  agent_id?: string;
  /**
   * When the recipient was added.
   */
  create_at: string;
  /**
   * Why a failed recipient failed.
   */
  error?: BroadcastRecipientError;
  /**
   * Recipient ID.
   */
  id: string;
  /**
   * The message sent or scheduled for this recipient.
   */
  message_id?: string;
  /**
   * The template values for this recipient, by parameter name; absent for
   * text content.
   */
  params?: Record<string, TemplateDateValueOutput | TemplateDatetimeValueOutput | TemplateMoneyValueOutput | TemplateTextValueOutput>;
  /**
   * The recipient's place in upload order.
   */
  position: number;
  /**
   * The sender the recipient last talked to (affinity), if any.
   */
  preferred_agent_id?: string;
  /**
   * When the recipient reached a final status.
   */
  settled_at?: string;
  /**
   * Delivery status.
   */
  status: BroadcastRecipientStatus;
  /**
   * The recipient's phone number.
   */
  to: string | null;
  /**
   * When the recipient last changed.
   */
  update_at: string;
}

/**
 * The reason sending failed for this recipient.
 */
export type BroadcastRecipientError = "invalid_number" | "no_sender" | "render_failed" | "send_failed" | "send_timeout" | "sender_lost" | (string & {});

/**
 * One recipient in an upload batch. Provide the phone number and, for
 * template messages only, the parameter values for this recipient.
 */
export interface BroadcastRecipientParam {
  /**
   * The template's values for this recipient, by parameter name; required
   * for template content, not allowed for text content.
   */
  params?: Record<string, TemplateDateValue | TemplateDatetimeValue | TemplateMoneyValue | TemplateTextValue> | null;
  /**
   * The recipient's phone number.
   */
  to: string;
}

export type BroadcastRecipientStatus = "canceled" | "delivered" | "expired" | "failed" | "pending" | "queued" | "suppressed" | (string & {});

export type BroadcastRecipientStatusParam = "canceled" | "delivered" | "expired" | "failed" | "pending" | "queued" | "suppressed";

/**
 * A sending agent and the counts of recipients assigned to it by status.
 */
export interface BroadcastSender {
  /**
   * The sender agent.
   */
  agent_id: string;
  /**
   * Recipients this sender delivered.
   */
  delivered: number;
  /**
   * Recipients whose send failed on this sender.
   */
  failed: number;
  /**
   * The sender's place in the broadcast's sender order.
   */
  position: number;
  /**
   * Recipients queued on this sender.
   */
  queued: number;
  /**
   * lost: the sender was logged out, deleted or left the organization;
   * it is never fed again.
   */
  state: BroadcastSenderState;
}

/**
 * Whether the sender is active or permanently unavailable to this broadcast.
 */
export type BroadcastSenderState = "active" | "lost" | (string & {});

/**
 * Identifies the sender agent the broadcast cannot use.
 */
export interface BroadcastSenderUnavailableDetails {
  /**
   * The sender agent the broadcast cannot use.
   */
  agent_id: string;
}

/**
 * The broadcast's current status, which does not allow the action.
 */
export interface BroadcastStateConflictDetails {
  /**
   * The broadcast's current status.
   */
  status: string;
}

/**
 * The broadcast status. Only `draft` broadcasts can be edited. The
 * `completed` and `canceled` states are final.
 */
export type BroadcastStatus = "canceled" | "completed" | "draft" | "paused" | "running" | "scheduled" | (string & {});

/**
 * The broadcast status. Only `draft` broadcasts can be edited. The
 * `completed` and `canceled` states are final.
 */
export type BroadcastStatusParam = "canceled" | "completed" | "draft" | "paused" | "running" | "scheduled";

export interface BroadcastSuppression {
  /**
   * When the number was suppressed.
   */
  create_at: string;
  /**
   * Suppression ID.
   */
  id: string;
  /**
   * Free-text note given when the number was added; empty when none.
   */
  note: string;
  /**
   * The suppressed phone number; broadcasts skip it.
   */
  to: string | null;
}

/**
 * The message template to use for this broadcast.
 */
export interface BroadcastTemplateReference {
  /**
   * The message template to render.
   */
  id: string;
}

/**
 * The message template to use for this broadcast.
 */
export interface BroadcastTemplateReferenceOutput {
  /**
   * The message template to render.
   */
  id: string;
}

/**
 * A WhatsApp conversation on the agent's account.
 */
export interface Chat {
  /**
   * The agent whose chat this is.
   */
  agent_id: string;
  /**
   * When the chat was first seen.
   */
  create_at: string;
  /**
   * The disappearing-message timer, in seconds; 0 when off.
   */
  ephemeral_seconds: number;
  /**
   * Group details and inbox settings. Absent for direct chats.
   */
  group?: ChatGroup;
  /**
   * The group JID, "<id>@g.us"; absent for a direct chat.
   */
  group_jid?: string;
  /**
   * Chat ID.
   */
  id: string;
  /**
   * When the chat's latest message was sent; absent before any message.
   */
  last_message_at?: string;
  /**
   * Set when this chat was found to be the same conversation as another;
   * read that chat instead.
   */
  merged_into_id?: string;
  /**
   * The group subject; absent for a direct chat or an unnamed group.
   */
  name?: string;
  /**
   * Direct or group chat.
   */
  type: ChatType;
  /**
   * When the chat last changed.
   */
  update_at: string;
  /**
   * The direct counterpart; absent for a group.
   */
  user?: ChatParty;
}

export interface ChatGroup {
  /**
   * The WhatsApp JID of the parent community. Absent when the group has no known parent community.
   */
  community_jid?: string;
  /**
   * When the group was created on WhatsApp. Absent when WhatsApp supplies no creation time.
   */
  create_at?: string;
  /**
   * The group's WhatsApp description. Absent when empty or unknown.
   */
  description?: string;
  /**
   * The effective group inbox setting and its source, even before the first group sync.
   */
  inbox: GroupInbox;
  /**
   * Whether only admins can send messages. Absent when unknown.
   */
  is_announce_only?: boolean;
  /**
   * Whether only admins can edit group information. Absent when unknown.
   */
  is_locked?: boolean;
  /**
   * The agent account's membership status. Absent before the first group sync.
   */
  membership?: GroupMembership;
  /**
   * The agent account's role in the group. Absent when the account has left or its role is unknown.
   */
  role?: GroupRole;
  /**
   * When the service last synced the group. Absent before the first sync.
   */
  synced_at?: string;
}

export interface ChatMember {
  /**
   * The ID of this membership in the group.
   */
  id: string;
  /**
   * Whether the member is the agent's own WhatsApp account.
   */
  is_self: boolean;
  /**
   * The member's WhatsApp privacy ID (LID). Absent when WhatsApp supplies only a phone JID.
   */
  lid?: string;
  /**
   * The member's WhatsApp phone JID. Absent when WhatsApp supplies only a LID.
   */
  phone?: string;
  /**
   * The name the member sets on WhatsApp. Absent when unknown.
   */
  push_name?: string;
  /**
   * The member's role in the group.
   */
  role: GroupRole;
  /**
   * The WhatsApp user ID that appears as sender.id on messages. Absent when no user matches the member's LID.
   */
  user_id?: string;
}

/**
 * A message in a WhatsApp conversation. A duplicate is returned as a
 * tombstone with only `id`, `rev` and `merged_into_id` set.
 */
export interface ChatMessage {
  /**
   * The agent whose ledger holds the message; absent on a tombstone.
   */
  agent_id?: string;
  /**
   * The chat the message belongs to; absent on a tombstone.
   */
  chat_id?: string;
  /**
   * Absent once the message was deleted for everyone or disappeared.
   */
  content?: Content;
  /**
   * When the message was last edited.
   */
  edited_at?: string;
  /**
   * When a disappearing message's content goes away.
   */
  expires_at?: string;
  /**
   * Chat message ID.
   */
  id: string;
  /**
   * True for a view-once message; absent otherwise.
   */
  is_view_once?: boolean;
  /**
   * The message's media, also the image of a text's link preview; absent
   * without one or once the content is gone.
   */
  media?: ChatMessageMedia;
  /**
   * Set on a tombstone: the message this copy was merged into.
   */
  merged_into_id?: string;
  /**
   * remote: received; api: sent through this API (the message shares its id
   * with the send); device: sent from another device of the account;
   * unknown: sent by the account, but not provably through this API or from
   * another device. Absent on a tombstone.
   */
  origin?: ChatMessageOrigin;
  /**
   * The chat message this one replies to.
   */
  quoted_id?: string;
  /**
   * Current reactions, one per reacting user; absent when there are none.
   */
  reactions?: ChatReaction[];
  /**
   * The receipt state of the account's own messages.
   */
  receipt?: MessageReceipt;
  /**
   * Message revision. Pass it as `after_rev` when polling
   * `GET /v1/chat-messages` for later changes.
   */
  rev: number;
  /**
   * When the message was deleted for everyone.
   */
  revoked_at?: string;
  /**
   * The author; absent on a system record without a known actor.
   */
  sender?: ChatParty;
  /**
   * When the message was sent, as WhatsApp reports it.
   */
  sent_at?: string;
  /**
   * How the message entered the ledger; absent on a tombstone.
   */
  source?: ChatMessageSource;
  /**
   * The chat message a poll vote refers to.
   */
  target_id?: string;
  /**
   * The WhatsApp message ID; absent on a tombstone.
   */
  wid?: string;
}

/**
 * Status of a message's media file. Status changes do not change the
 * message revision. To check the latest status, read the message again
 * or repeat the fetch with the same `Idempotency-Key`.
 */
export interface ChatMessageMedia {
  /**
   * The media's last stored file, kept while a newer fetch runs or after it
   * failed. Read it with files.read, which needs storage.file.read; storage
   * decides who may read it, and it may since have been removed.
   */
  file_id?: string;
  /**
   * The media of the message.
   */
  media_id: string;
  /**
   * available: not fetched; requested: the fetch is running; stored: the
   * file is ready to read; failed: fetch it again; unavailable or purging:
   * it can no longer be fetched.
   */
  status: MessageMediaStatus;
}

export type ChatMessageOrigin = "api" | "device" | "remote" | "unknown" | (string & {});

export type ChatMessageSource = "backfill" | "history" | "live" | "on_demand" | (string & {});

export interface ChatNotFoundDetails {
  /**
   * The chat that was not found.
   */
  chat_id: string;
}

export interface ChatOperationNotAllowedDetails {
  /**
   * The chat the operation names.
   */
  chat_id: string;
  /**
   * Why the operation is refused.
   */
  reason: ChatOperationRefusal;
}

/**
 * Why an operation on a chat is refused.
 */
export type ChatOperationRefusal = "announce_only" | "no_messages" | "not_member" | "phone_inactive" | "unaddressable" | (string & {});

/**
 * A WhatsApp user as seen by the agent's account.
 */
export interface ChatParty {
  /**
   * The user's WhatsApp Business name; absent when not a business or unknown.
   */
  business_name?: string;
  /**
   * WhatsApp user ID in this service.
   */
  id: string;
  /**
   * Whether this is the agent's own account.
   */
  is_self: boolean;
  /**
   * The user's LID (privacy identity), "<digits>@lid"; absent when unknown.
   */
  lid?: string;
  /**
   * The user's phone JID, "<digits>@s.whatsapp.net"; absent when unknown.
   */
  phone?: string;
  /**
   * The name the user set on WhatsApp; absent when unknown.
   */
  push_name?: string;
}

/**
 * A user's current reaction to a chat message.
 */
export interface ChatReaction {
  /**
   * The reaction emoji.
   */
  emoji: string;
  /**
   * When the user reacted.
   */
  reacted_at: string;
  /**
   * The reacting WhatsApp user.
   */
  user_id: string;
}

/**
 * ChatRef identifies a chat from the receiving account's perspective. Set
 * exactly one of `group_jid` (a group address ending in `@g.us`) and `user`
 * (the direct counterpart, which can be the account itself in a notes chat).
 * Announcement and community subgroups are supported. Community parents,
 * broadcast lists, status, newsletters, and interop chats are excluded.
 *
 * When present, `send_jid` is the sending address. It must equal `group_jid`
 * or match one of the JIDs in `user`, depending on the chat type.
 */
export interface ChatRef {
  /**
   * The group JID ending in `@g.us`; absent for a direct chat.
   */
  group_jid?: string;
  /**
   * The address messages to the chat are sent to; absent when unknown.
   */
  send_jid?: string;
  /**
   * The direct counterpart; absent for a group chat.
   */
  user?: Party;
}

export type ChatType = "direct" | "group" | (string & {});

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
 * ContactCard is one shared contact.
 */
export interface ContactCard {
  /**
   * The name shown for the contact; absent when the sender supplied none.
   */
  display_name?: string;
  /**
   * The contact as a vCard.
   */
  vcard: string;
}

/**
 * Content is the content of a WhatsApp message. Set `type` and include
 * exactly the content member with that name. For example, `type` set to
 * `text` requires a `text` member. Any type may include `context`.
 */
export type Content = {
  /**
   * The audio file or voice note; present when `type` is `audio`.
   */
  audio?: ContentAudio;
  /**
   * The missed call; present when `type` is `call`.
   */
  call?: ContentCall;
  /**
   * The shared contact cards; present when `type` is `contacts`.
   */
  contacts?: ContentContacts;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  /**
   * The document; present when `type` is `document`.
   */
  document?: ContentDocument;
  /**
   * The image; present when `type` is `image`.
   */
  image?: ContentImage;
  /**
   * The interactive message; present when `type` is `interactive`.
   */
  interactive?: ContentInteractive;
  /**
   * The reply to an interactive message; present when `type` is
   * `interactive_reply`.
   */
  interactive_reply?: ContentInteractiveReply;
  /**
   * The shared location; present when `type` is `location`.
   */
  location?: ContentLocation;
  /**
   * The poll; present when `type` is `poll`.
   */
  poll?: ContentPoll;
  /**
   * The poll vote; present when `type` is `poll_vote`.
   */
  poll_vote?: ContentPollVote;
  /**
   * The sticker; present when `type` is `sticker`.
   */
  sticker?: ContentSticker;
  /**
   * The chat event; present when `type` is `system`.
   */
  system?: ContentSystem;
  /**
   * The text message; present when `type` is `text`.
   */
  text?: ContentText;
  /**
   * The content type; it names the one member that carries the content.
   */
  type: ContentType;
  /**
   * Why the content is unavailable; present when `type` is `unavailable`.
   */
  unavailable?: ContentUnavailable;
  /**
   * Why the content is not represented; present when `type` is
   * `unsupported`.
   */
  unsupported?: ContentUnsupported;
  /**
   * The video; present when `type` is `video`.
   */
  video?: ContentVideo;
} & ({
  audio: ContentAudio;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "audio";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call: ContentCall;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "call";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts: ContentContacts;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "contacts";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document: ContentDocument;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "document";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image: ContentImage;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "image";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive: ContentInteractive;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "interactive";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply: ContentInteractiveReply;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "interactive_reply";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location: ContentLocation;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "location";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll: ContentPoll;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "poll";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote: ContentPollVote;
  sticker?: never;
  system?: never;
  text?: never;
  type: "poll_vote";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker: ContentSticker;
  system?: never;
  text?: never;
  type: "sticker";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system: ContentSystem;
  text?: never;
  type: "system";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text: ContentText;
  type: "text";
  unavailable?: never;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "unavailable";
  unavailable: ContentUnavailable;
  unsupported?: never;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "unsupported";
  unavailable?: never;
  unsupported: ContentUnsupported;
  video?: never;
} | {
  audio?: never;
  call?: never;
  contacts?: never;
  /**
   * The quoted message, mentions and forwarding flag; absent when the
   * message has none of them.
   */
  context?: ContentContext;
  document?: never;
  image?: never;
  interactive?: never;
  interactive_reply?: never;
  location?: never;
  poll?: never;
  poll_vote?: never;
  sticker?: never;
  system?: never;
  text?: never;
  type: "video";
  unavailable?: never;
  unsupported?: never;
  video: ContentVideo;
});

/**
 * ContentAudio is an audio file. `voice_note` marks a push-to-talk note.
 */
export interface ContentAudio {
  /**
   * The audio file metadata.
   */
  media: MediaMeta;
  /**
   * True when the audio is a push-to-talk voice note; absent when false.
   */
  voice_note?: boolean;
}

/**
 * ContentButton is one button or list row. `id` is the reply identifier.
 */
export interface ContentButton {
  /**
   * The WhatsApp reply identifier of the button, not a UUID; absent when
   * the message gave none.
   */
  id?: string;
  /**
   * The button or row label.
   */
  text: string;
}

/**
 * ContentCall records an unanswered incoming call.
 */
export interface ContentCall {
  /**
   * The WhatsApp call identifier, not a UUID.
   */
  call_id: string;
  /**
   * True for a video call; absent for a voice call.
   */
  video?: boolean;
}

/**
 * ContentContacts contains one or more shared contact cards in `contacts`.
 */
export interface ContentContacts {
  /**
   * The shared contact cards, 1 to 256.
   */
  contacts: ContactCard[];
}

/**
 * ContentContext is the context shared by every content type: the quoted
 * message, mentions, whether the message was forwarded and the ad or post it
 * came from.
 */
export interface ContentContext {
  /**
   * True when the message was forwarded; absent when false.
   */
  forwarded?: boolean;
  /**
   * The mentioned users, at most 1,024; absent when there are none.
   */
  mentions?: Party[];
  /**
   * The message this one quotes; absent when it quotes none.
   */
  quoted?: MessageKey;
  /**
   * The ad or post the message came from; absent when there is none.
   */
  referral?: ContentReferral;
}

/**
 * ContentDocument is a document with an optional `caption`. Its file name
 * is available in `media.file_name` when supplied.
 */
export interface ContentDocument {
  /**
   * The document caption; absent when there is none.
   */
  caption?: string;
  /**
   * The document file metadata.
   */
  media: MediaMeta;
  /**
   * The number of pages; absent when unknown.
   */
  page_count?: number;
  /**
   * The document title; absent when the sender supplied none.
   */
  title?: string;
}

/**
 * ContentImage is an image with an optional `caption`.
 */
export interface ContentImage {
  /**
   * The image caption; absent when there is none.
   */
  caption?: string;
  /**
   * The image file metadata.
   */
  media: MediaMeta;
}

/**
 * ContentInteractive is a best-effort rendering of a buttons, list, template,
 * interactive or highly structured message: its texts and its buttons (list
 * rows included).
 */
export interface ContentInteractive {
  /**
   * The message body; absent when there is none.
   */
  body?: string;
  /**
   * The buttons and list rows, at most 64; absent when there are none.
   */
  buttons?: ContentButton[];
  /**
   * The message footer; absent when there is none.
   */
  footer?: string;
  /**
   * The message title; absent when there is none.
   */
  title?: string;
}

/**
 * ContentInteractiveReply is a reply to an interactive message, including
 * buttons, lists, and templates. `selected_id` identifies the user's choice
 * and `text` gives the text they saw. `context.quoted` identifies the
 * original message.
 */
export interface ContentInteractiveReply {
  /**
   * The WhatsApp reply identifier of the chosen button or row, not a
   * UUID; absent when WhatsApp sent none. At least one of `selected_id`
   * and `text` is present.
   */
  selected_id?: string;
  /**
   * The label the user saw; absent when WhatsApp sent none.
   */
  text?: string;
}

/**
 * ContentLinkPreview contains the link details WhatsApp attached to a text
 * message. The preview omits the thumbnail.
 */
export interface ContentLinkPreview {
  /**
   * The page description; absent when WhatsApp sent none.
   */
  description?: string;
  /**
   * The page title; absent when WhatsApp sent none.
   */
  title?: string;
  /**
   * The previewed link; absent when WhatsApp sent none.
   */
  url?: string;
}

/**
 * ContentLocation is a shared location. When `live` is true, the coordinates
 * represent the initial point of a live location.
 */
export interface ContentLocation {
  /**
   * The place address; absent when there is none.
   */
  address?: string;
  /**
   * The location caption; absent when there is none.
   */
  caption?: string;
  /**
   * Latitude in degrees, from -90 to 90.
   */
  latitude: number;
  /**
   * True when the location is the start of a live location; absent when
   * false.
   */
  live?: boolean;
  /**
   * Longitude in degrees, from -180 to 180.
   */
  longitude: number;
  /**
   * The place name; absent when there is none.
   */
  name?: string;
  /**
   * A link for the place; absent when there is none.
   */
  url?: string;
}

/**
 * ContentPoll is a poll. `selectable_count` limits the number of options a
 * voter may select. Zero allows any number.
 */
export interface ContentPoll {
  /**
   * The option labels, 1 to 64 distinct values.
   */
  options: string[];
  /**
   * The poll question.
   */
  question: string;
  /**
   * The most options a voter may select; absent when any number is
   * allowed.
   */
  selectable_count?: number;
}

/**
 * ContentPollVote records a vote on the poll identified by `target`.
 * `option_hashes` contains lowercase hexadecimal SHA-256 hashes of the
 * selected option labels. An empty list clears the vote. A vote that could
 * not be decrypted appears as `unavailable`, with the poll in `target`.
 */
export interface ContentPollVote {
  /**
   * Lowercase hex SHA-256 hashes of the selected option labels, at most
   * 64; absent when the vote clears an earlier one.
   */
  option_hashes?: string[];
  /**
   * The poll this vote is for.
   */
  target: MessageKey;
}

/**
 * ContentReferral describes the ad or post a message came from, such as a
 * click-to-WhatsApp ad. Its texts are written by whoever ran the ad, and its
 * links are never fetched automatically. The sender's client supplies every
 * field, so a referral is the sender's claim, not proof of an ad or a
 * click. Each text and link is the sender's value, cut only to its byte
 * bound; a link is not checked to be a URL, so a consumer judges it before
 * use.
 */
export interface ContentReferral {
  /**
   * The source's text; absent when there is none.
   */
  body?: string;
  /**
   * The type of the source's preview media; absent when it has none.
   */
  media_type?: string;
  /**
   * A link to the source's preview media; absent when there is none.
   */
  media_url?: string;
  /**
   * The app the source ran in, such as `facebook`; absent when WhatsApp
   * sent none.
   */
  source_app?: string;
  /**
   * The WhatsApp identifier of the source, not a UUID; absent when
   * WhatsApp sent none.
   */
  source_id?: string;
  /**
   * The kind of source, such as `ad` or `post`, as WhatsApp sent it;
   * absent when WhatsApp sent none.
   */
  source_type?: string;
  /**
   * A link to the source; absent when WhatsApp sent none.
   */
  source_url?: string;
  /**
   * A link to the preview media's thumbnail; absent when there is none.
   */
  thumbnail_url?: string;
  /**
   * The source's title; absent when there is none.
   */
  title?: string;
}

/**
 * ContentSticker is a sticker, including Lottie stickers.
 */
export interface ContentSticker {
  /**
   * True for an animated sticker; absent when false.
   */
  animated?: boolean;
  /**
   * The sticker file metadata.
   */
  media: MediaMeta;
}

/**
 * ContentSystem describes a chat event, such as a group change. The message
 * key's `sender` identifies the actor when WhatsApp reports one. `event`
 * determines which fields have values.
 *
 *   - `ephemeral_changed` uses `ephemeral_seconds`. Zero disables the timer.
 *   - `group_name_changed` uses `name` and `group_topic_changed` uses `topic`.
 *     An empty topic indicates removal.
 *   - `group_participants_*` uses `participants`, with at least one entry.
 *   - `group_announce_changed` and `group_locked_changed` use `enabled`.
 *   - `encryption_notice` uses no field.
 *   - `block_changed` uses `is_blocked`.
 *   - `unsupported` uses `stub_type` and optionally `stub_parameters`.
 */
export interface ContentSystem {
  /**
   * The new setting for `group_announce_changed` (only admins may send)
   * and `group_locked_changed` (only admins may edit group info); absent
   * for other events.
   */
  enabled?: boolean;
  /**
   * The new disappearing-message timer in seconds for
   * `ephemeral_changed`; zero disables it. Absent for other events.
   */
  ephemeral_seconds?: number;
  /**
   * The kind of chat event; it determines which other fields are present.
   */
  event: string;
  /**
   * The new block state for `block_changed`; absent for other events.
   */
  is_blocked?: boolean;
  /**
   * The new group name for `group_name_changed`; absent for other events.
   */
  name?: string;
  /**
   * The affected participants for `group_participants_*`, 1 to 1,024;
   * absent for other events.
   */
  participants?: Party[];
  /**
   * The stub's parameters in WhatsApp's order for `unsupported`, at most
   * 16; empty values are kept. Absent for other events and when WhatsApp
   * sent none.
   */
  stub_parameters?: string[];
  /**
   * The WhatsApp stub type name, such as `CHANGE_EPHEMERAL_SETTING`, for
   * `unsupported`, at most 256 bytes; absent for other events.
   */
  stub_type?: string;
  /**
   * The new group topic for `group_topic_changed`; absent for other
   * events and when the topic was removed.
   */
  topic?: string;
}

/**
 * ContentText contains a plain or extended text message in `body`.
 */
export interface ContentText {
  /**
   * The message text.
   */
  body: string;
  /**
   * The link preview WhatsApp attached; absent when there is none.
   */
  preview?: ContentLinkPreview;
}

/**
 * ContentType is the discriminator of Content. Each value is also the JSON
 * name of the one member that carries the content.
 */
export type ContentType = "audio" | "call" | "contacts" | "document" | "image" | "interactive" | "interactive_reply" | "location" | "poll" | "poll_vote" | "sticker" | "system" | "text" | "unavailable" | "unsupported" | "video" | (string & {});

/**
 * ContentUnavailable indicates that message content is unavailable. When
 * known, `expected_type` names the format, such as `image` for a view-once
 * photo. If a poll vote could not be decrypted, `target` identifies the poll.
 */
export interface ContentUnavailable {
  /**
   * The content type the message would have had; absent when unknown.
   */
  expected_type?: ContentType;
  /**
   * Why the content is unavailable.
   */
  reason: string;
  /**
   * The poll of a vote that could not be decrypted; absent otherwise.
   */
  target?: MessageKey;
}

/**
 * ContentUnsupported indicates that a message's content could not be
 * represented. Read `reason` for the cause.
 */
export interface ContentUnsupported {
  /**
   * The protocol field number of `proto_field`; absent when no known
   * field was set.
   */
  field_number?: number;
  /**
   * The WhatsApp protocol field that carried the content; absent when no
   * known field was set.
   */
  proto_field?: string;
  /**
   * Why the content is not represented.
   */
  reason: string;
}

/**
 * ContentVideo is a video. `gif_playback` marks a GIF and `video_note` marks
 * a round video note.
 */
export interface ContentVideo {
  /**
   * The video caption; absent when there is none.
   */
  caption?: string;
  /**
   * True when the video plays as a GIF; absent when false.
   */
  gif_playback?: boolean;
  /**
   * The video file metadata.
   */
  media: MediaMeta;
  /**
   * True when the video is a round video note; absent when false.
   */
  video_note?: boolean;
}

export interface CreateAgentParam {
  /**
   * Outlet the new agent is assigned to.
   */
  outlet_id: string;
  /**
   * A phone number in E.164 format to request a WhatsApp linking code.
   */
  phone?: string;
}

export interface CreateBroadcastParam {
  /**
   * What happens to an affinity recipient whose sender is gone:
   * round_robin (default) moves it to the other senders, none fails it.
   */
  affinity_fallback?: BroadcastAffinityFallbackParam;
  /**
   * The content every recipient receives.
   */
  content: BroadcastContent;
  /**
   * round_robin (default) takes turns; affinity prefers the sender that
   * last talked to the recipient.
   */
  distribution?: BroadcastDistributionParam;
  /**
   * Default 30 000 to 90 000 ms.
   */
  interval?: BroadcastInterval | null;
  /**
   * Broadcast name.
   */
  name: string;
  /**
   * At most 30 days after the start; defaults to that at start.
   */
  not_after?: string | null;
  /**
   * Sending does not start before this time.
   */
  not_before?: string | null;
  /**
   * Orders the broadcast's messages within the broadcast class.
   */
  priority_offset?: number;
  /**
   * The purpose of the broadcast and its sends. Set it explicitly; defaults to marketing when omitted.
   */
  purpose?: SendPurposeParam;
  /**
   * Messages are sent only while this recurring window is open.
   */
  send_window?: SendWindow | null;
  /**
   * Up to 20 sender agents. Setting them, start and resume require
   * whatsapp.message.send on every sender.
   */
  sender_agent_ids?: string[] | null;
  /**
   * Default 500, at most 2000.
   */
  sender_daily_limit?: number;
}

export interface CreateBroadcastSuppressionParam {
  /**
   * Note recorded when the number is first added.
   */
  note?: string;
  /**
   * Phone number to exclude from broadcast delivery.
   */
  to: string;
}

export type CreateGroupRequestParam = {
  /**
   * Members to add to an existing group.
   */
  add_members?: GroupAddMembers | null;
  /**
   * Agent, name and initial members for a new group.
   */
  create?: GroupCreate | null;
  /**
   * Digest returned by preview. If supplied, changed facts prevent the write.
   */
  expected_review_digest?: string;
  /**
   * New name for an existing group.
   */
  rename?: GroupRename | null;
  /**
   * Operation to perform. Supply only the matching object.
   */
  type: GroupRequestTypeParam;
} & ({
  add_members: GroupAddMembers;
  create?: never;
  /**
   * Digest returned by preview. If supplied, changed facts prevent the write.
   */
  expected_review_digest?: string;
  rename?: never;
  type: "add_members";
} | {
  add_members?: never;
  create: GroupCreate;
  /**
   * Digest returned by preview. If supplied, changed facts prevent the write.
   */
  expected_review_digest?: string;
  rename?: never;
  type: "create";
} | {
  add_members?: never;
  create?: never;
  /**
   * Digest returned by preview. If supplied, changed facts prevent the write.
   */
  expected_review_digest?: string;
  rename: GroupRename;
  type: "rename";
});

export type CreateMessageParam = {
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  /**
   * The audio, for an audio message.
   */
  audio?: MessageAudio | null;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  /**
   * The document, for a document message.
   */
  document?: MessageDocument | null;
  /**
   * The edit, for an edit operation.
   */
  edit?: MessageEdit | null;
  /**
   * Media messages send a storage file of the account's organization, of
   * its outlet or of no outlet, and also require storage.file.read on the
   * account's outlet. They cannot reply to a message.
   */
  image?: MessageImage | null;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  /**
   * Reaction, edit and revoke change an earlier message in a
   * chat. Edit and revoke apply to the agent's own messages and require
   * whatsapp.message.write.
   */
  reaction?: MessageReaction | null;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  /**
   * The message to delete for everyone, for a revoke operation.
   */
  revoke?: MessageRevoke | null;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  /**
   * Template sends render server-side; replies may use them too.
   */
  template?: SendMessageTemplate | null;
  /**
   * The text to send, for a text message.
   */
  text?: MessageText | null;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  /**
   * What to send: text, template, image, video, audio (a voice note),
   * document, reaction, edit or revoke; the member of the same name carries
   * its content.
   */
  type: CreateMessageType;
  /**
   * The video, for a video message.
   */
  video?: MessageVideo | null;
} & (({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio: MessageAudio;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document?: never;
  edit?: never;
  image?: never;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction?: never;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke?: never;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template?: never;
  text?: never;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "audio";
  video?: never;
}) | ({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio?: never;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document: MessageDocument;
  edit?: never;
  image?: never;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction?: never;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke?: never;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template?: never;
  text?: never;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "document";
  video?: never;
}) | ({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio?: never;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document?: never;
  edit: MessageEdit;
  image?: never;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction?: never;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke?: never;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template?: never;
  text?: never;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "edit";
  video?: never;
}) | ({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio?: never;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document?: never;
  edit?: never;
  image: MessageImage;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction?: never;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke?: never;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template?: never;
  text?: never;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "image";
  video?: never;
}) | ({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio?: never;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document?: never;
  edit?: never;
  image?: never;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction: MessageReaction;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke?: never;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template?: never;
  text?: never;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "reaction";
  video?: never;
}) | ({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio?: never;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document?: never;
  edit?: never;
  image?: never;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction?: never;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke: MessageRevoke;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template?: never;
  text?: never;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "revoke";
  video?: never;
}) | ({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio?: never;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document?: never;
  edit?: never;
  image?: never;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction?: never;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke?: never;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template: SendMessageTemplate;
  text?: never;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "template";
  video?: never;
}) | ({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio?: never;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document?: never;
  edit?: never;
  image?: never;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction?: never;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke?: never;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template?: never;
  text: MessageText;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "text";
  video?: never;
}) | ({
  /**
   * The sending agent. When a chat or message determines the agent,
   * an optional agent_id must match. Organization phone sends require it.
   */
  agent_id?: string;
  audio?: never;
  /**
   * The destination for a text, template or media message. Excludes to, strategy and reply_to_id.
   */
  chat_id?: string;
  document?: never;
  edit?: never;
  image?: never;
  /**
   * After this time the service stops trying to send the message and it
   * ends expired. Must be in the future, after not_before, and after the
   * window's first opening.
   */
  not_after?: string | null;
  /**
   * Scheduled send: the message is not sent before this time.
   */
  not_before?: string | null;
  /**
   * Send priority class. Defaults to normal.
   * Organization callers may request up to interaction; critical is refused with 403.
   * Priority orders an agent's queue only; it never changes pacing.
   */
  priority?: SendPriorityClassParam;
  /**
   * Orders messages within the class; higher is sent first.
   */
  priority_offset?: number;
  /**
   * The purpose of the send. Set it explicitly; defaults to service when omitted.
   */
  purpose?: SendPurposeParam;
  reaction?: never;
  /**
   * Makes a text or template send a reply quoting that chat message.
   * Quoting a received message also requires
   * whatsapp.chat.read.
   */
  reply_to_id?: string;
  revoke?: never;
  /**
   * A recurring local window in which the message may be sent; outside it
   * the message waits for the next opening.
   */
  send_window?: SendWindow | null;
  /**
   * How the recipient phone is resolved; not allowed with chat_id, reply_to_id or
   * an operation, which send to the message's chat.
   */
  strategy?: SendMessageStrategy;
  template?: never;
  text?: never;
  /**
   * Required for phone sends. For replies and operations an optional
   * phone must match the chat. Omit it when specifying chat_id.
   */
  to?: string | null;
  type: "video";
  video: MessageVideo;
}));

export interface CreateMessageTemplateParam {
  /**
   * Free-text description, at most 255 characters.
   */
  description?: string;
  /**
   * Locale used to format money, date and datetime values.
   */
  locale: TemplateLocaleParam;
  /**
   * Template name, at most 64 characters.
   */
  name: string;
  /**
   * The parameters each send supplies, at most 20.
   */
  params: TemplateParam[];
  /**
   * IANA timezone that date and datetime values render in.
   */
  timezone: string;
  /**
   * The text variants, at most 20; at least one must be enabled.
   */
  variants: TemplateVariantParam[];
}

export type CreateMessageType = "audio" | "document" | "edit" | "image" | "reaction" | "revoke" | "template" | "text" | "video";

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
 * The size limit a media file exceeded.
 */
export interface FileTooLargeDetails {
  /**
   * Largest file of the message type, in bytes.
   */
  max_bytes: number;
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

export interface GroupAddMembers {
  /**
   * Existing group to receive the members.
   */
  chat_id: string;
  /**
   * One to 20 distinct E.164 numbers, excluding the agent's own number.
   */
  members: string[];
}

export interface GroupCreate {
  /**
   * Agent that will create the group.
   */
  agent_id: string;
  /**
   * One to 20 distinct E.164 numbers, excluding the agent's own number.
   */
  members: string[];
  /**
   * Group name, 1 to 25 characters after trimming.
   */
  name: string;
}

export interface GroupInbox {
  /**
   * Whether the inbox records group messages.
   */
  is_enabled: boolean;
  /**
   * The level that sets the effective value, or default when no level overrides it.
   */
  source: GroupInboxSource;
}

export interface GroupInboxOffDetails {
  /**
   * The ID of the group chat whose inbox is disabled.
   */
  chat_id: string;
  /**
   * The level that disables the inbox for this chat (agent, outlet or organization).
   */
  level: GroupInboxSource;
}

export type GroupInboxSource = "agent" | "default" | "organization" | "outlet" | (string & {});

export interface GroupMemberReview {
  /**
   * True when the organization blocks contact with this number. The agent will skip it.
   */
  is_suppressed: boolean;
  /**
   * Requested phone number in compact E.164 form.
   */
  phone: string;
}

export type GroupMemberStatus = "added" | "not_added" | "pending" | "unknown" | (string & {});

export type GroupMembership = "joined" | "left" | (string & {});

export interface GroupRename {
  /**
   * Existing group to rename.
   */
  chat_id: string;
  /**
   * New name, 1 to 25 characters after trimming.
   */
  name: string;
}

export interface GroupRequest {
  /**
   * Agent that received the request.
   */
  agent_id: string;
  /**
   * Target chat. For a create, available only after confirmed success.
   */
  chat_id?: string;
  /**
   * Time the service accepted this request.
   */
  create_at: string;
  /**
   * Reason the request failed or could not be confirmed.
   */
  error?: GroupRequestError;
  /**
   * ID returned when the request was accepted.
   */
  id: string;
  /**
   * Individual outcomes in request order. Empty for a rename.
   */
  members: GroupRequestMember[];
  /**
   * Requested group name. Read the chat for its current name.
   */
  name?: string;
  /**
   * Poll while pending. Completed means WhatsApp accepted the operation, even if no member joined.
   * Failed means nothing changed. Unknown may still settle. Check the app or list the agent's chats before trying again. A new key can create a duplicate group.
   */
  status: GroupRequestStatus;
  /**
   * Operation requested on the group.
   */
  type: GroupRequestType;
  /**
   * Time of the last request update.
   */
  update_at: string;
}

export interface GroupRequestError {
  /**
   * Stable reason code. New codes may appear.
   */
  code: string;
  /**
   * Explanation of the outcome.
   */
  detail: string;
  /**
   * Numeric refusal returned by WhatsApp, when supplied.
   */
  provider_code?: number;
}

export interface GroupRequestLabels {
  /**
   * Display name of the agent.
   */
  agent_name: string;
  /**
   * Current group name when known.
   */
  chat_name?: string;
  /**
   * Name requested for a create or rename.
   */
  requested_name?: string;
}

export interface GroupRequestLimitDetails {
  /**
   * Maximum number of members, creates or renames in 24 hours.
   */
  limit: number;
  /**
   * Units this request would consume.
   */
  requested: number;
  /**
   * Units accepted during the previous 24 hours.
   */
  used: number;
}

export interface GroupRequestMember {
  /**
   * Reason the member was skipped, refused or unconfirmed.
   */
  error?: GroupRequestError;
  /**
   * Requested phone number in compact E.164 form.
   */
  phone: string;
  /**
   * Whether the member was added. Unknown means there is no confirmation for this number.
   */
  status: GroupMemberStatus;
}

export interface GroupRequestReceipt {
  /**
   * Request ID to use when polling for the result.
   */
  id: string;
  /**
   * Current status. Poll while pending. After unknown, check chats first. A new key can create a duplicate group.
   */
  status: GroupRequestStatus;
}

export interface GroupRequestReview {
  /**
   * Agent that will perform the operation.
   */
  agent_id: string;
  /**
   * Existing group for an add or rename.
   */
  chat_id?: string;
  /**
   * Requested numbers and their eligibility. Empty for a rename.
   */
  members: GroupMemberReview[];
  /**
   * Operation that will run on the account.
   */
  type: GroupRequestType;
}

export type GroupRequestStatus = "completed" | "failed" | "pending" | "unknown" | (string & {});

export type GroupRequestType = "add_members" | "create" | "rename" | (string & {});

export type GroupRequestTypeParam = "add_members" | "create" | "rename";

export interface GroupRequestWriteInputs {
  /**
   * Pass this digest with the write to require the reviewed facts.
   */
  expected_review_digest: string;
}

export type GroupRole = "admin" | "member" | "superadmin" | (string & {});

/**
 * MediaMeta describes a media file with metadata such as its size or MIME type.
 */
export interface MediaMeta {
  /**
   * Duration in seconds of a video or audio file; absent when unknown.
   */
  duration_seconds?: number;
  /**
   * The original file name; absent when the sender supplied none.
   */
  file_name?: string;
  /**
   * Height in pixels of an image, video or sticker; absent when unknown.
   */
  height?: number;
  /**
   * The MIME type, such as `image/jpeg`; absent when WhatsApp sent none.
   */
  mimetype?: string;
  /**
   * SHA-256 hash of the file before encryption, encoded as lowercase hex;
   * absent when unknown.
   */
  sha256?: string;
  /**
   * File length in bytes before encryption; absent when unknown.
   */
  size?: number;
  /**
   * Width in pixels of an image, video or sticker; absent when unknown.
   */
  width?: number;
}

export interface Message {
  /**
   * The agent sending the message.
   */
  agent_id: string;
  /**
   * The broadcast the message was sent for.
   */
  broadcast_id?: string;
  /**
   * The destination of a chat-addressed send.
   */
  chat_id?: string;
  /**
   * When the message was accepted.
   */
  create_at: string;
  /**
   * When the message was sent to WhatsApp (single tick); it does not
   * confirm receipt by the recipient: see receipt. Absent until sent.
   */
  delivered_at?: string;
  /**
   * Why the send failed; set when status is error.
   */
  error?: MessageError;
  /**
   * The agent's current phone number, which may differ from its number when the message was sent.
   */
  from?: string;
  /**
   * Message ID.
   */
  id: string;
  /**
   * Whether the message text is withheld from this response.
   */
  is_redacted: boolean;
  /**
   * The service stops trying to send the message after this time.
   */
  not_after?: string;
  /**
   * The message is not sent before this time.
   */
  not_before?: string;
  /**
   * Organization of the sending agent; absent when the agent is hidden.
   */
  organization_id?: string;
  /**
   * Send priority class the message was accepted with; absent only for a
   * stored priority outside every class.
   */
  priority?: SendPriorityClass;
  /**
   * Priority offset within the class the message was accepted with.
   */
  priority_offset: number;
  /**
   * The purpose recorded when the message was accepted.
   */
  purpose: SendPurpose;
  /**
   * The emoji a reaction send sets.
   */
  reaction?: MessageReactionEmoji;
  /**
   * WhatsApp receipt state, read-only; set on GET responses.
   */
  receipt?: MessageReceipt;
  /**
   * The chat message a reply quotes.
   */
  reply_to_id?: string;
  /**
   * The window the message was accepted with; it is sent only while open.
   */
  send_window?: SendWindowOutput;
  /**
   * Message sending status; delivered does not confirm receipt by the recipient.
   * expired means the service stopped scheduling the message at not_after
   * before it could confirm a send. It is not proof the message was not sent:
   * a send already started can still report and turn it delivered, so do not
   * treat expired as safe to resend.
   */
  status: MessageStatus;
  /**
   * The chat message a reaction, edit or revoke changes.
   */
  target_id?: string;
  /**
   * The template a template send rendered.
   */
  template?: MessageTemplateReference;
  /**
   * The body of a text send, or the new body of an edit.
   */
  text?: MessageTextOutput;
  /**
   * The recipient phone, absent for groups and phone-less direct chats.
   */
  to?: string;
  /**
   * What the message does: a text or template send, or a reaction, edit or revoke.
   */
  type: MessageKind;
  /**
   * When the message last changed.
   */
  update_at: string;
}

/**
 * An audio file to send as a voice note.
 */
export interface MessageAudio {
  /**
   * The storage file to send, at most 16 MiB.
   */
  file_id: string;
}

/**
 * A file to send as a document.
 */
export interface MessageDocument {
  /**
   * Text shown with the document.
   */
  caption?: string;
  /**
   * The storage file to send, at most 100 MiB.
   */
  file_id: string;
  /**
   * Name shown to the recipient; defaults to the file's name.
   */
  file_name?: string;
}

/**
 * Replace the text of a message the agent sent as text. WhatsApp must
 * receive the edit within 20 minutes of the original send. The service
 * reserves the last minute for delivery.
 */
export interface MessageEdit {
  /**
   * The new message text.
   */
  body: string;
  /**
   * The chat message to edit.
   */
  target_id: string;
}

export interface MessageError {
  /**
   * Stable failure code.
   */
  code: string;
  /**
   * Human-readable failure description.
   */
  detail: string;
  /**
   * Dispatch refusal, when applicable.
   */
  reason?: SendFailureReason;
}

/**
 * An image to send with an optional caption.
 */
export interface MessageImage {
  /**
   * Text shown with the image.
   */
  caption?: string;
  /**
   * The storage file to send, at most 16 MiB.
   */
  file_id: string;
}

/**
 * MessageKey identifies a WhatsApp message by `chat`, the original author
 * in `sender`, and the WhatsApp message ID in `wid`. `sender.self` marks
 * messages authored by the receiving account.
 */
export interface MessageKey {
  /**
   * The chat the message belongs to.
   */
  chat: ChatRef;
  /**
   * The original author of the message.
   */
  sender: Party;
  /**
   * The WhatsApp message ID, not a UUID.
   */
  wid: string;
}

/**
 * The content type of a WhatsApp message, or the operation a send performs
 * on an earlier message (reaction, edit, revoke).
 */
export type MessageKind = "audio" | "contact" | "document" | "edit" | "image" | "location" | "reaction" | "revoke" | "sticker" | "text" | "unknown" | "video" | (string & {});

export type MessageMediaStatus = "available" | "failed" | "purging" | "requested" | "stored" | "unavailable" | (string & {});

export interface MessageOperationNotAllowedDetails {
  /**
   * Why the operation is refused.
   */
  reason: MessageOperationRefusal;
  /**
   * The chat message the operation names.
   */
  target_id: string;
}

/**
 * Why an operation on a chat message is refused.
 */
export type MessageOperationRefusal = "announce_only" | "not_member" | "not_own" | "not_text" | "revoked" | "unaddressable" | "window_closed" | (string & {});

/**
 * Set or remove the agent's reaction to a chat message.
 */
export interface MessageReaction {
  /**
   * One emoji; an empty string removes the agent's reaction.
   */
  emoji?: string;
  /**
   * ID of the chat message to react to. A message sent through the API
   * can be identified by its message ID. Reacting to a received message
   * requires `whatsapp.chat.read`.
   */
  target_id: string;
}

/**
 * The emoji used for the agent's reaction, or an empty string to remove it.
 */
export interface MessageReactionEmoji {
  /**
   * Empty when the send removes the agent's reaction.
   */
  emoji: string;
}

/**
 * WhatsApp delivery and read status for a sent message. Receipts are best
 * effort: recipients who disable read receipts never report a read.
 */
export interface MessageReceipt {
  /**
   * When the recipient's device reported delivery.
   */
  delivered_at?: string;
  /**
   * When the recipient played a voice or video note.
   */
  played_at?: string;
  /**
   * When the recipient reported reading it.
   */
  read_at?: string;
  /**
   * When WhatsApp accepted the message.
   */
  sent_at?: string;
  /**
   * The highest receipt level reported.
   */
  status: MessageReceiptStatus;
}

/**
 * How far WhatsApp confirmed a sent message.
 */
export type MessageReceiptStatus = "delivered" | "pending" | "played" | "read" | "sent" | (string & {});

/**
 * Delete a message for everyone within 48 hours of sending it.
 * The agent can delete only its own messages.
 */
export interface MessageRevoke {
  /**
   * The chat message to delete for everyone.
   */
  target_id: string;
}

/**
 * The sending status of a WhatsApp message.
 */
export type MessageStatus = "cancelled" | "delivered" | "error" | "expired" | "pending" | (string & {});

/**
 * The sending status of a WhatsApp message.
 */
export type MessageStatusParam = "cancelled" | "delivered" | "error" | "expired" | "pending";

/**
 * Identifies the chat message targeted by the request.
 */
export interface MessageTargetDetails {
  /**
   * ID of the chat message specified by `reply_to_id` or `target_id`.
   */
  target_id: string;
}

export interface MessageTemplate {
  /**
   * When the template was created.
   */
  create_at: string;
  /**
   * Free-text description; empty when none.
   */
  description: string;
  /**
   * Template ID.
   */
  id: string;
  /**
   * Locale used to format money, date and datetime values.
   */
  locale: TemplateLocale;
  /**
   * Template name.
   */
  name: string;
  /**
   * Organization that owns the template.
   */
  organization_id: string;
  /**
   * The parameters each send supplies.
   */
  params: TemplateParamOutput[];
  /**
   * IANA timezone that date and datetime values render in.
   */
  timezone: string;
  /**
   * When the template was last changed.
   */
  update_at: string;
  /**
   * The text variants; each send uses one enabled variant.
   */
  variants: TemplateVariant[];
}

export interface MessageTemplateReference {
  /**
   * The message template rendered.
   */
  id: string;
  /**
   * The template variant sent.
   */
  variant_id: string;
}

export interface MessageText {
  /**
   * The message text.
   */
  body: string;
}

export interface MessageTextOutput {
  /**
   * The message text.
   */
  body: string;
}

/**
 * A video to send with an optional caption.
 */
export interface MessageVideo {
  /**
   * Text shown with the video.
   */
  caption?: string;
  /**
   * The storage file to send, at most 32 MiB.
   */
  file_id: string;
}

/**
 * Operator represents a comparison operator used in a filter Rule.
 */
export type Operator = "BETWEEN" | "CONTAINS" | "CONTAINS_FOLD" | "DWITHIN" | "ENDS_WITH" | "ENDS_WITH_FOLD" | "EQ" | "EQ_FOLD" | "GT" | "GTE" | "HAS_ALL" | "HAS_ANY" | "IN" | "IS_NOT_NULL" | "IS_NULL" | "LT" | "LTE" | "NEQ" | "NOT_IN" | "STARTS_WITH" | "STARTS_WITH_FOLD";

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
 * Party identifies a WhatsApp user from the receiving account's perspective.
 * Both aliases are device-less JIDs (`<digits>@<server>`). `lid` is required
 * except for the account itself and a bot: a phone number can later belong to
 * another person, so it never names one alone.
 *
 *   - `lid` is the canonical identity: server `lid`, or `hosted.lid` for a
 *     Cloud-API-hosted business account (it behaves like a LID).
 *   - `phone` is the non-LID alias: server `s.whatsapp.net`, `hosted` (a hosted
 *     account's phone alias) or `bot` (Meta AI and other WhatsApp bots, which
 *     have no LID).
 *
 * `self` marks the receiving account itself.
 */
export interface Party {
  /**
   * The user's LID JID (`<digits>@lid` or `<digits>@hosted.lid`); absent
   * only for the account itself or a bot.
   */
  lid?: string;
  /**
   * The user's phone JID (`<digits>@s.whatsapp.net`, `@hosted` or
   * `@bot`); absent when unknown.
   */
  phone?: string;
  /**
   * True when the party is the receiving account itself; absent when
   * false.
   */
  self?: boolean;
}

export type PreviewCreateGroupRequestParam = {
  /**
   * Members to add to an existing group.
   */
  add_members?: GroupAddMembers | null;
  /**
   * Agent, name and initial members for a new group.
   */
  create?: GroupCreate | null;
  /**
   * New name for an existing group.
   */
  rename?: GroupRename | null;
  /**
   * Operation to perform. Supply only the matching object.
   */
  type: GroupRequestTypeParam;
} & ({
  add_members: GroupAddMembers;
  create?: never;
  rename?: never;
  type: "add_members";
} | {
  add_members?: never;
  create: GroupCreate;
  rename?: never;
  type: "create";
} | {
  add_members?: never;
  create?: never;
  rename: GroupRename;
  type: "rename";
});

export interface PreviewMessageTemplateParam {
  /**
   * A value for every template parameter, by parameter name.
   */
  params: Record<string, TemplateDateValue | TemplateDatetimeValue | TemplateMoneyValue | TemplateTextValue>;
}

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

export interface RenderedTemplateVariant {
  /**
   * Whether the variant is used for sends.
   */
  is_enabled: boolean;
  /**
   * Whether the rendered variant exceeds the message length limit, even
   * when the variant is disabled.
   */
  is_too_long: boolean;
  /**
   * Length of the rendered text, in characters.
   */
  length: number;
  /**
   * The rendered message text.
   */
  text: string;
  /**
   * The template variant rendered.
   */
  variant_id: string;
}

export interface ReplaceMessageTemplateParam {
  /**
   * Free-text description, at most 255 characters.
   */
  description?: string;
  /**
   * Locale used to format money, date and datetime values.
   */
  locale: TemplateLocaleParam;
  /**
   * Template name, at most 64 characters.
   */
  name: string;
  /**
   * The parameters each send supplies, at most 20.
   */
  params: TemplateParam[];
  /**
   * IANA timezone that date and datetime values render in.
   */
  timezone: string;
  /**
   * The complete set of text variants, at most 20; at least one must be
   * enabled. Variants absent from the list are removed.
   */
  variants: ReplaceTemplateVariantParam[];
}

export interface ReplaceTemplateVariantParam {
  /**
   * The variant's ID: an existing variant's ID keeps that variant; a new
   * UUID you generate adds one. IDs of another template's variants are
   * rejected.
   */
  id: string;
  /**
   * Whether the variant is used for sends.
   */
  is_enabled: boolean;
  /**
   * Variant text with {{name}} parameter placeholders.
   */
  text: string;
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

export type RunCapacityState = "admitted" | "queued" | "released" | "running" | "starting" | (string & {});

export interface SendAgentTextParam {
  /**
   * The exact text to send. It must be nonempty and at most 262144 UTF-8 bytes.
   */
  text: string;
  /**
   * One phone number in compact international E.164 form, such as +60123456789.
   */
  to: string;
}

export type SendFailureReason = "authority_lost" | "sender_outlet_changed" | (string & {});

/**
 * How the recipient is resolved before sending a message.
 */
export type SendMessageStrategy = "only_lid" | "only_phone" | "prefer_lid" | "prefer_phone";

export interface SendMessageTemplate {
  /**
   * The message template to render.
   */
  id: string;
  /**
   * A value for every template parameter, by parameter name.
   */
  params: Record<string, TemplateDateValue | TemplateDatetimeValue | TemplateMoneyValue | TemplateTextValue>;
}

/**
 * SendPacing controls the delay between the start of consecutive message
 * sends. Set `min_interval_ms` and `max_interval_ms` to bound the randomly
 * chosen delay in milliseconds. Set both to zero to disable spacing.
 */
export interface SendPacingOutput {
  /**
   * The longest delay between the starts of consecutive sends, in
   * milliseconds, at most 600000 (10 minutes).
   */
  max_interval_ms: number;
  /**
   * The shortest delay between the starts of consecutive sends, in
   * milliseconds; at most `max_interval_ms`.
   */
  min_interval_ms: number;
}

/**
 * A priority band for sending messages. An offset adjusts priority
 * within the selected class.
 */
export type SendPriorityClass = "background" | "broadcast" | "critical" | "interaction" | "normal" | (string & {});

/**
 * A priority band for sending messages. An offset adjusts priority
 * within the selected class.
 */
export type SendPriorityClassParam = "background" | "broadcast" | "critical" | "interaction" | "normal";

export type SendPurpose = "marketing" | "service" | "utility" | (string & {});

export type SendPurposeParam = "marketing" | "service" | "utility";

/**
 * Recurring period in local time when the message may be sent.
 * Outside this period, the message waits for the next opening.
 */
export interface SendWindow {
  /**
   * Weekdays on which the window opens, unique; absent or empty means
   * every day. A window that wraps past midnight belongs to the day it opens.
   */
  days?: WeekdayParam[] | null;
  /**
   * Opening time, "HH:MM" 24-hour, local to timezone.
   */
  from: string;
  /**
   * IANA timezone name, e.g. Asia/Kuala_Lumpur.
   */
  timezone: string;
  /**
   * Closing time, "HH:MM", exclusive; earlier than from wraps past midnight. Must differ from from.
   */
  to: string;
}

/**
 * Recurring period in local time when the message may be sent.
 * Outside this period, the message waits for the next opening.
 */
export interface SendWindowOutput {
  /**
   * Weekdays on which the window opens, unique; absent or empty means
   * every day. A window that wraps past midnight belongs to the day it opens.
   */
  days?: Weekday[];
  /**
   * Opening time, "HH:MM" 24-hour, local to timezone.
   */
  from: string;
  /**
   * IANA timezone name, e.g. Asia/Kuala_Lumpur.
   */
  timezone: string;
  /**
   * Closing time, "HH:MM", exclusive; earlier than from wraps past midnight. Must differ from from.
   */
  to: string;
}

export interface SenderBrief {
  /**
   * The sender agent's identifier.
   */
  id: string;
  /**
   * The sender agent's display name.
   */
  name: string;
  /**
   * The sender agent's current outlet.
   */
  outlet_id: string;
  /**
   * The selected outlet name resolved by Identity for this request.
   */
  outlet_name: string;
}

export interface TemplateDateValue {
  /**
   * Calendar date, YYYY-MM-DD.
   */
  date: string;
  kind: "date";
}

export interface TemplateDateValueOutput {
  /**
   * Calendar date, YYYY-MM-DD.
   */
  date: string;
  kind: "date";
}

export interface TemplateDatetimeValue {
  /**
   * RFC 3339 instant, rendered in the template's timezone.
   */
  datetime: string;
  kind: "datetime";
}

export interface TemplateDatetimeValueOutput {
  /**
   * RFC 3339 instant, rendered in the template's timezone.
   */
  datetime: string;
  kind: "datetime";
}

export interface TemplateLimitReachedDetails {
  /**
   * Maximum message templates allowed for the organization.
   */
  limit: number;
}

export type TemplateLocale = "en" | "ms" | "zh-Hans" | "zh-Hant" | (string & {});

export type TemplateLocaleParam = "en" | "ms" | "zh-Hans" | "zh-Hant";

export interface TemplateMoneyValue {
  /**
   * Decimal amount.
   */
  amount: string;
  /**
   * ISO 4217 currency code.
   */
  currency: string;
  kind: "money";
}

export interface TemplateMoneyValueOutput {
  /**
   * Decimal amount.
   */
  amount: string;
  /**
   * ISO 4217 currency code.
   */
  currency: string;
  kind: "money";
}

export interface TemplateNotFoundDetails {
  /**
   * The message template that was not found.
   */
  template_id: string;
}

export interface TemplateParam {
  /**
   * Value kind each send supplies for the parameter.
   */
  kind: TemplateParamKindParam;
  /**
   * Parameter name, referenced as {{name}} in variant texts.
   */
  name: string;
}

export type TemplateParamKind = "date" | "datetime" | "money" | "text" | (string & {});

export type TemplateParamKindParam = "date" | "datetime" | "money" | "text";

export interface TemplateParamOutput {
  /**
   * Value kind each send supplies for the parameter.
   */
  kind: TemplateParamKind;
  /**
   * Parameter name, referenced as {{name}} in variant texts.
   */
  name: string;
}

export interface TemplateRenderedTooLongDetails {
  /**
   * Length of the rendered text.
   */
  length: number;
  /**
   * Maximum message length.
   */
  limit: number;
  /**
   * The variant whose rendered text is too long.
   */
  variant_id: string;
}

export interface TemplateTextValue {
  kind: "text";
  /**
   * The text to insert.
   */
  text: string;
}

export interface TemplateTextValueOutput {
  kind: "text";
  /**
   * The text to insert.
   */
  text: string;
}

/**
 * One version of the text in a message template.
 */
export interface TemplateVariant {
  /**
   * Variant ID.
   */
  id: string;
  /**
   * Whether the variant is used for sends.
   */
  is_enabled: boolean;
  /**
   * Variant text with {{name}} parameter placeholders.
   */
  text: string;
}

export interface TemplateVariantParam {
  /**
   * The variant's ID, a UUID unique among the organization's template
   * variants; omit it to have one assigned.
   */
  id?: string | null;
  /**
   * Whether the variant is used for sends.
   */
  is_enabled: boolean;
  /**
   * Variant text with {{name}} parameter placeholders.
   */
  text: string;
}

/**
 * Whether a list response counts the matching rows: exact counts them, none
 * does not.
 */
export type TotalMode = "exact" | "none";

export interface UpdateAgentParam {
  /**
   * Whether to keep group messages. Null inherits the outlet or organization setting.
   */
  is_group_inbox_enabled?: boolean | null;
  /**
   * Outlet to assign the agent to; null removes the assignment.
   */
  outlet_id?: string | null;
}

export interface UpdateBroadcastParam {
  /**
   * What happens to an affinity recipient whose sender is gone.
   */
  affinity_fallback?: BroadcastAffinityFallbackParam;
  /**
   * New content; replaces the content wholesale.
   */
  content?: BroadcastContent;
  /**
   * How recipients are spread across the senders.
   */
  distribution?: BroadcastDistributionParam;
  /**
   * New cooldown range between a sender's broadcast messages.
   */
  interval?: BroadcastInterval;
  /**
   * New broadcast name.
   */
  name?: string;
  /**
   * Recipients not sent by then expire, at most 30 days after the start; null restores the default.
   */
  not_after?: string | null;
  /**
   * Sending does not start before this time; null removes it.
   */
  not_before?: string | null;
  /**
   * Orders the broadcast's messages within the broadcast class, -2 to 2.
   */
  priority_offset?: number;
  /**
   * Recurring send window; null removes it.
   */
  send_window?: SendWindow | null;
  /**
   * New sender agents, up to 20; replaces the list. Requires whatsapp.message.send on every sender.
   */
  sender_agent_ids?: string[] | null;
  /**
   * The most broadcast messages each sender sends in a rolling 24 hours, at most 2000.
   */
  sender_daily_limit?: number;
}

/**
 * Local day of the week on which the send window opens.
 */
export type Weekday = "fri" | "mon" | "sat" | "sun" | "thu" | "tue" | "wed" | (string & {});

/**
 * Local day of the week on which the send window opens.
 */
export type WeekdayParam = "fri" | "mon" | "sat" | "sun" | "thu" | "tue" | "wed";
