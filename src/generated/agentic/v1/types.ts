// Generated from the GatherDeal public API contracts. Do not edit.

export interface AgentActivityCounts {
  /**
   * All visible live turns accepted during the period.
   */
  admitted: number;
  /**
   * Turns with status blocked. A guardrail block that also hands off is counted once here.
   */
  blocked: number;
  /**
   * Turns with status cancelled.
   */
  cancelled: number;
  /**
   * Turns with status completed. Includes turns that needed no reply.
   */
  completed: number;
  /**
   * Turns with status failed.
   */
  failed: number;
  /**
   * Turns with status handoff.
   */
  handoff: number;
  /**
   * All non-terminal turn statuses.
   */
  in_progress: number;
  /**
   * Turns with status superseded.
   */
  superseded: number;
}

export type AgentActivityGroupBucket = "other" | "unassigned";

export interface AgentActivityMetricTurn {
  /**
   * Time the turn was accepted.
   */
  create_at: string;
  /**
   * Run ID. Pass it as id when opening the execution trace.
   */
  execution_id: string;
  /**
   * Turn ID. Pass it as turn_id when opening the execution trace.
   */
  id: string;
  /**
   * Current outcome as counted in the report.
   */
  outcome: AgentActivityOutcome;
  /**
   * Trace ID when one has been recorded.
   */
  trace_ref?: string;
}

export interface AgentActivityMetricsDay {
  /**
   * Status counts for the date.
   */
  counts: AgentActivityCounts;
  /**
   * Local date the turns were accepted.
   */
  date: string;
}

export interface AgentActivityMetricsGroup {
  /**
   * Daily counts in ascending date order. Includes days with zero turns.
   */
  days: AgentActivityMetricsDay[];
  /**
   * Combined groups beyond the limit.
   */
  other?: boolean;
  /**
   * Outlet ID for an outlet group.
   */
  outlet_id?: string;
  /**
   * Pinned staff ID for a staff group.
   */
  staff_id?: string;
  /**
   * Status totals over the period.
   */
  totals: AgentActivityCounts;
  /**
   * The selected grouping ID is absent.
   */
  unassigned?: boolean;
}

export interface AgentActivityMetricsPeriod {
  /**
   * Inclusive local start date.
   */
  from: string;
  /**
   * Effective IANA time zone.
   */
  time_zone: string;
  /**
   * Exclusive local end date.
   */
  to: string;
}

export interface AgentActivityMetricsScope {
  /**
   * The caller's outlet reach for this read.
   */
  outlets: "all" | "restricted" | (string & {});
}

export type AgentActivityOutcome = "admitted" | "blocked" | "cancelled" | "completed" | "failed" | "handoff" | "in_progress" | "superseded" | (string & {});

export type AgentActivityOutcomeParam = "admitted" | "blocked" | "cancelled" | "completed" | "failed" | "handoff" | "in_progress" | "superseded";

/**
 * Source of the agent session, such as a chat.
 */
export interface AgentActivitySource {
  /**
   * Identifier of the channel.
   */
  channel_id?: string;
  /**
   * Identifier of the chat.
   */
  chat_id?: string;
  /**
   * Session source category.
   */
  kind: AgentSessionSourceKind;
  /**
   * Reference supplied by the producer.
   */
  ref?: string;
  /**
   * Identifier of the AI staff.
   */
  staff_id?: string;
}

export interface AgentAuthority {
  /**
   * Channel.
   */
  channel?: string;
  /**
   * Identifier of the channel.
   */
  channel_id?: string;
  /**
   * Identifier of the chat.
   */
  chat_id?: string;
  /**
   * Identifier of the contact.
   */
  contact_id?: string;
  /**
   * Language and region of the interaction.
   */
  locale?: string;
}

export interface AgentBinding {
  /**
   * Brief of the agent definition.
   */
  agent: AgentBrief;
  /**
   * Key of the agent definition.
   */
  agent_key: string;
  /**
   * Configured binding limits and output pipes and capability switches.
   */
  config_view: AgentBindingConfiguration;
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * Identifier of the create by user.
   */
  create_by_user_id?: string;
  /**
   * Effective scheduling and cancellation policy for follow-ups.
   */
  effective_follow_ups: EffectiveFollowUps;
  /**
   * Effective maximum number of messages in a reply.
   */
  effective_max_reply_messages: number;
  /**
   * Agent binding identifier.
   */
  id: string;
  /**
   * Whether this configuration is enabled.
   */
  is_enabled: boolean;
  /**
   * Identifier of the organization.
   */
  organization_id: string;
  /**
   * Identifier of the outlet.
   */
  outlet_id?: string;
  /**
   * Trigger.
   */
  trigger: AgentTrigger;
  /**
   * Last update time in UTC.
   */
  update_at: string;
}

export interface AgentBindingBrief {
  /**
   * Key of the agent definition.
   */
  agent_key?: string;
  /**
   * Agent binding brief identifier.
   */
  id: string;
  /**
   * Whether this configuration is enabled.
   */
  is_enabled: boolean;
  /**
   * Trigger.
   */
  trigger?: AgentTrigger;
}

export interface AgentBindingCapabilitySwitch {
  /**
   * Whether the capability is enabled.
   */
  is_enabled: boolean;
  /**
   * Capability key.
   */
  name: string;
}

export interface AgentBindingConfiguration {
  /**
   * Configured capability switches.
   */
  capabilities?: AgentBindingConfiguredCapability[];
  /**
   * Maximum live turns per organization-local calendar day (default Asia/Kuala_Lumpur).
   * Omitted when no binding override is configured.
   */
  daily_turn_budget?: number;
  /**
   * Maximum reply messages per turn. Omitted when the binding uses the default.
   */
  max_reply_messages?: number;
  /**
   * Output pipe selections grouped by runtime profile.
   */
  output_pipes?: AgentBindingProfilePipes[];
}

export interface AgentBindingConfiguredCapability {
  /**
   * Whether this configuration is enabled.
   */
  is_enabled: boolean;
  /**
   * Key.
   */
  key: string;
}

export interface AgentBindingEffectiveConfig {
  /**
   * Binding and current switch values.
   */
  binding: AgentBindingPublic;
  /**
   * Selected live or draft configuration.
   */
  config_ref: AgentEffectiveConfigRef;
  /**
   * Version used to resolve the effective configuration.
   */
  definition_version: string;
  /**
   * Selected instruction revisions by scope.
   */
  instruction_revisions: InstructionRevisionPin[];
  /**
   * Titles of the agent definition’s fixed rules.
   */
  invariants: AgentEffectiveConfigInvariants;
  /**
   * Active instruction sections in the order they apply.
   */
  sections: AgentEffectiveConfigSection[];
  /**
   * Descriptors of effective system skills.
   */
  system_skills: AgentEffectiveConfigSystemSkill[];
  /**
   * Effective tenant skills with their bodies.
   */
  tenant_skills: AgentEffectiveConfigTenantSkill[];
}

export interface AgentBindingProfilePipes {
  /**
   * Names of the output pipes in execution order.
   */
  pipes: string[];
  /**
   * Profile.
   */
  profile: AgentProfile;
}

export interface AgentBindingPublic {
  /**
   * Agent definition key.
   */
  agent_key: string;
  /**
   * Effective capability switches.
   */
  capabilities: AgentBindingCapabilitySwitch[];
  /**
   * Binding identifier.
   */
  id: string;
  /**
   * Whether the binding can admit new runs.
   */
  is_enabled: boolean;
  /**
   * Outlet configured on the binding.
   */
  outlet_id?: string;
  /**
   * AI staff holding duty on the binding.
   */
  staff_id?: string;
  /**
   * Trigger handled by the binding.
   */
  trigger: AgentTrigger;
}

/**
 * Identifies an agent definition by key and version. The display name,
 * when included, is the current name of the agent.
 */
export interface AgentBrief {
  /**
   * Key.
   */
  key?: string;
  /**
   * Version.
   */
  version?: string;
}

export interface AgentChangesetBase {
  /**
   * Identifier of the pinned revision.
   */
  revision_id: string | null;
  /**
   * Current lifecycle state.
   */
  state: AgentChangesetTargetState;
}

export type AgentChangesetItemKind = "instruction" | "knowledge_entry" | "skill" | (string & {});

export type AgentChangesetItemKindParam = "instruction" | "knowledge_entry" | "skill";

export type AgentChangesetItemOp = "disable" | "remove" | "upsert" | (string & {});

export type AgentChangesetItemOpParam = "disable" | "remove" | "upsert";

export type AgentChangesetOrigin = "explicit" | "rollback" | (string & {});

export interface AgentChangesetSkillContent {
  /**
   * Tenant-authored text.
   */
  body?: string;
  /**
   * Short tenant-authored summary.
   */
  description?: string;
  /**
   * Human-readable draft title.
   */
  title?: string;
}

export type AgentChangesetState = "discarded" | "open" | "publish_failed" | "published" | "publishing" | (string & {});

export interface AgentChangesetTarget {
  /**
   * Agent definition key for agent scope.
   */
  agent_key?: string;
  /**
   * Knowledge entry identifier.
   */
  entry_id?: string;
  /**
   * Name of the skill.
   */
  name?: string;
  /**
   * Scope of the configuration layer.
   */
  scope?: AgentLayerScope;
  /**
   * Existing skill identifier when editing a live skill.
   */
  skill_id?: string;
  /**
   * Staff identifier for staff scope.
   */
  staff_id?: string;
}

export type AgentChangesetTargetState = "absent" | "disabled" | "revision" | "unpublished" | (string & {});

export interface AgentCredits {
  /**
   * Total settled AI credits as a decimal string.
   */
  amount: string;
  /**
   * Completeness of credit settlement.
   */
  coverage: CreditCoverage;
  /**
   * Status.
   */
  status: CreditStatus;
  /**
   * Inference categories with incomplete settlement.
   */
  uncovered: InferenceCategory[];
}

export interface AgentEffectiveConfigInvariants {
  /**
   * Number of fixed rules in the agent definition.
   */
  count: number;
  /**
   * Titles of the agent definition’s fixed rules.
   */
  titles: string[];
}

export interface AgentEffectiveConfigRef {
  /**
   * Selected changeset identifier.
   */
  changeset_id?: string;
  /**
   * Selected changeset revision.
   */
  changeset_revision?: number;
  /**
   * Configuration source.
   */
  kind: "changeset" | "live" | (string & {});
}

export interface AgentEffectiveConfigSection {
  /**
   * Effective text of the section.
   */
  body: string;
  /**
   * Whether a tenant layer may replace the section.
   */
  is_overridable: boolean;
  /**
   * Override key of the instruction section.
   */
  key: string;
  /**
   * Source revision number. Absent for bundle defaults.
   */
  revision_number?: number;
  /**
   * Layer that supplied the winning section.
   */
  source: SectionSource;
  /**
   * Heading of the instruction section.
   */
  title: string;
}

export interface AgentEffectiveConfigSystemSkill {
  /**
   * Short description of when the skill applies.
   */
  description: string;
  /**
   * Name used to load the skill.
   */
  name: string;
  /**
   * Display title of the skill.
   */
  title: string;
}

export interface AgentEffectiveConfigTenantSkill {
  /**
   * Tenant-authored skill text.
   */
  body: string;
  /**
   * Short description of when the skill applies.
   */
  description: string;
  /**
   * Name used to load the skill.
   */
  name: string;
  /**
   * Revision number of the tenant skill.
   */
  revision_number: number;
  /**
   * Layer that supplied the skill.
   */
  source: SkillSource;
  /**
   * Display title of the skill.
   */
  title: string;
}

/**
 * An agent run. Task information is included for runs associated with a task.
 * A task revision of 0 is valid.
 */
