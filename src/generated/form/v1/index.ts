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
  definitionRevisions: {
    /**
     * Get a form revision.
     *
     * Returns the questions and settings of one published revision of a form. A revision never changes. Earlier and withdrawn revisions stay readable.
     *
     * Requires one of the permissions `form.definition.read`, `form.definition.write`.
     */
    get: op.definitionRevisionsGet,
  },
  definitions: {
    /**
     * Get a form definition.
     *
     * Returns one form. Read the revision named by current_revision_id for the published questions.
     *
     * Requires one of the permissions `form.definition.read`, `form.definition.write`.
     */
    get: op.definitionsGet,
    /**
     * List form definitions.
     *
     * Lists the forms at the outlets you can access, newest first, including forms that are not published. Read the revision named by current_revision_id for the published questions.
     *
     * Requires one of the permissions `form.definition.read`, `form.definition.write`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.definitionsList,
  },
  publishedFormUploads: {
    /**
     * Continue Upload
     *
     * Returns the link to send the file to, or where the upload stands. Ask again after sending the file, also when you do not know whether it arrived. Use the ID in the form's answer once the state is ready.
     *
     * Organization API keys are not accepted.
     */
    continue: op.publishedFormUploadsContinue,
    /**
     * Create a published form upload.
     *
     * Reserves one file for a published form. Keep the returned ID private: it is the only proof that the file is yours. Then ask for the upload link and send the file within an hour. The request body is at most 8 KiB. Retry with the same Idempotency-Key and request body to recover the ID. Once the reservation has ended, start again with a new Idempotency-Key.
     *
     * Organization API keys are not accepted.
     */
    create: op.publishedFormUploadsCreate,
  },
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
     * Returns the current form in one available language, with the questions to show and require before any answers are given. A file question takes files while its upload.is_available is true: reserve each with POST /v1/uploads, then send it as POST /v1/uploads/continue says.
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
  responses: {
    /**
     * Create a form response list item.
     *
     * Saves a response to a published form and returns its ID in `id`. Only an organization API key can call it. A form with a required file upload question cannot be answered this way. Retry with the same Idempotency-Key and request body to recover that ID.
     *
     * Requires the permissions `form.response.write`.
     */
    create: op.responsesCreate,
    /**
     * Get a form response list item.
     *
     * Returns one response with its answers. Question and choice texts are those of the revision that was answered.
     *
     * Requires one of the permissions `form.response.read`, `form.response.write`.
     */
    get: op.responsesGet,
    /**
     * List form response list items.
     *
     * Lists the responses at the outlets you can access, newest first, without their answers. Pass form_id to list the responses of one form.
     *
     * Requires one of the permissions `form.response.read`, `form.response.write`.
     *
     * Use `for await` to iterate over all results.
     */
    list: op.responsesList,
  },
} as const;
