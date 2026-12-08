// Generated from the GatherDeal public API contracts. Do not edit.

import * as op from "./operations.js";

/** The agentic API, version v1. */
export const service = {
  name: "agentic",
  version: "v1",
  baseURL: "https://api.gatherdeal.ai/agentic",
} as const;

/** Operations by member path. */
export const operations = {
  agentActivityMetrics: {
    /**
     * Get an agent activity metrics.
     *
     * Counts visible live turns by local day and outcome. Optionally group by AI agent staff ID or outlet ID.
     *
     * Requires the permissions `agentic.activity.read`.
     */
    get: op.agentActivityMetricsGet,
    turns: {
      /**
       * List agent activity metrics.
       *
       * Lists the live turns behind a count from the AI agent activity report. Copy the report's date range, time zone, and filters. Select a daily count with date and an outcome count with outcome. For a grouped count, copy group_by and top. Use group_id for an ID, or set group_bucket to unassigned or other. Pass next_cursor as after with the same filters to see more turns. Use the execution and turn IDs to open a trace if you need more detail.
       *
       * Requires the permissions `agentic.activity.read`.
       *
       * Use `for await` to iterate over all results.
       */
      list: op.agentActivityMetricsTurnsList,
    },
  },
  agentBindings: {
    effectiveConfig: {
      /**
       * Get an agent binding effective config.
       *
       * Reads the binding's effective instructions and skills for the live configuration or a specific changeset revision.
       *
       * Requires the permissions `agentic.config.read`.
       */
      get: op.agentBindingsEffectiveConfigGet,
    },
    /**
     * List agent bindings.
     *
     * Lists the organization’s agent bindings and their configured capabilities.
     *
     * Requires the permissions `agentic.config.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.agentBindingsList,
  },
  agentChangesets: {
    /**
     * Create a published changeset detail.
     *
     * Create an open changeset. Reuse the original Idempotency-Key to retrieve its ID after a lost response.
     *
     * Requires the permissions `agentic.config.write`.
     *
     * Organization API keys are not accepted.
     */
    create: op.agentChangesetsCreate,
    /**
     * Discard Published Changeset
     *
     * Closes an open draft so that new simulations can no longer use it.
     *
     * Requires the permissions `agentic.config.write`.
     *
     * Organization API keys are not accepted.
     */
    discard: op.agentChangesetsDiscard,
    /**
     * Get a published changeset detail.
     *
     * Reads draft items, live target states and staleness.
     *
     * Requires the permissions `agentic.config.read`.
     */
    get: op.agentChangesetsGet,
    items: {
      /**
       * Get a published changeset item.
       *
       * Reads one visible item in the named changeset.
       *
       * Requires the permissions `agentic.config.read`.
       */
      get: op.agentChangesetsItemsGet,
      /**
       * List published changeset items.
       *
       * Lists items in a changeset in item ID order.
       *
       * Requires the permissions `agentic.config.read`.
       *
       * Use `for await` to iterate over all results.
       */
      list: op.agentChangesetsItemsList,
    },
    /**
     * List published changeset details.
     *
     * Lists the organization's drafted and closed changesets.
     *
     * Requires the permissions `agentic.config.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.agentChangesetsList,
    /**
     * Prepare Published Changeset
     *
     * Prepares draft knowledge for use in simulations.
     *
     * Requires the permissions `agentic.simulation.write`.
     *
     * Organization API keys are not accepted.
     */
    prepare: op.agentChangesetsPrepare,
    /**
     * Publish Public Changeset
     *
     * Publish the named draft revision. Knowledge indexing can complete asynchronously. Reuse the original Idempotency-Key after a lost response.
     *
     * Requires the permissions `agentic.changeset.publish`.
     *
     * Organization API keys are not accepted.
     */
    publish: op.agentChangesetsPublish,
    /**
     * Put Published Changeset Instruction
     *
     * Replaces the instruction layer in an open draft.
     *
     * Requires the permissions `agentic.config.write`.
     *
     * Organization API keys are not accepted.
     */
    putInstruction: op.agentChangesetsPutInstruction,
    /**
     * Put Published Changeset Knowledge
     *
     * Pins an existing knowledge revision or saves and pins new draft content.
     *
     * Requires the permissions `agentic.config.write`, `agentic.knowledge.write`.
     *
     * Organization API keys are not accepted.
     */
    putKnowledgeEntry: op.agentChangesetsPutKnowledgeEntry,
    /**
     * Put Published Changeset Skill
     *
     * Adds a draft change to create, update, disable, or remove a skill.
     *
     * Requires the permissions `agentic.config.write`.
     *
     * Organization API keys are not accepted.
     */
    putSkill: op.agentChangesetsPutSkill,
    /**
     * Remove Published Changeset Item
     *
     * Removes an item from the changeset.
     *
     * Requires the permissions `agentic.config.write`.
     *
     * Organization API keys are not accepted.
     */
    removeItem: op.agentChangesetsRemoveItem,
    /**
     * Resume Public Changeset
     *
     * Retries failed knowledge publications for the changeset. Reuse the original Idempotency-Key to retrieve the same result.
     *
     * Requires the permissions `agentic.changeset.publish`.
     *
     * Organization API keys are not accepted.
     */
    resumePublish: op.agentChangesetsResumePublish,
    /**
     * Rollback Public Changeset
     *
     * Create and publish an inverse changeset. Knowledge indexing can complete asynchronously. A drifted target leaves the returned inverse changeset open.
     *
     * Requires the permissions `agentic.changeset.publish`.
     *
     * Organization API keys are not accepted.
     */
    rollback: op.agentChangesetsRollback,
  },
  agentExecutions: {
    /**
     * Get an agent execution.
     *
     * Reads an agent run and optionally its latest turn. Conversation content requires content read access.
     *
     * Requires the permissions `agentic.activity.read`.
     */
    get: op.agentExecutionsGet,
    /**
     * List agent executions.
     *
     * Lists agent runs in accessible outlets. Use the filters to find runs by session, status, or source.
     *
     * Requires the permissions `agentic.activity.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.agentExecutionsList,
    trace: {
      /**
       * Get a fetch paged agent trace output.
       *
       * Pages through run turns or the steps of one selected turn. Use sort=seq for ascending sequence or sort=-seq for descending (the default). Conversation content requires content read access.
       *
       * Requires the permissions `agentic.activity.read`.
       */
      get: op.agentExecutionsTraceGet,
    },
  },
  agentInstructions: {
    /**
     * Get an agent instruction.
     *
     * Gets a saved instruction document by ID.
     *
     * Requires the permissions `agentic.config.read`.
     */
    get: op.agentInstructionsGet,
    /**
     * List agent instructions.
     *
     * Lists saved instruction documents across organization, agent, and staff scopes.
     *
     * Requires the permissions `agentic.config.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.agentInstructionsList,
  },
  agentSessions: {
    /**
     * List agent sessions.
     *
     * Lists agent sessions and their recent activity in accessible outlets.
     *
     * Requires the permissions `agentic.activity.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.agentSessionsList,
  },
  agentSimulations: {
    /**
     * Cancel Published Simulation
     *
     * Stop a pending or running turn in a simulation you started. Reuse the original Idempotency-Key to read the current state of the acknowledged turn.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `agentic.simulation.write`.
     *
     * Organization API keys are not accepted.
     */
    cancelTurn: op.agentSimulationsCancelTurn,
    /**
     * Get a published simulation result.
     *
     * Polls an owned simulation for turn status, projected replies and credits. Use the execution trace to inspect individual steps.
     *
     * Requires the permissions `agentic.activity.read`.
     *
     * Organization API keys are not accepted.
     */
    get: op.agentSimulationsGet,
    /**
     * List published simulation results.
     *
     * Finds past test runs when you do not have their execution IDs. It lists runs started with this credential in outlets you can read, newest first by default. Narrow the history by binding, creation time, changeset, or run group. To continue, pass next_cursor as after with the same filters and sort. Pass an item's id to agentic.agent_simulations.get for results or agentic.agent_executions.trace.get for turn and step details.
     *
     * Requires the permissions `agentic.activity.read`.
     *
     * Organization API keys are not accepted.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.agentSimulationsList,
    /**
     * Send Published Simulation
     *
     * Send a customer message to an existing simulation. A new turn consumes the organization simulation allowance and normal AI credits. Reuse the original Idempotency-Key to read the current turn without spending a second simulation turn. Use the owned simulation result to check whether credits have settled.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `agentic.simulation.write`.
     *
     * Organization API keys are not accepted.
     */
    send: op.agentSimulationsSend,
    /**
     * Start Published Simulation
     *
     * Start a simulation against live settings or a changeset revision. A new turn consumes the organization simulation allowance and normal AI credits. Use the owned result or trace to inspect it. Reuse the original Idempotency-Key to read the current turn without spending a second simulation turn. Use the owned simulation result to check whether credits have settled.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `agentic.simulation.write`.
     *
     * Organization API keys are not accepted.
     */
    start: op.agentSimulationsStart,
  },
  agentSkills: {
    /**
     * Get an agent layer skill.
     *
     * Gets a saved tenant skill or disable by ID.
     *
     * Requires the permissions `agentic.config.read`.
     */
    get: op.agentSkillsGet,
    /**
     * List agent layer skills.
     *
     * Lists saved tenant skills and disables across organization, agent, and staff scopes.
     *
     * Requires the permissions `agentic.config.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.agentSkillsList,
  },
  agentSteps: {
    /**
     * Get an agent step.
     *
     * Reads an execution step. The display is included when the caller can read the run content.
     *
     * Requires the permissions `agentic.activity.read`.
     */
    get: op.agentStepsGet,
  },
  aiStaff: {
    /**
     * Get an agent staff.
     *
     * Gets an AI agent by its staff ID.
     *
     * Requires the permissions `agentic.config.read`.
     */
    get: op.aiStaffGet,
    /**
     * List agent staffs.
     *
     * Lists AI agents in the organization by their staff identities.
     *
     * Requires the permissions `agentic.config.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.aiStaffList,
  },
  knowledgeEntries: {
    /**
     * Create a knowledge entry.
     *
     * Create a knowledge entry and its first draft revision.
     *
     * Requires the permissions `agentic.knowledge.write`.
     */
    create: op.knowledgeEntriesCreate,
    /**
     * Delete a knowledge entry.
     *
     * Soft-delete the entry and withdraw its published content.
     *
     * Requires the permissions `agentic.knowledge.delete`.
     */
    delete: op.knowledgeEntriesDelete,
    /**
     * Get a knowledge entry.
     *
     * Get an entry with its current draft content and publication state.
     *
     * Requires the permissions `agentic.knowledge.read`.
     */
    get: op.knowledgeEntriesGet,
    /**
     * List knowledge entries.
     *
     * List entry summaries and their current revision tokens.
     *
     * Requires the permissions `agentic.knowledge.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.knowledgeEntriesList,
    /**
     * Publish Knowledge Entry
     *
     * Publish the draft named by If-Match using organization credits. Retry with the same Idempotency-Key to retrieve the original publication.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `agentic.knowledge.publish`, `agentic.knowledge.write`.
     *
     * Pass the revision from `agentic.knowledgeEntries.get` as the `ifMatch` request option. A stale revision fails with `PRECONDITION_FAILED`: read again, reapply the change, and retry.
     */
    publish: op.knowledgeEntriesPublish,
    /**
     * Reindex Knowledge Entry
     *
     * Reindex the live revision using organization credits. Retry with the same Idempotency-Key to poll the original publication.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `agentic.knowledge.publish`, `agentic.knowledge.write`.
     */
    reindex: op.knowledgeEntriesReindex,
    /**
     * Search Knowledge Entries
     *
     * Searches published entries using organization credits. Each search request is billed. Retries are new requests.
     *
     * Requires the permissions `agentic.knowledge.read`, `agentic.knowledge.search`.
     */
    search: op.knowledgeEntriesSearch,
    /**
     * Unpublish Knowledge Entry
     *
     * Withdraws the entry from knowledge search.
     *
     * Requires the permissions `agentic.knowledge.write`.
     */
    unpublish: op.knowledgeEntriesUnpublish,
    /**
     * Update a knowledge entry.
     *
     * Save a draft revision when If-Match matches the entry’s revision.
     *
     * Requires the permissions `agentic.knowledge.write`.
     *
     * Pass the revision from `agentic.knowledgeEntries.get` as the `ifMatch` request option. A stale revision fails with `PRECONDITION_FAILED`: read again, reapply the change, and retry.
     */
    update: op.knowledgeEntriesUpdate,
  },
  knowledgeEntryRevisions: {
    /**
     * Get a knowledge entry revision.
     *
     * Get the content of a saved revision belonging to this entry.
     *
     * Requires the permissions `agentic.knowledge.read`.
     */
    get: op.knowledgeEntryRevisionsGet,
    /**
     * List knowledge entry revisions.
     *
     * List the saved revisions of an entry in descending revision order.
     *
     * Requires the permissions `agentic.knowledge.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.knowledgeEntryRevisionsList,
    /**
     * Restore Entry Revision
     *
     * Copy a saved revision forward as the entry’s new draft.
     *
     * Requires the permissions `agentic.knowledge.write`.
     */
    restore: op.knowledgeEntryRevisionsRestore,
  },
  knowledgeIndex: {
    /**
     * Get a knowledge index summary.
     *
     * Get the organization’s embedding profile and visible publication counts.
     *
     * Requires the permissions `agentic.knowledge.read`.
     */
    get: op.knowledgeIndexGet,
  },
  knowledgePublications: {
    /**
     * Get a knowledge publication receipt.
     *
     * Poll the current lifecycle and timestamps of a publication.
     *
     * Requires one of the permissions `agentic.knowledge.publish`, `agentic.knowledge.read`.
     */
    get: op.knowledgePublicationsGet,
    /**
     * List knowledge publication receipts.
     *
     * List publication receipts for an entry.
     *
     * Requires the permissions `agentic.knowledge.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.knowledgePublicationsList,
  },
  knowledgeTopics: {
    /**
     * Create a knowledge topic.
     *
     * Create an organization knowledge topic.
     *
     * Requires the permissions `agentic.knowledge.write`.
     */
    create: op.knowledgeTopicsCreate,
    /**
     * Delete a knowledge topic.
     *
     * Removes a topic when it is unused by both draft and published knowledge.
     *
     * Requires the permissions `agentic.knowledge.delete`.
     */
    delete: op.knowledgeTopicsDelete,
    /**
     * Get a knowledge topic.
     *
     * Get a knowledge topic and its optional inventory product reference.
     *
     * Requires the permissions `agentic.knowledge.read`.
     */
    get: op.knowledgeTopicsGet,
    /**
     * List knowledge topics.
     *
     * List topics used to organize knowledge entries.
     *
     * Requires the permissions `agentic.knowledge.read`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.knowledgeTopicsList,
    /**
     * Update a knowledge topic.
     *
     * Update the supplied fields of a knowledge topic.
     *
     * Requires the permissions `agentic.knowledge.write`.
     */
    update: op.knowledgeTopicsUpdate,
  },
} as const;