export interface AgentExecution {
  /**
   * Brief of the agent definition.
   */
  agent: AgentBrief;
  /**
   * Key of the agent definition.
   */
  agent_key: string;
  /**
   * Version of the agent definition used by the run.
   */
  agent_version: string;
  /**
   * Attempt.
   */
  attempt?: number;
  /**
   * Business resource references bound at run admission.
   */
  authority?: AgentAuthority;
  /**
   * Brief of the binding used by the run.
   */
  binding?: AgentBindingBrief;
  /**
   * Identifier of the binding.
   */
  binding_id?: string;
  /**
   * Cancel reason.
   */
  cancel_reason?: string;
  /**
   * Time the run closed in UTC.
   */
  closed_at?: string;
  /**
   * Context for the run.
   */
  context?: ExecutionContextDocOutput;
  /**
   * Control is the operator pause switch. It gates only an open run (see
   * status); a closed run keeps its last value, which says nothing about
   * whether it is running.
   */
  control: AgentExecutionControl;
  /**
   * Control reason.
   */
  control_reason?: string;
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * Credit settlement totals and coverage.
   */
  credits: AgentCredits;
  /**
   * Fingerprint of the agent definition used for this run.
   */
  definition_hash: string;
  /**
   * Reason processing ended.
   */
  finish_reason?: string;
  /**
   * Agent execution identifier.
   */
  id: string;
  /**
   * Initiated by.
   */
  initiated_by: AgentInitiator;
  /**
   * Kind.
   */
  kind: AgentExecutionKind;
  /**
   * Latest turn when requested.
   */
  last_turn?: AgentTurn;
  /**
   * Time the most recent turn was admitted in UTC.
   */
  last_turn_at?: string;
  /**
   * Loaded tools.
   */
  loaded_tools: string[];
  /**
   * Identifier of the organization.
   */
  organization_id: string;
  /**
   * Identifier of the outlet.
   */
  outlet_id?: string;
  /**
   * Pause reason.
   */
  pause_reason?: string;
  /**
   * Profile.
   */
  profile: AgentProfile;
  /**
   * Revision.
   */
  revision: number;
  /**
   * Identifier of the session.
   */
  session_id: string;
  /**
   * Source that opened the conversation.
   */
  source: AgentActivitySource;
  /**
   * Status.
   */
  status: AgentExecutionStatus;
  /**
   * Run subject and its display label.
   */
  subject: AgentExecutionSubject;
  /**
   * Identifier of the task.
   */
  task_id?: string;
  /**
   * Task revision.
   */
  task_revision?: number;
  /**
   * Time the run text was deleted in UTC.
   */
  text_deleted_at?: string;
  /**
   * Trigger.
   */
  trigger: AgentTrigger;
  /**
   * Number of admitted turns.
   */
  turn_count: number;
  /**
   * Last update time in UTC.
   */
  update_at: string;
  /**
   * Token and call usage counters.
   */
  usage: AgentUsage;
}

/**
 * Summary of an agent run. The subject label may be limited by
 * the caller’s content access.
 */
export interface AgentExecutionBrief {
  /**
   * Key of the agent definition.
   */
  agent_key?: string;
  /**
   * Version of the agent definition used by the run.
   */
  agent_version?: string;
  /**
   * Agent execution brief identifier.
   */
  id: string;
  /**
   * Identifier of the outlet.
   */
  outlet_id?: string;
  /**
   * Status.
   */
  status?: AgentExecutionStatus;
  /**
   * Display label of the run subject.
   */
  subject_label?: string;
}

export type AgentExecutionConfigKind = "changeset" | "live" | (string & {});

export type AgentExecutionConfigKindParam = "changeset" | "live";

/**
 * Whether an operator has allowed the run to continue or paused it.
 */
export type AgentExecutionControl = "paused" | "running" | (string & {});

/**
 * Distinguishes a live run, an evaluation replay, and a simulation.
 * A simulation does not deliver output to customers.
 */
export type AgentExecutionKind = "eval" | "live" | "simulation" | (string & {});

/**
 * Distinguishes a live run, an evaluation replay, and a simulation.
 * A simulation does not deliver output to customers.
 */
export type AgentExecutionKindParam = "eval" | "live" | "simulation";

export type AgentExecutionScenarioKind = "inline";

/**
 * Current state of the run. Completed, cancelled, and failed runs
 * are terminal.
 */
export type AgentExecutionStatus = "active" | "awaiting_approval" | "cancelled" | "completed" | "failed" | "needs_reconciliation" | (string & {});

/**
 * Current state of the run. Completed, cancelled, and failed runs
 * are terminal.
 */
export type AgentExecutionStatusParam = "active" | "awaiting_approval" | "cancelled" | "completed" | "failed" | "needs_reconciliation";

export interface AgentExecutionSubject {
  /**
   * Kind.
   */
  kind: string;
  /**
   * Label.
   */
  label: string;
}

export interface AgentGuardrailAttempt {
  /**
   * Elapsed time in milliseconds.
   */
  latency_ms: number;
  /**
   * Method.
   */
  method: AgentGuardrailAttemptMethod;
  /**
   * Identifier of the request.
   */
  request_id?: string;
  /**
   * Status.
   */
  status: AgentGuardrailAttemptStatus;
  /**
   * Token and call usage counters.
   */
  usage?: AgentUsage;
}

export type AgentGuardrailAttemptMethod = "assistant" | "evaluation" | (string & {});

export type AgentGuardrailAttemptStatus = "allow" | "block" | "canceled" | "invalid_response" | "refused" | "timeout" | "unavailable" | "uncertain" | "unsupported" | (string & {});

/**
 * Reason a conversation was handed to staff and any associated safety
 * check. The reason text may be limited by the caller’s access.
 */
export interface AgentHandoff {
  /**
   * Cause.
   */
  cause: HandoffCause;
  /**
   * Reason processing ended.
   */
  finish_reason: string;
  /**
   * Guardrail.
   */
  guardrail?: HandoffGuardrail;
  /**
   * Marks the output's one text part as the holding line
   * the customer was sent.
   */
  holding_source?: HoldingSource;
  /**
   * Reason.
   */
  reason?: string;
}

export interface AgentInitiator {
  /**
   * Kind.
   */
  kind: AgentInitiatorKind;
}

/**
 * Who or what started the run.
 */
export type AgentInitiatorKind = "system" | "trigger" | "user" | (string & {});

/**
 * What started the turn: a message, schedule, event, or API request.
 */
export type AgentInputKind = "api" | "event" | "message" | "schedule" | (string & {});

/**
 * Instructions written by the organization for all agents, one agent,
 * or one AI staff member. Before the first save, revision number is 0
 * and the list of sections is empty.
 */
export interface AgentInstruction {
  agent_key?: string;
  content_hash?: string;
  create_at?: string;
  create_by_user_id?: string;
  /**
   * Instruction document ID. Omitted before the document is first saved.
   */
  id?: string;
  number: number;
  organization_id?: string;
  revision_id: string | null;
  scope: AgentLayerScope;
  sections?: AgentInstructionSectionOutput[];
  /**
   * The staff member a staff handbook belongs to. Organization-wide and
   * per-user briefs are operator (system-tier) briefs.
   */
  staff?: AiStaffBrief;
  staff_id?: string;
  update_at?: string;
}

/**
 * Named section of organization-written instructions.
 */
export interface AgentInstructionSection {
  /**
   * Tenant-authored text. Empty when disabled.
   */
  body?: string;
  /**
   * Switches off the inherited section with this key. The body must be empty.
   */
  is_disabled?: boolean;
  /**
   * Stable section key.
   */
  key?: string;
  /**
   * Human-readable draft title.
   */
  title?: string;
}

/**
 * Named section of organization-written instructions.
 */
export interface AgentInstructionSectionOutput {
  /**
   * Tenant-authored text. Empty when disabled.
   */
  body: string;
  /**
   * Switches off the inherited section with this key. The body must be empty.
   */
  is_disabled?: boolean;
  /**
   * Stable section key.
   */
  key: string;
  /**
   * Human-readable draft title.
   */
  title: string;
}

export interface AgentJSONPayload {
  /**
   * Byte length of the original JSON document.
   */
  bytes: number;
  /**
   * Whether some content was withheld to fit the response budget.
   */
  is_truncated: boolean;
  /**
   * Complete JSON text when available.
   */
  json: string;
}

/**
 * Where instructions or skills apply: the organization, one agent,
 * or one AI staff member.
 */
export type AgentLayerScope = "agent" | "organization" | "staff" | (string & {});

/**
 * Where instructions or skills apply: the organization, one agent,
 * or one AI staff member.
 */
export type AgentLayerScopeParam = "agent" | "organization" | "staff";

/**
 * An organization’s custom skill or its setting to disable an inherited skill.
 */
export interface AgentLayerSkill {
  agent_key?: string;
  body?: string;
  content_hash?: string;
  create_at: string;
  create_by_user_id?: string;
  description?: string;
  id: string;
  kind: AgentSkillKind;
  name?: string;
  number: number;
  organization_id: string;
  revision_id: string | null;
  scope: AgentLayerScope;
  /**
   * The staff member a staff-scoped skill belongs to. Organization-wide and
   * per-user briefs are operator (system-tier) briefs.
   */
  staff?: AiStaffBrief;
  staff_id?: string;
  title?: string;
  update_at: string;
}

/**
 * Information about the policy check, when the caller can review it.
 */
export interface AgentPolicyConflictDetails {
  /**
   * Identifier of the policy check.
   */
  policy_check_id?: string;
  /**
   * Highest severity found by the policy check.
   */
  severity?: AgentPolicySeverity;
  /**
   * Kind of document checked.
   */
  subject_kind?: AgentPolicySubjectKind;
}

/**
 * Severity of a policy finding. A check reports none when it found no issues.
 */
export type AgentPolicySeverity = "high" | "low" | "medium" | "none" | (string & {});

/**
 * Type of content reviewed by the policy check.
 */
export type AgentPolicySubjectKind = "agent_instructions" | "knowledge_document" | "organization_instructions" | "skill" | "staff_handbook" | (string & {});

/**
 * Validation problems in the submitted configuration. Each entry identifies
 * the affected field and describes the problem.
 */
export interface AgentProblemsDetails {
  /**
   * Field validation problems.
   */
  problems: string[];
}

/**
 * Profile that determines which tools are available to the run.
 */
export type AgentProfile = "customer" | "operator" | (string & {});

export interface AgentSession {
  /**
   * Activity and Memory are set by the session list and fetch routes;
   * Memory only for the system tier.
   */
  activity?: AgentSessionActivity;
  /**
   * Brief of the agent definition.
   */
  agent?: AgentBrief;
  /**
   * Key of the agent definition.
   */
  agent_key: string;
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * Agent session identifier.
   */
  id: string;
  /**
   * Kind.
   */
  kind: AgentExecutionKind;
  /**
   * Time of the most recent turn. Omitted if no turn has started.
   */
  last_activity_at?: string;
  /**
   * Identifier of the organization.
   */
  organization_id: string;
  /**
   * Identifier of the outlet.
   */
  outlet_id?: string;
  /**
   * Profile.
   */
  profile: AgentProfile;
  /**
   * Source that opened the conversation.
   */
  source: AgentActivitySource;
  /**
   * AI staff named by the session source.
   */
  source_staff?: AiStaffBrief;
}

/**
 * Summary of the runs in the session.
 */
export interface AgentSessionActivity {
  /**
   * Distinct contact IDs associated with the session’s runs.
   */
  contact_ids: string[];
  /**
   * Number of runs in the session.
   */
  execution_count: number;
  /**
   * Version used by the newest run in the session.
   */
  latest_agent_version?: string;
  /**
   * Identifier of the latest binding.
   */
  latest_binding_id?: string;
  /**
   * The latest run by creation; absent when the session has no run.
   */
  latest_execution_id?: string;
  /**
   * Number of open runs in the session.
   */
  open_execution_count: number;
  /**
   * Number of admitted turns.
   */
  turn_count: number;
}

