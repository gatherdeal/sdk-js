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
       * Returns the hours that apply to the outlet on each date, its own or the organization's.
       *
       * Requires the permissions `identity.outlet.read`.
       */
      get: op.outletsOpeningDaysGet,
    },
  },
} as const;
