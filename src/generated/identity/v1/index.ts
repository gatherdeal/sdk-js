// Generated from the GatherDeal public API contracts. Do not edit.

import * as op from "./operations.js";

/** The identity API, version v1. */
export const service = {
  name: "identity",
  version: "v1",
  baseURL: "https://api.gatherdeal.ai/identity",
} as const;

/** Operations by member path. */
export const operations = {
  organizations: {
    openingDays: {
      /**
       * Get an organization opening days.
       *
       * Returns the hours that apply to the organization on each local date from from to to, both included, at most 62 dates. Precedence is already applied: the organization's special day covering a date, else its normal week. A closed day has empty intervals and a level; special_day, when present, is the reason, with its name and the public holiday it answers. Without special_day the normal week closes it. A public holiday nobody decided is open as normal. No level means no hours are stated, which differs from closed. Outlets can differ: ask the outlet's opening days for one outlet.
       *
       * Requires the permissions `identity.organization.read`.
       */
      get: op.organizationsOpeningDaysGet,
    },
  },
  outlets: {
    /**
     * Get an outlet.
     *
     * Retrieves one outlet by ID. Use when the outlet ID is known and its details are needed.
     *
     * Requires the permissions `identity.outlet.read`.
     *
     * Credentials are optional.
     */
    get: op.outletsGet,
    /**
     * List outlets.
     *
     * Lists the outlets the caller may access within the authorized organization. Use when finding an outlet or its ID.
     *
     * Requires the permissions `identity.outlet.read`.
     *
     * Credentials are optional.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.outletsList,
    openingDays: {
      /**
       * Get an opening days.
       *
       * Returns the hours that apply to the outlet on each local date from from to to, both included, at most 62 dates. Precedence is already applied: the outlet's special day covering a date, else the organization's, else the outlet's own week, else the organization's week. A closed day has empty intervals and a level; special_day, when present, is the reason, with its name and the public holiday it answers. Without special_day the normal week closes it. A public holiday nobody decided is open as normal. No level means no hours are stated, which differs from closed.
       *
       * Requires the permissions `identity.outlet.read`.
       */
      get: op.outletsOpeningDaysGet,
    },
  },
} as const;