/**
 * How the session originated. Legacy indicates an unknown origin
 * for an older session.
 */
export type AgentSessionSourceKind = "external" | "legacy" | "manual" | "messaging_chat" | "staff_lessons" | "staff_tuning" | (string & {});

/**
 * How the session originated. Legacy indicates an unknown origin
 * for an older session.
 */
export type AgentSessionSourceKindParam = "external" | "legacy" | "manual" | "messaging_chat" | "staff_lessons" | "staff_tuning";

/**
 * Whether the tool call reads data, writes data, or has neither effect.
 */
export type AgentSideEffect = "none" | "read" | "write" | (string & {});

/**
 * Whether the entry defines a custom skill or disables an inherited skill.
 */
export type AgentSkillKind = "custom" | "disable" | (string & {});

/**
 * The reserved system skill name. The agent key is omitted for
 * organization-wide skills.
 */
export interface AgentSkillNameReservedDetails {
  /**
   * Agent definition key for agent scope.
   */
  agent_key?: string;
  /**
   * Name of the skill.
   */
  name: string;
}

export interface AgentSpeakerPresentation {
  /**
   * Language and region of the interaction.
   */
  locale?: string;
  /**
   * Name.
   */
  name?: string;
  /**
   * Title.
   */
  title?: string;
}

/**
 * An AI staff member’s identity and organization-managed profile.
 */
export interface AgentStaff {
  agent: AgentBrief;
  agent_key: string;
  avatar_file_id: string | null;
  create_at: string;
  display_name?: string;
  duty_binding?: AgentBindingBrief;
  duty_binding_id: string | null;
  /**
   * Outlet of the assigned duty binding if outlet-scoped.
   */
  duty_outlet_id?: string;
  handbook: AgentStaffHandbook;
  id: string;
  /**
   * Localized display names keyed by BCP 47 language tag. Omitted when unset.
   */
  localized_names?: Record<string, string>;
  /**
   * Whether the staff member is assigned to an enabled binding.
   */
  on_duty: boolean;
  /**
   * Whether an outlet-specific assignment takes precedence over this
   * staff member’s organization-wide assignment for the same agent.
   */
  on_duty_not_selected: boolean;
  organization_id: string;
  /**
   * Persona is the deprecated name of Handbook and carries the same value.
   */
  persona: AgentStaffPersona;
  title?: string;
  update_at: string;
}

/**
 * Current revision of the AI staff member’s handbook.
 */
export interface AgentStaffHandbook {
  content_hash?: string;
  number: number;
  revision_id: string | null;
  sections?: AgentInstructionSectionOutput[];
}

/**
 * Current staff handbook revision, returned by older persona endpoints.
 */
export interface AgentStaffPersona {
  content_hash?: string;
  number: number;
  revision_id: string | null;
  sections?: AgentStaffPersonaSectionOutput[];
}

/**
 * Section of an AI staff handbook, returned by older persona endpoints.
 */
export interface AgentStaffPersonaSectionOutput {
  body: string;
  key: string;
  title: string;
}

export interface AgentStep {
  /**
   * Approval.
   */
  approval?: AgentStepApproval;
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * Credit settlement totals and coverage.
   */
  credits: AgentCredits;
  /**
   * Step content prepared for tenant display.
   */
  display?: AgentStepDisplay;
  /**
   * Failure category from a fixed set of codes. Free-form error text is visible only to system operators.
   */
  error_code?: string;
  /**
   * Execution is populated on the step detail; a nested list already sits under
   * its run.
   */
  execution?: AgentExecutionBrief;
  /**
   * Identifier of the execution.
   */
  execution_id: string;
  /**
   * Time processing ended in UTC.
   */
  finished_at?: string;
  /**
   * Guardrail.
   */
  guardrail?: AgentStepGuardrail;
  /**
   * Agent step identifier.
   */
  id: string;
  /**
   * Redacted explanation of why the tool was called.
   */
  intent?: string;
  /**
   * Digest of the recorded step intent.
   */
  intent_hash?: string;
  /**
   * Whether the call stated the intent it was asked for
   * (metadata); absent on a step recorded before it existed.
   */
  intent_state?: IntentState;
  /**
   * Tool result withheld by reader permissions.
   */
  is_result_withheld?: boolean;
  /**
   * Whether the result came from a simulated tool call.
   */
  is_simulated?: boolean;
  /**
   * Whether some content was withheld to fit the response budget.
   */
  is_truncated?: boolean;
  /**
   * Kind.
   */
  kind: AgentStepKind;
  /**
   * Knowledge search trace.
   */
  knowledge_search_trace?: KnowledgeSearchTrace;
  /**
   * Elapsed time in milliseconds.
   */
  latency_ms?: number;
  /**
   * Model call.
   */
  model_call?: AgentStepModelCall;
  /**
   * Name.
   */
  name: string;
  /**
   * Identifier of the organization.
   */
  organization_id: string;
  /**
   * Identifier of the parent step.
   */
  parent_step_id?: string;
  /**
   * Resolution.
   */
  resolution?: AgentStepResolution;
  /**
   * Run revision observed when the step was admitted.
   */
  revision_observed?: number;
  /**
   * Sequence number within the parent resource.
   */
  seq: number;
  /**
   * Side effect.
   */
  side_effect: AgentSideEffect;
  /**
   * AI staff pinned to the turn.
   */
  staff?: AiStaffBrief;
  /**
   * Identifier of the AI staff member assigned to this turn, if any.
   */
  staff_id?: string;
  /**
   * Time processing began in UTC.
   */
  started_at?: string;
  /**
   * Status.
   */
  status: AgentStepStatus;
  /**
   * Agent turn resource.
   */
  turn?: AgentTurnBrief;
  /**
   * Identifier of the turn.
   */
  turn_id: string;
  /**
   * Token and call usage counters.
   */
  usage?: AgentUsage;
}

export interface AgentStepApproval {
  /**
   * Time the approval decision was recorded in UTC.
   */
  decided_at?: string;
  /**
   * Identifier of the decided by user.
   */
  decided_by_user_id?: string;
  /**
   * Decision is omitted for pending approvals and when the stored outcome is unavailable.
   */
  decision?: ApprovalDecision;
  /**
   * Time that approval expires in UTC.
   */
  expires_at?: string;
  /**
   * Note.
   */
  note?: string;
}

export interface AgentStepDisplay {
  /**
   * Input media processing results for the turn.
   */
  media?: AgentStepMediaPart[];
  /**
   * Model.
   */
  model?: AgentStepModelDisplay;
  /**
   * Tool.
   */
  tool?: AgentStepToolDisplay;
}

export interface AgentStepGuardrail {
  /**
   * Number of attempts or the recorded guardrail attempts in order.
   */
  attempts?: AgentGuardrailAttempt[];
  /**
   * Guardrail categories reported by the checker.
   */
  categories?: string[];
  /**
   * Guardrail checker that produced the verdict.
   */
  checker: string;
  /**
   * Reason code.
   */
  reason_code?: string;
  /**
   * Point at which the safety check ran.
   */
  stage: string;
  /**
   * Guardrail outcome when content is accessible.
   */
  verdict: string;
}

/**
 * Type of activity recorded for the step, such as a model call,
 * tool call, safety check, or handoff.
 */
export type AgentStepKind = "dispatch" | "guardrail" | "handoff" | "model_aux" | "model_call" | "note" | "skill_load" | "tool_call" | "tool_load" | (string & {});

export interface AgentStepMediaPart {
  /**
   * Failure category if the reader could not process the file.
   */
  failure?: InputMediaFailure;
  /**
   * Reference to the input file.
   */
  file_ref?: string;
  /**
   * Zero-based index in the turn input parts.
   */
  index: number;
  /**
   * Requests that produced this reading.
   */
  inference_request_ids?: string[];
  /**
   * Whether the media interpretation is available for later use.
   */
  is_stored: boolean;
  /**
   * Version of the available media interpretation.
   */
  revision_seq?: number;
  /**
   * Identifier of the available transcript.
   */
  transcript_id?: string;
}

/**
 * Summary of a model request.
 */
export interface AgentStepModelCall {
  /**
   * Number of attempts or the recorded guardrail attempts in order.
   */
  attempts: number;
  /**
   * Reason processing ended.
   */
  finish_reason?: string;
  /**
   * Identifier of the request.
   */
  request_id?: string;
  /**
   * Time the model request was sent in UTC.
   */
  sent_at?: string;
  /**
   * Names of the offered tools, visible only to system operators.
   */
  tools: string[];
}

export interface AgentStepModelDisplay {
  /**
   * Whether some content was withheld to fit the response budget.
   */
  is_truncated?: boolean;
  /**
   * Model request details available to the caller.
   */
  request?: AgentStepModelRequest;
  /**
   * Display-safe model reply and usage.
   */
  response?: AgentStepModelResponse;
}

export interface AgentStepModelMessage {
  /**
   * Whether the original message was replaced by a placeholder.
   */
  is_redacted?: boolean;
  /**
   * Kind.
   */
  kind?: string;
  /**
   * Role.
   */
  role: string;
  /**
   * Identifier of the step.
   */
  step_id?: string;
  /**
   * Text.
   */
  text?: string;
  /**
   * Reference to the tool call associated with this message.
   */
  tool_call_ref?: string;
}

export interface AgentStepModelRequest {
  /**
   * Messages in delivery or request order.
   */
  messages: AgentStepModelMessage[];
}

export interface AgentStepModelResponse {
  /**
   * Reason processing ended.
   */
  finish_reason?: string;
  /**
   * Assistant text extracted from the model response.
   */
  message: string;
  /**
   * Token and call usage counters.
   */
  usage?: TokenUsage;
}

export interface AgentStepResolution {
  /**
   * Downstream ref.
   */
  downstream_ref?: string;
  /**
   * Note.
   */
  note?: string;
  /**
   * Outcome.
   */
  outcome: string;
  /**
   * Time reconciliation was recorded in UTC.
   */
  resolved_at?: string;
  /**
   * Identifier of the resolved by user.
   */
  resolved_by_user_id?: string;
}

/**
 * Current state of the step, including whether it needs approval
 * or its outcome is still unknown.
 */
export type AgentStepStatus = "approved" | "awaiting_approval" | "completed" | "dispatching" | "failed" | "intended" | "outcome_unknown" | "rejected" | "resolved" | "running" | "stale" | "waiting_operation" | (string & {});

export interface AgentStepToolDisplay {
  /**
   * Display-filtered tool arguments as JSON text.
   */
  arguments?: AgentJSONPayload;
  /**
   * Error code.
   */
  error_code?: string;
  /**
   * Search text used by the step.
   */
  query?: string;
  /**
   * Display-filtered tool result as JSON text.
   */
  result?: AgentJSONPayload;
}

export interface AgentTraceKnowledge {
  /**
   * Effective search parameters.
   */
  params?: KnowledgeSearchParams;
  /**
   * Search text used by the step.
   */
  query?: string;
  /**
   * Number of top matches returned by the search.
   */
  top_hit_count?: number;
}

export interface AgentTraceSelectedTurn {
  /**
   * Steps in sequence within the selected page or turn.
   */
  steps: ListPageAgentTraceStep;
  /**
   * Agent turn resource.
   */
  turn: AgentTraceTurnDetail;
}

