// Generated from the GatherDeal public API contracts. Do not edit.

import * as op from "./operations.js";

/** The form API, version v1. */
export const service = {
  name: "form",
  version: "v1",
  baseURL: "https://api.gatherdeal.ai/form",
} as const;

/** Operations by member path. */
export const operations = {
  publishedForms: {
    /**
     * Evaluate Form
     *
     * Checks partial answers and returns which questions to show, require or clear. It does not save a response.
     *
     * Organization API keys are not accepted.
     */
    evaluate: op.publishedFormsEvaluate,
    /**
     * Get a rendered form.
     *
     * Returns the current form in one available language, with the questions to show and require before any answers are given. The public API does not take file uploads. Send visitors to the hosted page at hosted_url for a form with file questions.
     *
     * Organization API keys are not accepted.
     */
    get: op.publishedFormsGet,
    /**
     * Submit Response
     *
     * Saves a completed response and returns its ID in `id`. Retry with the same Idempotency-Key and request body to recover that ID.
     *
     * Organization API keys are not accepted.
     */
    submit: op.publishedFormsSubmit,
  },
} as const;