export interface AgentTraceStep {
  /**
   * Credit settlement totals and coverage.
   */
  credits?: AgentCredits;
  /**
   * Error code.
   */
  error_code?: string;
  /**
   * Time processing ended in UTC.
   */
  finished_at?: string;
  /**
   * Agent trace step identifier.
   */
  id: string;
  /**
   * Intent is the redacted text of the call's stated reason (content).
   */
  intent?: string;
  /**
   * Whether the call stated its intent (metadata).
   */
  intent_state?: IntentState;
  /**
   * Tool result withheld by reader permissions.
   */
  is_result_withheld?: boolean;
  /**
   * Kind.
   */
  kind: AgentStepKind;
  /**
   * Knowledge.
   */
  knowledge?: AgentTraceKnowledge;
  /**
   * Elapsed time in milliseconds.
   */
  latency_ms?: number;
  /**
   * Name.
   */
  name: string;
  /**
   * Sequence number within the parent resource.
   */
  seq: number;
  /**
   * Side effect.
   */
  side_effect?: AgentSideEffect;
  /**
   * Identifier of the staff.
   */
  staff_id?: string;
  /**
   * Time processing began in UTC.
   */
  started_at?: string;
  /**
   * Status.
   */
  status: AgentStepStatus;
  /**
   * Identifier of the turn.
   */
  turn_id: string;
}

export interface AgentTraceTotals {
  /**
   * Guardrail blocks.
   */
  guardrail_blocks: number;
  /**
   * Number of model calls.
   */
  model_calls: number;
  /**
   * Number of recorded steps across the execution.
   */
  steps: number;
  /**
   * Number of tool calls.
   */
  tool_calls: number;
  /**
   * Number of admitted turns across the execution.
   */
  turns: number;
  /**
   * Token and call usage counters.
   */
  usage: AgentUsage;
}

export interface AgentTraceTurn {
  /**
   * Whether the embedded step list omits additional steps.
   */
  has_truncated_steps: boolean;
  /**
   * Steps in sequence within the selected page or turn.
   */
  steps?: AgentTraceStep[];
  /**
   * Agent turn resource.
   */
  turn: AgentTraceTurnDetail;
}

export interface AgentTraceTurnDetail {
  /**
   * Number of attempts or the recorded guardrail attempts in order.
   */
  attempts: number;
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * Credit settlement totals and coverage.
   */
  credits?: AgentCredits;
  /**
   * Fingerprint of the agent definition used for this run.
   */
  definition_hash: string;
  /**
   * Execution is populated on the turn detail; a nested list already sits under
   * its run.
   */
  execution?: AgentExecutionBrief;
  /**
   * Identifier of the execution.
   */
  execution_id: string;
  /**
   * Reason processing ended.
   */
  finish_reason?: string;
  /**
   * Time processing ended in UTC.
   */
  finished_at?: string;
  /**
   * Handoff is the typed handoff of a handoff output, visible with turn content.
   */
  handoff?: AgentHandoff;
  /**
   * Agent turn identifier.
   */
  id: string;
  /**
   * Caller-provided retry key for the turn.
   */
  idempotency_key?: string;
  /**
   * Input is the turn's part input; for a chat turn, the part view of
   * Chat's current envelopes.
   */
  input?: AgentTurnInput;
  /**
   * Input kind.
   */
  input_kind: AgentInputKind;
  /**
   * Instruction revisions used for the turn.
   */
  instruction_revisions?: TurnInstructionRevision[];
  /**
   * Whether replacement by a newer turn was requested.
   */
  is_supersede_requested: boolean;
  /**
   * Elapsed time in milliseconds.
   */
  latency_ms?: number;
  /**
   * Identifier of the organization.
   */
  organization_id: string;
  /**
   * Output.
   */
  output?: TurnOutput;
  /**
   * Number of times processing resumed after an unexpected interruption.
   */
  recoveries: number;
  /**
   * Sequence number within the parent resource.
   */
  seq: number;
  /**
   * Organization skill revisions used for the turn.
   */
  skill_revisions?: TurnSkillRevision[];
  /**
   * Message revisions that contributed to this turn.
   */
  source_messages: AgentTurnSourceMessage[];
  /**
   * Speaker name and locale captured at admission.
   */
  speaker_presentation?: AgentSpeakerPresentation;
  /**
   * Time processing began in UTC.
   */
  started_at?: string;
  /**
   * Status.
   */
  status: AgentTurnStatus;
  /**
   * Number of recorded steps.
   */
  step_count: number;
  /**
   * Identifier of the superseded by turn.
   */
  superseded_by_turn_id?: string;
  /**
   * System skills available for the turn.
   */
  system_skill_names?: string[];
  /**
   * Time the run text was deleted in UTC.
   */
  text_deleted_at?: string;
  /**
   * Trigger kind.
   */
  trigger_kind: AgentTrigger;
  /**
   * Token and call usage counters.
   */
  usage: AgentUsage;
  /**
   * UTC time of the turn’s first data-changing action.
   */
  write_started_at?: string;
}

/**
 * Event or request that starts a run for this binding.
 */
export type AgentTrigger = "api" | "messaging.chat.message.received" | "schedule.customer.fired" | (string & {});

export interface AgentTurn {
  /**
   * Number of attempts or the recorded guardrail attempts in order.
   */
  attempts: number;
  /**
   * Creation time in UTC.
   */
  create_at: string;
  /**
   * Credit settlement totals and coverage.
   */
  credits: AgentCredits;
  /**
   * Fingerprint of the agent definition used for this run.
   */
  definition_hash: string;
  /**
   * Execution is populated on the turn detail; a nested list already sits under
   * its run.
   */
  execution?: AgentExecutionBrief;
  /**
   * Identifier of the execution.
   */
  execution_id: string;
  /**
   * Reason processing ended.
   */
  finish_reason?: string;
  /**
   * Time processing ended in UTC.
   */
  finished_at?: string;
  /**
   * Handoff is the typed handoff of a handoff output, visible with turn content.
   */
  handoff?: AgentHandoff;
  /**
   * Agent turn identifier.
   */
  id: string;
  /**
   * Caller-provided retry key for the turn.
   */
  idempotency_key?: string;
  /**
   * Input is the turn's part input; for a chat turn, the part view of
   * Chat's current envelopes.
   */
  input?: AgentTurnInput;
  /**
   * Input kind.
   */
  input_kind: AgentInputKind;
  /**
   * Instruction revisions used for the turn.
   */
  instruction_revisions?: TurnInstructionRevision[];
  /**
   * Whether replacement by a newer turn was requested.
   */
  is_supersede_requested: boolean;
  /**
   * Elapsed time in milliseconds.
   */
  latency_ms?: number;
  /**
   * Identifier of the organization.
   */
  organization_id: string;
  /**
   * Output.
   */
  output?: TurnOutput;
  /**
   * Number of times processing resumed after an unexpected interruption.
   */
  recoveries: number;
  /**
   * Sequence number within the parent resource.
   */
  seq: number;
  /**
   * Organization skill revisions used for the turn.
   */
  skill_revisions?: TurnSkillRevision[];
  /**
   * Message revisions that contributed to this turn.
   */
  source_messages: AgentTurnSourceMessage[];
  /**
   * Speaker name and locale captured at admission.
   */
  speaker_presentation?: AgentSpeakerPresentation;
  /**
   * Time processing began in UTC.
   */
  started_at?: string;
  /**
   * Status.
   */
  status: AgentTurnStatus;
  /**
   * Number of recorded steps.
   */
  step_count: number;
  /**
   * Identifier of the superseded by turn.
   */
  superseded_by_turn_id?: string;
  /**
   * System skills available for the turn.
   */
  system_skill_names?: string[];
  /**
   * Time the run text was deleted in UTC.
   */
  text_deleted_at?: string;
  /**
   * Trigger kind.
   */
  trigger_kind: AgentTrigger;
  /**
   * Token and call usage counters.
   */
  usage: AgentUsage;
  /**
   * UTC time of the turn’s first data-changing action.
   */
  write_started_at?: string;
}

export interface AgentTurnBrief {
  /**
   * Agent turn brief identifier.
   */
  id: string;
  /**
   * Sequence number within the parent resource.
   */
  seq?: number;
  /**
   * Status.
   */
  status?: AgentTurnStatus;
}

export interface AgentTurnInput {
  /**
   * Kind.
   */
  kind: AgentInputKind;
  /**
   * Message parts in their original order.
   */
  parts: AgentTurnPart[];
}

export interface AgentTurnOutputMessage {
  /**
   * Identifier of the message.
   */
  message_id?: string;
  /**
   * Message parts in their original order.
   */
  parts: AgentTurnOutputPart[];
}

export interface AgentTurnOutputPart {
  /**
   * JSON text for a data part.
   */
  data_json?: string;
  /**
   * Identifier of the message content.
   */
  message_content_id?: string;
  /**
   * Media type of the attached file.
   */
  mime_type?: string;
  /**
   * Name.
   */
  name?: string;
  /**
   * Identifier of the storage file.
   */
  storage_file_id?: string;
  /**
   * Text.
   */
  text?: string;
  /**
   * Type.
   */
  type: string;
  /**
   * Failure category for a media part that could not be resolved.
   */
  unresolved?: InputMediaFailure;
}

export interface AgentTurnPart {
  /**
   * JSON text for a data part.
   */
  data_json?: string;
  /**
   * Identifier of the message content.
   */
  message_content_id?: string;
  /**
   * Media type of the attached file.
   */
  mime_type?: string;
  /**
   * Name.
   */
  name?: string;
  /**
   * Identifier of the storage file.
   */
  storage_file_id?: string;
  /**
   * Text.
   */
  text?: string;
  /**
   * Type.
   */
  type: string;
  /**
   * Failure category for a media part that could not be resolved.
   */
  unresolved?: InputMediaFailure;
}

/**
 * Message that contributed to the turn and the specific revision used.
 * The message ID stays the same across revisions.
 */
export interface AgentTurnSourceMessage {
  /**
   * Identifier of the message content.
   */
  message_content_id: string;
  /**
   * Identifier of the message.
   */
  message_id?: string;
}

/**
 * Current state of the turn. Use it to distinguish queued work,
 * work in progress, work that needs attention, and finished work.
 */
export type AgentTurnStatus = "awaiting_approval" | "blocked" | "cancelled" | "completed" | "failed" | "handoff" | "needs_reconciliation" | "queued" | "running" | "superseded" | "suspended" | "waiting_operation" | (string & {});

/**
 * Token and tool call totals for a turn or run.
 */
export interface AgentUsage {
  /**
   * Number of cache read tokens.
   */
  cache_read_tokens: number;
  /**
   * Number of cache write tokens.
   */
  cache_write_tokens?: number;
  /**
   * Number of guardrail calls.
   */
  guardrail_calls?: number;
  /**
   * Number of input tokens.
   */
  input_tokens: number;
  /**
   * Number of model calls.
   */
  model_calls: number;
  /**
   * Number of output tokens.
   */
  output_tokens: number;
  /**
   * Number of reasoning tokens.
   */
  reasoning_tokens: number;
  /**
   * Number of tool calls.
   */
  tool_calls: number;
}

export interface AiStaffBrief {
  /**
   * Display name.
   */
  display_name: string;
  /**
   * ai staff brief identifier.
   */
  id: string;
}

/**
 * Recorded outcome of an approval.
 */
export type ApprovalDecision = "approved" | "expired" | "rejected" | "superseded" | (string & {});

export interface ChangesetItemConflict {
  /**
   * Draft item identifier.
   */
  item_id: string;
  /**
   * Address of the affected configuration.
   */
  target: string;
}

/**
 * Draft items and configuration affected by the changeset conflict.
 */
export interface ChangesetTargetConflict {
  /**
   * Draft items of this changeset.
   */
  items: ChangesetItemConflict[];
  /**
   * Inverse draft ID on rollback drift.
   */
  rollback_changeset_id?: string;
  /**
   * Revision of the inverse changeset.
   */
  rollback_revision?: number;
  /**
   * Lifecycle state of the inverse changeset.
   */
  rollback_state?: AgentChangesetState;
}

/**
 * Client version information for CLIENT_UPGRADE_REQUIRED.
 */
export interface ClientUpgradeRequiredDetails {
  /**
   * The User-Agent product name, such as gatherdeal-cli.
   */
  client: string;
  /**
   * Client version supplied in the request.
   */
  current_version: string;
  /**
   * Earliest supported client version.
   */
  min_version: string;
}

/**
 * Logical operator used to combine filter conditions.
 */
export type Conjunction = "AND" | "OR";

export interface CreateKnowledgeEntryParam {
  /**
   * Audience allowed to use this revision.
   */
  audience: KnowledgeAudienceParam;
  /**
   * Business category used to organize this knowledge.
   */
  category: KnowledgeKindParam;
  /**
   * Typed content of the revision.
   */
  content: KnowledgeContent;
  /**
   * Shared identity of language and outlet variants.
   */
  group_id?: string;
  /**
   * BCP-47 language tag of the entry.
   */
  lang: Language;
  /**
   * Outlet that owns this variant. Omit for organization-wide knowledge.
   */
  outlet_id?: string;
  /**
   * Display title of this revision.
   */
  title: string;
  /**
   * Topic assigned to this revision.
   */
  topic_id?: string | null;
}

export interface CreateKnowledgeTopicParam {
  /**
   * Topic description.
   */
  description?: string;
  /**
   * Linked inventory product.
   */
  inventory_product_id?: string | null;
  /**
   * Lowercase topic slug.
   */
  key: string;
  /**
   * Topic display name.
   */
  name: string;
}

export interface CreatePublishedChangesetParam {
  /**
   * Optional context for the draft.
   */
  note?: string;
  /**
   * Human-readable draft title.
   */
  title: string;
}

export type CreditCoverage = "complete" | "partial" | (string & {});

export type CreditStatus = "estimated" | "not_charged" | "pending" | "settled" | (string & {});

/**
 * Details about why delegated access was refused.
 */
export interface DelegatedAccessDeniedDetails {
  /**
   * Permission keys required for the request when the reason is missing_permissions.
   */
  missing_permissions?: string[];
  reason: DelegatedAccessDenyReason;
}

/**
 * Reason the request was refused when using delegated access.
 */
export type DelegatedAccessDenyReason = "audience_mismatch" | "credential_location" | "effect_not_allowed" | "expansion_not_allowed" | "feature_not_entitled" | "filter_not_allowed" | "impersonation_not_allowed" | "kind_not_allowed" | "missing_permissions" | "organization_key_not_admitted" | "organization_mismatch" | "outlet_not_allowed" | "principal_inactive" | "route_not_allowed" | "target_mismatch" | (string & {});

/**
 * Details about a delegated credential that is no longer active.
 */
export interface DelegatedAccessInactiveDetails {
  reason: DelegatedAccessInactiveReason;
}

/**
 * Why the delegated credential is no longer active.
 */
export type DelegatedAccessInactiveReason = "expired" | "idle" | "revoked" | (string & {});

/**
 * Minimum delegated access contract version the client must support.
 */
export interface DelegatedAccessUnsupportedDetails {
  contract_version: number;
}

export interface DiscardPublishedChangesetParam {
  /**
   * Required current draft revision.
   */
  expected_revision: number;
}

/**
 * Measure used to compare matches. Cosine uses 1 minus cosine similarity. Euclidean uses straight-line distance.
 */
export type DistanceMetric = "cosine" | "dot" | "euclidean" | (string & {});

export interface EffectiveFollowUps {
  /**
   * Whether a customer reply cancels pending follow-ups.
   */
  has_customer_reply_cancellation: boolean;
  /**
   * Maximum scheduled attempts in one follow-up episode.
   */
  max_attempts_per_episode: number;
  /**
   * Maximum pending follow-ups per chat.
   */
  max_pending_per_chat: number;
  /**
   * Allowed send window in the schedule timezone.
   */
  send_window: FollowUpSendWindowOutput | null;
}

export interface ExecutionContextDocOutput {
  /**
   * Channel.
   */
  channel?: string;
  /**
   * Language and region of the interaction.
   */
  locale?: string;
  /**
   * Business code of the acting organization.
   */
  organization_code?: string;
  /**
   * Display names can be empty when unavailable.
   */
  organization_name?: string;
  /**
   * Time zone used for the run. The outlet’s time zone takes precedence
   * over the organization and platform defaults.
   */
  organization_timezone?: string;
  /**
   * Outlet name.
   */
  outlet_name?: string;
}

/**
 * Identifies a feature using <service_code>.<feature_code>.
 */
export type FeatureKey = "agentic.access" | "appointment.access" | "billing.access" | "commission.access" | "crm.access" | "form.access" | "inference.access" | "inventory.access" | "knowledge.access" | "marketing.access" | "messaging.access" | "pages.access" | "pos.access" | "workflow.access" | (string & {});

/**
 * Features the organization’s plan must include to use this operation.
 */
export interface FeatureNotEntitledDetails {
  /**
   * Required feature keys missing from the organization’s plan, in sorted order.
   */
  missing_features: FeatureKey[];
}

export interface FetchPagedAgentTraceOutput {
  /**
   * Agent execution resource.
   */
  execution: AgentExecution;
  /**
   * Totals across the execution regardless of paging.
   */
  execution_totals: AgentTraceTotals;
  /**
   * Whether some content was withheld to fit the response budget.
   */
  is_truncated?: boolean;
  /**
   * Selected turn with a page of its steps.
   */
  selected_turn?: AgentTraceSelectedTurn;
  /**
   * Page of execution turns.
   */
  turns: ListPageAgentTraceTurn;
}

/**
 * Daily interval in the schedule’s local time zone, including the
 * start time and excluding the end time.
 */
export interface FollowUpSendWindowOutput {
  /**
   * Exclusive local end time in HH:MM.
   */
  end: string;
  /**
   * Inclusive local start time in HH:MM.
   */
  start: string;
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
  groups?: Array<Group | null>;
  negated?: boolean;
  quantifier?: Quantifier;
  rules?: Array<Rule | null>;
}

/**
 * Which part of the interaction a safety check evaluated.
 */
export type GuardrailSurface = "history" | "input" | "output" | (string & {});

/**
 * Why the conversation was handed to staff.
 */
export type HandoffCause = "agent_requested" | "guardrail_history" | "guardrail_input" | "guardrail_output" | "guardrail_scope" | "limit_exceeded" | "model_call_interrupted" | "runtime_error" | (string & {});

/**
 * Details of a handoff to staff, including its cause and any associated
 * safety check.
 */
export interface HandoffDetails {
  /**
   * Cause.
   */
  cause: HandoffCause;
  /**
   * Guardrail.
   */
  guardrail?: HandoffGuardrail;
  /**
   * Set exactly when the output carries a holding line
   * for the customer, its one text part. Without it a handoff's parts are
   * never customer text.
   */
  holding_source?: HoldingSource;
  /**
   * Reason.
   */
  reason?: string;
}

/**
 * Safety check and reason codes associated with a handoff.
 */
export interface HandoffGuardrail {
  /**
   * Check.
   */
  check: string;
  /**
   * Codes.
   */
  codes: string[];
  /**
   * Surface.
   */
  surface: GuardrailSurface;
}

/**
 * Source of the message sent to the customer while waiting for staff.
 */
export type HoldingSource = "template" | (string & {});

export type InferenceCategory = "audio_verify" | "aux" | "guardrail" | "knowledge_search" | "media" | "model" | "transcription" | (string & {});

/**
 * Reason an input attachment could not be read.
 */
export type InputMediaFailure = "budget_exhausted" | "dependency" | "not_ready" | "too_many_attachments" | "unknown" | "unsupported" | "unusable" | (string & {});

export interface InstructionRevisionPin {
  /**
   * Resolved revision number within the selected configuration.
   */
  number: number;
  /**
   * Tenant instruction scope.
   */
  scope: AgentLayerScope;
}

/**
 * Whether the tool call included a requested explanation of its intent.
 */
export type IntentState = "missing" | "not_required" | "provided" | (string & {});

export interface KnowledgeArticle {
  /**
   * Markdown body of the article.
   */
  body_markdown: string;
}

export interface KnowledgeArticleOutput {
  /**
   * Markdown body of the article.
   */
  body_markdown: string;
}

export type KnowledgeAudience = "customer" | "internal" | (string & {});

export type KnowledgeAudienceParam = "customer" | "internal";

export type KnowledgeContent = {
  /**
   * Markdown article content.
   */
  article?: KnowledgeArticle | null;
  /**
   * Example interaction and reply guidance.
   */
  example?: KnowledgeExample | null;
  /**
   * Frequently asked questions with stable item identifiers.
   */
  faq?: KnowledgeFAQ | null;
  /**
   * Link and guidance on when to share it.
   */
  link?: KnowledgeLink | null;
  /**
   * Selects exactly one sibling payload of the same name.
   */
  type: KnowledgeContentTypeParam;
} & ({
  /**
   * Markdown article content.
   */
  article: KnowledgeArticle;
  example?: never;
  faq?: never;
  link?: never;
  type: "article";
} | {
  article?: never;
  /**
   * Example interaction and reply guidance.
   */
  example: KnowledgeExample;
  faq?: never;
  link?: never;
  type: "example";
} | {
  article?: never;
  example?: never;
  /**
   * Frequently asked questions with stable item identifiers.
   */
  faq: KnowledgeFAQ;
  link?: never;
  type: "faq";
} | {
  article?: never;
  example?: never;
  faq?: never;
  /**
   * Link and guidance on when to share it.
   */
  link: KnowledgeLink;
  type: "link";
});

export type KnowledgeContentOutput = {
  /**
   * Markdown article content.
   */
  article?: KnowledgeArticleOutput;
  /**
   * Example interaction and reply guidance.
   */
  example?: KnowledgeExampleOutput;
  /**
   * Frequently asked questions with stable item identifiers.
   */
  faq?: KnowledgeFAQOutput;
  /**
   * Link and guidance on when to share it.
   */
  link?: KnowledgeLinkOutput;
  /**
   * Selects exactly one sibling payload of the same name.
   */
  type: KnowledgeContentType;
} & ({
  /**
   * Markdown article content.
   */
  article: KnowledgeArticleOutput;
  example?: never;
  faq?: never;
  link?: never;
  type: "article";
} | {
  article?: never;
  /**
   * Example interaction and reply guidance.
   */
  example: KnowledgeExampleOutput;
  faq?: never;
  link?: never;
  type: "example";
} | {
  article?: never;
  example?: never;
  /**
   * Frequently asked questions with stable item identifiers.
   */
  faq: KnowledgeFAQOutput;
  link?: never;
  type: "faq";
} | {
  article?: never;
  example?: never;
  faq?: never;
  /**
   * Link and guidance on when to share it.
   */
  link: KnowledgeLinkOutput;
  type: "link";
});

export type KnowledgeContentType = "article" | "example" | "faq" | "link" | (string & {});

export type KnowledgeContentTypeParam = "article" | "example" | "faq" | "link";

/**
 * Why a matching knowledge passage was excluded from the results.
 */
export type KnowledgeCutReason = "dedupe" | "top_k" | (string & {});

export interface KnowledgeEntry {
  /**
   * Audience allowed to use this revision.
   */
  audience: KnowledgeAudience;
  /**
   * Business category used to organize this knowledge.
   */
  category: KnowledgeKind;
  /**
   * Typed content of the revision.
   */
  content: KnowledgeContentOutput;
  /**
   * Immutable content discriminator.
   */
  content_type: KnowledgeContentType;
  /**
   * Time the record was created.
   */
  create_at: string;
  /**
   * Time the entry was soft-deleted.
   */
  delete_at?: string;
  /**
   * Latest requested publication.
   */
  desired_publication?: KnowledgePublicationReceipt;
  /**
   * Shared identity of language and outlet variants.
   */
  group_id: string;
  /**
   * Whether the draft differs from published content.
   */
  has_unpublished_changes: boolean;
  /**
   * Current draft revision ID.
   */
  head_revision_id: string;
  /**
   * Unique identifier of the addressed resource.
   */
  id: string;
  /**
   * BCP-47 language tag of the entry.
   */
  lang: Language;
  /**
   * Receipt for the currently published revision.
   */
  live_publication?: KnowledgePublicationReceipt;
  /**
   * Owning outlet for an outlet-specific entry.
   */
  outlet_id?: string;
  /**
   * End of the restore window for a soft-deleted entry.
   */
  purge_at?: string;
  /**
   * Strong revision token for If-Match on a draft write.
   */
  revision: string;
  /**
   * Draft published or archived state of the entry.
   */
  state: KnowledgeStatus;
  /**
   * Display title of this revision.
   */
  title: string;
  /**
   * Topic assigned to this revision.
   */
  topic_id?: string;
  /**
   * Time the record was last changed.
   */
  update_at: string;
}

export interface KnowledgeEntryBrief {
  /**
   * Audience allowed to use this revision.
   */
  audience: KnowledgeAudience;
  /**
   * Business category used to organize this knowledge.
   */
  category: KnowledgeKind;
  /**
   * Immutable content discriminator.
   */
  content_type: KnowledgeContentType;
  /**
   * Time the record was created.
   */
  create_at: string;
  /**
   * Time the entry was soft-deleted.
   */
  delete_at?: string;
  /**
   * Latest requested publication.
   */
  desired_publication?: KnowledgePublicationReceipt;
  /**
   * Shared identity of language and outlet variants.
   */
  group_id: string;
  /**
   * Whether the draft differs from published content.
   */
  has_unpublished_changes: boolean;
  /**
   * Current draft revision ID.
   */
  head_revision_id: string;
  /**
   * Unique identifier of the addressed resource.
   */
  id: string;
  /**
   * BCP-47 language tag of the entry.
   */
  lang: Language;
  /**
   * Receipt for the currently published revision.
   */
  live_publication?: KnowledgePublicationReceipt;
  /**
   * Owning outlet for an outlet-specific entry.
   */
  outlet_id?: string;
  /**
   * End of the restore window for a soft-deleted entry.
   */
  purge_at?: string;
  /**
   * Strong revision token for If-Match on a draft write.
   */
  revision: string;
  /**
   * Draft published or archived state of the entry.
   */
  state: KnowledgeStatus;
  /**
   * Display title of this revision.
   */
  title: string;
  /**
   * Topic assigned to this revision.
   */
  topic_id?: string;
  /**
   * Time the record was last changed.
   */
  update_at: string;
}

export interface KnowledgeEntryMatch {
  /**
   * Business category used to organize this knowledge.
   */
  category: KnowledgeKind;
  /**
   * Sequence of the matching passage within the revision.
   */
  chunk_seq: number;
  /**
   * Entry that owns this record.
   */
  entry_id: string;
  /**
   * Matching passage text.
   */
  excerpt: string;
  /**
   * Heading above the matching passage.
   */
  heading: string;
  /**
   * BCP-47 language tag of the entry.
   */
  lang: Language;
  /**
   * Immutable revision ID.
   */
  revision_id: string;
  /**
   * Similarity score for the matched passage when available.
   */
  similarity?: number;
  /**
   * Display title of this revision.
   */
  title: string;
}

export interface KnowledgeEntryRevision {
  /**
   * Audience allowed to use this revision.
   */
  audience: KnowledgeAudience;
  /**
   * Business category used to organize this knowledge.
   */
  category: KnowledgeKind;
  /**
   * Typed content of the revision.
   */
  content: KnowledgeContentOutput;
  /**
   * Fingerprint of the revision’s content and metadata.
   */
  content_hash: string;
  /**
   * Time the record was created.
   */
  create_at: string;
  /**
   * Entry that owns this record.
   */
  entry_id: string;
  /**
   * Unique identifier of the addressed resource.
   */
  id: string;
  /**
   * Saved revision note.
   */
  note?: string;
  /**
   * Monotonic revision number within this entry.
   */
  number: number;
  /**
   * Operation that produced this revision.
   */
  source: KnowledgeEntryRevisionSource;
  /**
   * Execution that saved this revision.
   */
  source_execution_id?: string;
  /**
   * Step that saved this revision.
   */
  source_step_id?: string;
  /**
   * Display title of this revision.
   */
  title: string;
  /**
   * Topic assigned to this revision.
   */
  topic_id?: string;
}

export type KnowledgeEntryRevisionSource = "api" | "curator" | "dream" | "import" | "manual" | "restore" | (string & {});

export interface KnowledgeExample {
  /**
   * Customer message in the example.
   */
  customer_message: string;
  /**
   * Optional guidance for interpreting the example.
   */
  guidance?: string;
  /**
   * Reply to avoid when provided.
   */
  rejected_reply?: string;
  /**
   * Suggested reply to the example message.
   */
  reply: string;
  /**
   * Situation illustrated by the example.
   */
  situation: string;
}

export interface KnowledgeExampleOutput {
  /**
   * Customer message in the example.
   */
  customer_message: string;
  /**
   * Optional guidance for interpreting the example.
   */
  guidance?: string;
  /**
   * Reply to avoid when provided.
   */
  rejected_reply?: string;
  /**
   * Suggested reply to the example message.
   */
  reply: string;
  /**
   * Situation illustrated by the example.
   */
  situation: string;
}

export interface KnowledgeFAQ {
  /**
   * Optional introduction before the FAQ items.
   */
  intro_markdown?: string;
  /**
   * Ordered question and answer pairs.
   */
  items: KnowledgeFAQItem[];
}

export interface KnowledgeFAQItem {
  /**
   * Answer to this FAQ item.
   */
  answer: string;
  /**
   * Stable identifier of this FAQ item.
   */
  id: string;
  /**
   * Question answered by this FAQ item.
   */
  question: string;
}

export interface KnowledgeFAQItemOutput {
  /**
   * Answer to this FAQ item.
   */
  answer: string;
  /**
   * Stable identifier of this FAQ item.
   */
  id: string;
  /**
   * Question answered by this FAQ item.
   */
  question: string;
}

export interface KnowledgeFAQOutput {
  /**
   * Optional introduction before the FAQ items.
   */
  intro_markdown?: string;
  /**
   * Ordered question and answer pairs.
   */
  items: KnowledgeFAQItemOutput[];
}

export interface KnowledgeIndexProfile {
  /**
   * Number of dimensions in each embedding.
   */
  dimensions: number;
  /**
   * Distance metric used by the collection.
   */
  distance_metric: DistanceMetric;
  /**
   * Embedding input mode when applicable.
   */
  input_mode?: string;
  /**
   * Input modalities configured on the collection.
   */
  modalities: string[];
  /**
   * Embedding model name.
   */
  model: string;
  /**
   * Pinned model revision when supplied.
   */
  model_revision?: string;
}

export type KnowledgeIndexStatus = "active" | "failed" | "provisioning" | (string & {});

export interface KnowledgeIndexSummary {
  /**
   * Identifier of the collection when the index is available.
   */
  collection_id?: string;
  /**
   * Visible publications grouped by lifecycle state.
   */
  counts: KnowledgePublicationCount[];
  /**
   * Embedding settings used by this index.
   */
  embedding_profile: KnowledgeIndexProfile;
  /**
   * Provisioning state of the index when a collection exists.
   */
  status?: KnowledgeIndexStatus;
}

export type KnowledgeKind = "about" | "custom" | "faq" | "payment_methods" | "privacy_policy" | "product_service" | "refund_policy" | "shipping_policy" | "terms_of_service" | (string & {});

export type KnowledgeKindParam = "about" | "custom" | "faq" | "payment_methods" | "privacy_policy" | "product_service" | "refund_policy" | "shipping_policy" | "terms_of_service";

export interface KnowledgeLink {
  /**
   * Display text of the link.
   */
  label: string;
  /**
   * Time after which the link is no longer applicable.
   */
  not_after?: string | null;
  /**
   * Earliest time to use the link.
   */
  not_before?: string | null;
  /**
   * Reason to share this link.
   */
  purpose: string;
  /**
   * Destination URL.
   */
  url: string;
  /**
   * Guidance for using this link.
   */
  usage_note: string;
}

export interface KnowledgeLinkOutput {
  /**
   * Display text of the link.
   */
  label: string;
  /**
   * Time after which the link is no longer applicable.
   */
  not_after?: string;
  /**
   * Earliest time to use the link.
   */
  not_before?: string;
  /**
   * Reason to share this link.
   */
  purpose: string;
  /**
   * Destination URL.
   */
  url: string;
  /**
   * Guidance for using this link.
   */
  usage_note: string;
}

export interface KnowledgePreviewJobState {
  /**
   * Knowledge entry identifier.
   */
  entry_id: string;
  /**
   * Identifier of the pinned revision.
   */
  revision_id: string;
  /**
   * Status of preview indexing.
   */
  status: KnowledgePreviewStatus;
}

export type KnowledgePreviewStatus = "failed" | "indexing" | "queued" | "ready" | "retiring" | (string & {});

export interface KnowledgePublicationCount {
  /**
   * Number of visible publications in this state.
   */
  count: number;
  /**
   * Publication lifecycle state.
   */
  publication_status: KnowledgePublicationStatus;
}

export type KnowledgePublicationError = "authorization_lapsed" | "cutover_unresolved" | "indexing_failed" | "insufficient_credits" | "needs_reconciliation" | "retry_exhausted" | (string & {});

/**
 * Status and timing of a request to publish knowledge.
 * Callers with publish access can also read the receipt.
 */
export interface KnowledgePublicationReceipt {
  /**
   * Time the record was created.
   */
  create_at: string;
  /**
   * Entry that owns this record.
   */
  entry_id: string;
  /**
   * Classified failure if available.
   */
  error_code?: KnowledgePublicationError;
  /**
   * Unique identifier of the addressed resource.
   */
  id: string;
  /**
   * Publication lifecycle state.
   */
  publication_status: KnowledgePublicationStatus;
  /**
   * Immutable revision ID.
   */
  revision_id?: string;
  /**
   * Time the publication reached a terminal state.
   */
  settled_at?: string;
  /**
   * Time the record was last changed.
   */
  update_at: string;
}

export type KnowledgePublicationStatus = "failed" | "indexing" | "live" | "queued" | "running" | "superseded" | "withdrawn" | (string & {});

export interface KnowledgeRevisionBrief {
  /**
   * Audience allowed to use this revision.
   */
  audience: KnowledgeAudience;
  /**
   * Business category used to organize this knowledge.
   */
  category: KnowledgeKind;
  /**
   * Fingerprint of the revision’s content and metadata.
   */
  content_hash: string;
  /**
   * Time the record was created.
   */
  create_at: string;
  /**
   * Entry that owns this record.
   */
  entry_id: string;
  /**
   * Unique identifier of the addressed resource.
   */
  id: string;
  /**
   * Saved revision note.
   */
  note?: string;
  /**
   * Monotonic revision number within this entry.
   */
  number: number;
  /**
   * Operation that produced this revision.
   */
  source: KnowledgeEntryRevisionSource;
  /**
   * Execution that saved this revision.
   */
  source_execution_id?: string;
  /**
   * Step that saved this revision.
   */
  source_step_id?: string;
  /**
   * Display title of this revision.
   */
  title: string;
  /**
   * Topic assigned to this revision.
   */
  topic_id?: string;
}

export interface KnowledgeRevisionFields {
  /**
   * Audience allowed to use this revision.
   */
  audience: KnowledgeAudienceParam;
  /**
   * Business category used to organize this knowledge.
   */
  category: KnowledgeKindParam;
  /**
   * Typed content of the revision.
   */
  content: SchemaKnowledgeContent;
  /**
   * Display title of this revision.
   */
  title: string;
  /**
   * Topic assigned to this revision.
   */
  topic_id?: string | null;
}

export interface KnowledgeRevisionFieldsOutput {
  /**
   * Audience allowed to use this revision.
   */
  audience: KnowledgeAudience;
  /**
   * Business category used to organize this knowledge.
   */
  category: KnowledgeKind;
  /**
   * Typed content of the revision.
   */
  content: KnowledgeContentOutput;
  /**
   * Display title of this revision.
   */
  title: string;
  /**
   * Topic assigned to this revision.
   */
  topic_id?: string;
}

export interface KnowledgeSearchCut {
  /**
   * Why the candidate was cut.
   */
  reason: KnowledgeCutReason;
  /**
   * Knowledge entry title.
   */
  title: string;
}

export interface KnowledgeSearchMatchTrace {
  /**
   * Identifier of the knowledge entry.
   */
  document_id: string;
  /**
   * Passage text delivered to the agent.
   */
  excerpt?: string;
  /**
   * Citation handle assigned to the match.
   */
  handle?: string;
  /**
   * Heading of the matched passage.
   */
  heading?: string;
  /**
   * One-based position among delivered matches.
   */
  ordinal?: number;
  /**
   * Score returned by reranking.
   */
  rerank_score?: number;
  /**
   * Identifier of the knowledge entry revision.
   */
  revision_id?: string;
  /**
   * Similarity score for the match.
   */
  similarity?: number;
  /**
   * Whether the entry came from live or draft knowledge.
   */
  source?: string;
  /**
   * Knowledge entry title.
   */
  title?: string;
}

export interface KnowledgeSearchParams {
  /**
   * Audience selector.
   */
  audience?: string;
  /**
   * Maximum number of candidate matches.
   */
  candidate_k: number;
  /**
   * Expansion mode.
   */
  expand?: string;
  /**
   * Whether the search was set to exclude duplicate matches.
   */
  is_dedupe_enabled?: boolean;
  /**
   * Whether reranking was requested.
   */
  is_rerank_enabled?: boolean;
  /**
   * Language selector.
   */
  lang?: string;
  /**
   * Retrieval mode.
   */
  mode?: string;
  /**
   * Number of selected outlets. Zero means organization-wide.
   */
  outlet_count?: number;
  /**
   * Maximum number of delivered matches.
   */
  top_k: number;
}

export interface KnowledgeSearchTrace {
  /**
   * Matching passages omitted from the results.
   */
  cut?: KnowledgeSearchCut[];
  /**
   * Matches delivered to the agent.
   */
  matches?: KnowledgeSearchMatchTrace[];
  /**
   * Effective search parameters.
   */
  params?: KnowledgeSearchParams;
  /**
   * Search text supplied to the tool.
   */
  query?: string;
}

export type KnowledgeStatus = "archived" | "draft" | "published" | (string & {});

export type KnowledgeStatusParam = "archived" | "draft" | "published";

export interface KnowledgeTopic {
  /**
   * Topic description.
   */
  description: string;
  /**
   * Unique identifier of the addressed resource.
   */
  id: string;
  /**
   * Inventory product associated with this topic.
   */
  inventory_product_id?: string;
  /**
   * Unique topic slug using lowercase letters digits and hyphens.
   */
  key: string;
  /**
   * Topic display name.
   */
  name: string;
}

export type Language = string;

/**
 * One page of results, selected by page number or cursor.
 */
export interface ListPageAgentTraceStep {
  /**
   * Items of this page; never null.
   */
  data: AgentTraceStep[];
  /**
   * Whether a following page may exist. Advisory: the next request can be
   * empty. Clients stop on false, never on a short or empty page.
   */
  has_next_page: boolean;
  /**
   * Whether a preceding page may exist.
   */
  has_prev_page: boolean;
  /**
   * Cursor for the following page; set when has_next_page and the sort is
   * seekable.
   */
  next_cursor?: string;
  /**
   * 1-based page number; page mode only.
   */
  page?: number;
  /**
   * Effective page size after defaults and clamping.
   */
  page_size: number;
  /**
   * Cursor for the preceding page; set when has_prev_page, the sort is
   * seekable and data is non-empty.
   */
  prev_cursor?: string;
  /**
   * Matching rows; present only when counted (total=exact).
   */
  total_items?: number;
  /**
   * Pages of page_size; page mode with total=exact only.
   */
  total_pages?: number;
}

/**
 * One page of results, selected by page number or cursor.
 */
export interface ListPageAgentTraceTurn {
  /**
   * Items of this page; never null.
   */
  data: AgentTraceTurn[];
  /**
   * Whether a following page may exist. Advisory: the next request can be
   * empty. Clients stop on false, never on a short or empty page.
   */
  has_next_page: boolean;
  /**
   * Whether a preceding page may exist.
   */
  has_prev_page: boolean;
  /**
   * Cursor for the following page; set when has_next_page and the sort is
   * seekable.
   */
  next_cursor?: string;
  /**
   * 1-based page number; page mode only.
   */
  page?: number;
  /**
   * Effective page size after defaults and clamping.
   */
  page_size: number;
  /**
   * Cursor for the preceding page; set when has_prev_page, the sort is
   * seekable and data is non-empty.
   */
  prev_cursor?: string;
  /**
   * Matching rows; present only when counted (total=exact).
   */
  total_items?: number;
  /**
   * Pages of page_size; page mode with total=exact only.
   */
  total_pages?: number;
}

/**
 * Comparison operator used in a filter condition.
 */
export type Operator = "BETWEEN" | "CONTAINS" | "CONTAINS_FOLD" | "DWITHIN" | "ENDS_WITH" | "ENDS_WITH_FOLD" | "EQ" | "EQ_FOLD" | "GT" | "GTE" | "HAS_ALL" | "HAS_ANY" | "IN" | "IS_NOT_NULL" | "IS_NULL" | "LT" | "LTE" | "NEQ" | "NOT_IN" | "STARTS_WITH" | "STARTS_WITH_FOLD";

/**
 * Details about an invalid pagination cursor.
 */
export interface PaginationCursorInvalidDetails {
  reason: PaginationCursorReason;
}

/**
 * Reason the pagination cursor is invalid.
 */
export type PaginationCursorReason = "malformed" | "query_mismatch" | "sort_mismatch" | "version" | (string & {});

/**
 * Details about invalid pagination parameters.
 */
export interface PaginationParamsInvalidDetails {
  /**
   * Largest allowed offset when the reason is offset_too_large. Use cursor pagination to continue.
   */
  max_offset?: number;
  reason: PaginationParamsReason;
}

/**
 * Reason the pagination parameters are invalid.
 */
export type PaginationParamsReason = "offset_too_large" | "selector_conflict" | "sort_not_seekable" | "sort_unknown" | "total_invalid" | (string & {});

export interface PreparePublishedChangesetParam {
  /**
   * Required current draft revision.
   */
  expected_revision: number;
}

export interface PublishPublicChangesetParam {
  /**
   * Required current draft revision.
   */
  expected_revision: number;
}

export interface PublishedChangeset {
  /**
   * Time the draft was created.
   */
  create_at: string;
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Optional context for the draft.
   */
  note: string;
  /**
   * How the draft was created.
   */
  origin: AgentChangesetOrigin;
  /**
   * Time the changeset finished publishing.
   */
  published_at: string | null;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Source changeset identifier for a rollback.
   */
  rollback_of_id: string | null;
  /**
   * Current lifecycle state.
   */
  state: AgentChangesetState;
  /**
   * Human-readable draft title.
   */
  title: string;
  /**
   * Time the draft last changed.
   */
  update_at: string;
}

export interface PublishedChangesetContent {
  /**
   * Knowledge revision fields.
   */
  knowledge?: KnowledgeRevisionFieldsOutput;
  /**
   * Ordered instruction sections.
   */
  sections?: PublishedChangesetSection[];
  /**
   * Tenant skill content.
   */
  skill?: PublishedChangesetSkill;
}

export interface PublishedChangesetDetail {
  /**
   * Time the draft was created.
   */
  create_at: string;
  /**
   * Changeset identifier.
   */
  id: string;
  /**
   * Draft items of this changeset.
   */
  items: PublishedChangesetItem[];
  /**
   * Optional context for the draft.
   */
  note: string;
  /**
   * How the draft was created.
   */
  origin: AgentChangesetOrigin;
  /**
   * Time the changeset finished publishing.
   */
  published_at: string | null;
  /**
   * Current draft revision.
   */
  revision: number;
  /**
   * Source changeset identifier for a rollback.
   */
  rollback_of_id: string | null;
  /**
   * Current lifecycle state.
   */
  state: AgentChangesetState;
  /**
   * Human-readable draft title.
   */
  title: string;
  /**
   * Time the draft last changed.
   */
  update_at: string;
}

export interface PublishedChangesetItem {
  /**
   * Draft target and comparison with live state when visible.
   */
  details?: PublishedChangesetItemDetails;
  /**
   * True when knowledge reach hides this item.
   */
  is_withheld?: boolean;
  /**
   * Item content kind.
   */
  kind: AgentChangesetItemKind;
}

export interface PublishedChangesetItemDetails {
  /**
   * Content proposed by the draft edit.
   */
  after: PublishedChangesetContent | null;
  /**
   * Live target state when this item was drafted.
   */
  base: AgentChangesetBase;
  /**
   * Content of the live target before the draft edit.
   */
  before: PublishedChangesetContent | null;
  /**
   * Draft item identifier.
   */
  id: string;
  /**
   * Whether the live target changed since drafting.
   */
  is_stale: boolean;
  /**
   * Current live target state.
   */
  live: AgentChangesetBase;
  /**
   * Operation to apply to the live target.
   */
  op: AgentChangesetItemOp;
  /**
   * Identifier of the pinned revision.
   */
  revision_id: string | null;
  /**
   * Address of the affected configuration.
   */
  target: AgentChangesetTarget;
  /**
   * Identifier of the pinned instruction or skill draft version.
   */
  version_id: string | null;
}

export interface PublishedChangesetSection {
  /**
   * Tenant-authored instructions. Empty when disabled.
   */
  body: string;
  /**
   * Switches off the inherited section with this key from this layer down.
   */
  is_disabled?: boolean;
  /**
   * Stable section key.
   */
  key: string;
  /**
   * Section heading.
   */
  title: string;
}

export interface PublishedChangesetSkill {
  /**
   * Tenant-authored skill text.
   */
  body: string;
  /**
   * Summary of the skill.
   */
  description: string;
  /**
   * Skill title.
   */
  title: string;
}

export interface PublishedSimulationAnchor {
  /**
   * Identifier of the inbound message.
   */
  message_id: string;
  /**
   * UTC sent time of the inbound message.
   */
  sent_at: string;
}

export interface PublishedSimulationChangesetRef {
  /**
   * Draft changeset identifier.
   */
  changeset_id: string;
  /**
   * Positive changeset revision.
   */
  changeset_revision: number;
  kind: "changeset";
}

export interface PublishedSimulationChangesetState {
  /**
   * Whether any accessible item has a stale base.
   */
  is_stale: boolean;
}

export interface PublishedSimulationConfigRef {
  /**
   * Changeset identifier for draft configuration.
   */
  changeset_id?: string;
  /**
   * Positive revision for a changeset.
   */
  changeset_revision?: number;
  /**
   * Live configuration or an open changeset.
   */
  kind: AgentExecutionConfigKindParam;
}

export interface PublishedSimulationConfigRefOutput {
  /**
   * Changeset identifier for draft configuration.
   */
  changeset_id?: string;
  /**
   * Positive revision for a changeset.
   */
  changeset_revision?: number;
  /**
   * Live configuration or an open changeset.
   */
  kind: AgentExecutionConfigKind;
}

export interface PublishedSimulationHistoryItem {
  /**
   * Agent binding used for this execution.
   */
  binding_id?: string;
  /**
   * Changeset ID pinned at start.
   */
  changeset_id?: string;
  /**
   * Changeset revision pinned at start.
   */
  changeset_revision?: number;
  /**
   * Time the execution started.
   */
  create_at: string;
  /**
   * Execution ID for the simulation result and execution trace.
   */
  id: string;
  /**
   * Outlet where the execution ran.
   */
  outlet_id?: string;
  /**
   * Group used to compare runs.
   */
  run_group?: string;
  /**
   * Current status of the simulation execution.
   */
  status: AgentExecutionStatus;
  /**
   * Time the run text was deleted in UTC.
   */
  text_deleted_at?: string;
  /**
   * Time the execution was last updated.
   */
  update_at: string;
}

export interface PublishedSimulationLiveRef {
  /**
   * Changeset identifier for draft configuration.
   */
  changeset_id?: string;
  /**
   * Positive revision for a changeset.
   */
  changeset_revision?: number;
  kind: "live";
}

export interface PublishedSimulationReplayParam {
  /**
   * Inbound message at which to replay the conversation.
   */
  anchor: PublishedSimulationAnchor;
  /**
   * Chat authorization ID from Messaging.
   */
  chat_read_admission_id: string;
  /**
   * Replay request from Messaging. Pass it unchanged.
   */
  command: unknown;
}

export interface PublishedSimulationResult {
  /**
   * Current changeset staleness.
   */
  changeset_state?: PublishedSimulationChangesetState;
  /**
   * AI credit settlement for the execution.
   */
  credits?: AgentCredits;
  /**
   * Identifier of the simulation execution.
   */
  id: string;
  /**
   * Cursor for the preceding page of turns.
   */
  next_turn_cursor?: string;
  /**
   * Group used to compare runs.
   */
  run_group?: string;
  /**
   * Current execution state.
   */
  status: AgentExecutionStatus;
  /**
   * Time the run text was deleted in UTC.
   */
  text_deleted_at?: string;
  /**
   * Current page of turns in sequence order.
   */
  turns: PublishedSimulationTurn[];
}

export interface PublishedSimulationTurn {
  /**
   * Fingerprint of the configuration.
   */
  config_fingerprint?: string;
  /**
   * Configuration used for the turn.
   */
  config_ref?: PublishedSimulationConfigRefOutput;
  /**
   * AI credits and settlement coverage for this turn.
   */
  credits?: AgentCredits;
  /**
   * Reason processing ended.
   */
  finish_reason?: string;
  /**
   * Whether the pinned revision changed.
   */
  has_config_revision_changed: boolean;
  /**
   * Identifier of the simulation turn.
   */
  id: string;
  /**
   * Messages produced by the turn that the caller can view.
   */
  output?: TurnOutput;
  /**
   * Sequence number within the execution.
   */
  seq: number;
  /**
   * Current turn state.
   */
  status: AgentTurnStatus;
  /**
   * Time the run text was deleted in UTC.
   */
  text_deleted_at?: string;
}

export interface PutPublishedChangesetInstructionParam {
  /**
   * Agent definition key for agent scope.
   */
  agent_key?: string;
  /**
   * Required current draft revision.
   */
  expected_revision: number;
  /**
   * Item content kind.
   */
  kind?: AgentChangesetItemKindParam;
  /**
   * Scope of the configuration layer.
   */
  scope: AgentLayerScopeParam;
  /**
   * Ordered instruction sections.
   */
  sections: AgentInstructionSection[];
  /**
   * Staff identifier for staff scope.
   */
  staff_id?: string;
}

export interface PutPublishedChangesetKnowledgeParam {
  /**
   * Knowledge entry identifier.
   */
  entry_id?: string;
  /**
   * Required current draft revision.
   */
  expected_revision: number;
  /**
   * Content to save and pin as a knowledge revision.
   */
  fields?: KnowledgeRevisionFields | null;
  /**
   * Translation group for a new knowledge entry.
   */
  group_id?: string;
  /**
   * Language of a new knowledge entry.
   */
  lang?: Language;
  /**
   * Operation to apply to the live target.
   */
  op: AgentChangesetItemOpParam;
  /**
   * Outlet of a new knowledge entry.
   */
  outlet_id?: string;
}

export interface PutPublishedChangesetSkillParam {
  /**
   * Agent definition key for agent scope.
   */
  agent_key?: string;
  /**
   * Replacement content for this skill.
   */
  content?: AgentChangesetSkillContent;
  /**
   * Required current draft revision.
   */
  expected_revision: number;
  /**
   * Item content kind.
   */
  kind?: AgentChangesetItemKindParam;
  /**
   * Name of the skill.
   */
  name?: string;
  /**
   * Operation to apply to the live target.
   */
  op: AgentChangesetItemOpParam;
  /**
   * Scope of the configuration layer.
   */
  scope?: AgentLayerScopeParam;
  /**
   * Existing skill identifier when editing a live skill.
   */
  skill_id?: string;
  /**
   * Staff identifier for staff scope.
   */
  staff_id?: string;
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

export interface ResumePublicChangesetParam {
  /**
   * Required current draft revision.
   */
  expected_revision: number;
}

/**
 * A single filter condition. Set field to the field name and op to the comparison operator. Supply a JSON value if the operator takes one.
 */
export interface Rule {
  field?: string;
  op?: Operator;
  value?: unknown;
}

export type SchemaKnowledgeContent = {
  /**
   * Markdown article content.
   */
  article?: KnowledgeArticle | null;
  /**
   * Example interaction and reply guidance.
   */
  example?: KnowledgeExample | null;
  /**
   * Frequently asked questions with stable item identifiers.
   */
  faq?: SchemaKnowledgeFAQ | null;
  /**
   * Link and guidance on when to share it.
   */
  link?: KnowledgeLink | null;
  /**
   * Selects exactly one sibling payload of the same name.
   */
  type: KnowledgeContentTypeParam;
} & ({
  /**
   * Markdown article content.
   */
  article: KnowledgeArticle;
  example?: never;
  faq?: never;
  link?: never;
  type: "article";
} | {
  article?: never;
  /**
   * Example interaction and reply guidance.
   */
  example: KnowledgeExample;
  faq?: never;
  link?: never;
  type: "example";
} | {
  article?: never;
  example?: never;
  /**
   * Frequently asked questions with stable item identifiers.
   */
  faq: SchemaKnowledgeFAQ;
  link?: never;
  type: "faq";
} | {
  article?: never;
  example?: never;
  faq?: never;
  /**
   * Link and guidance on when to share it.
   */
  link: KnowledgeLink;
  type: "link";
});

export interface SchemaKnowledgeFAQ {
  /**
   * Optional introduction before the FAQ items.
   */
  intro_markdown?: string;
  /**
   * Ordered question and answer pairs.
   */
  items: KnowledgeFAQItem[];
}

export interface SearchKnowledgeEntriesParam {
  /**
   * BCP-47 language tag of the entry.
   */
  lang?: Language;
  /**
   * Text to search for in published knowledge.
   */
  query: string;
  /**
   * Maximum matches to return from 1 to 10. Defaults to 5.
   */
  top_k?: number;
}

/**
 * Where the active instruction section was defined.
 */
export type SectionSource = "agent" | "default" | "organization" | "staff" | (string & {});

export interface SendPublishedSimulationParam {
  /**
   * Configuration to pin for this turn.
   */
  config_ref: PublishedSimulationConfigRef;
  /**
   * Next customer message to simulate.
   */
  text: string;
}

export interface SimulationAllowanceDetails {
  /**
   * Maximum simulation turns in this period.
   */
  limit: number;
  /**
   * Exhausted period in the organization's time zone.
   */
  period: string;
  /**
   * Time the exhausted allowance resets in UTC.
   */
  reset_at: string;
}

/**
 * Where an available skill was defined.
 */
export type SkillSource = "agent" | "organization" | "staff" | "system" | (string & {});

export interface StartPublishedSimulationParam {
  /**
   * Identifier of the enabled agent binding.
   */
  binding_id: string;
  /**
   * Configuration to pin for this turn.
   */
  config_ref: PublishedSimulationChangesetRef | PublishedSimulationLiveRef;
  /**
   * Outlet the simulation runs in. Required when the agent binding covers the
   * whole organization; list outlets with identity outlets list to find the ID.
   */
  outlet_id?: string | null;
  /**
   * Replay authorization and request from Messaging.
   */
  replay?: PublishedSimulationReplayParam | null;
  /**
   * Slug of up to 64 characters for comparing runs.
   */
  run_group?: string;
  /**
   * Scenario kind. Defaults to inline.
   */
  scenario?: AgentExecutionScenarioKind;
  /**
   * Customer text for a synthetic turn.
   */
  text?: string;
}

export interface TokenUsage {
  /**
   * Number of cache read tokens.
   */
  cache_read_tokens: number;
  /**
   * Number of cache write tokens.
   */
  cache_write_tokens: number;
  /**
   * Number of input tokens.
   */
  input_tokens: number;
  /**
   * Number of output tokens.
   */
  output_tokens: number;
  /**
   * Number of reasoning tokens.
   */
  reasoning_tokens: number;
}

/**
 * Controls whether the list response includes a count of matching items.
 */
export type TotalMode = "exact" | "none";

export type TraceInclude = "credits" | "knowledge" | "steps";

export interface TurnInstructionRevision {
  /**
   * Digest of the pinned instruction content.
   */
  content_hash: string;
  /**
   * Identifier of the pinned instruction.
   */
  instruction_id: string;
  /**
   * Pinned revision number.
   */
  number: number;
  /**
   * Scope of the pinned instruction.
   */
  scope: AgentLayerScope;
}

/**
 * Messages produced by the turn, in order. The list is empty when the
 * turn sends no message.
 */
export interface TurnOutput {
  /**
   * Creation time in UTC.
   */
  create_at?: string;
  /**
   * Reason processing ended.
   */
  finish_reason?: string;
  /**
   * Handoff is set on every handoff output, and only there.
   */
  handoff?: HandoffDetails;
  /**
   * Kind.
   */
  kind?: string;
  /**
   * Messages in delivery or request order.
   */
  messages: AgentTurnOutputMessage[];
  /**
   * Identifier of the output.
   */
  output_id?: string;
  /**
   * Reason.
   */
  reason?: string;
}

export interface TurnSkillRevision {
  /**
   * Name of the pinned skill.
   */
  name: string;
  /**
   * Pinned revision number.
   */
  number: number;
}

export interface UpdateKnowledgeEntryParam {
  /**
   * Audience allowed to use this revision.
   */
  audience?: KnowledgeAudienceParam;
  /**
   * Business category used to organize this knowledge.
   */
  category?: KnowledgeKindParam;
  /**
   * Typed content of the revision.
   */
  content?: KnowledgeContent;
  /**
   * Display title of this revision.
   */
  title?: string;
  /**
   * Topic assigned to this revision.
   */
  topic_id?: string | null;
}

export interface UpdateKnowledgeTopicParam {
  /**
   * Topic description.
   */
  description?: string;
  /**
   * Linked inventory product.
   */
  inventory_product_id?: string | null;
  /**
   * Lowercase topic slug.
   */
  key?: string;
  /**
   * Topic display name.
   */
  name?: string;
}
