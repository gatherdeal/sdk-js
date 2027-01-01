// Generated from the GatherDeal public API contracts. Do not edit.

import * as op from "./operations.js";

/** The storage API, version v1. */
export const service = {
  name: "storage",
  version: "v1",
  baseURL: "https://api.gatherdeal.ai/storage",
} as const;

/** Operations by member path. */
export const operations = {
  files: {
    /**
     * Read Public Files
     *
     * Answers the state of 1 to 100 files of the caller's organization and, for each one that has its bytes, a download URL valid for one to two hours. A file the caller may not read is not found, also the caller's own upload. Treat the URL as opaque and do not store it.
     *
     * Requires the permissions `storage.file.read`.
     */
    read: op.filesRead,
    /**
     * Create File Upload
     *
     * Creates a file at the outlet of the call and returns where to PUT its bytes, once and with exactly the declared size. A 412 or 409 answer to the PUT, or a lost one, does not say whether the bytes are there: read the state of the file. The PUT URL ends one hour after creation. Without bytes the file is removed after about 75 minutes. The file holds its space from creation on; a removed upload without bytes holds it until that cleanup. Repeating with the same Idempotency-Key returns the same file: a new URL for the rest of the first hour while the bytes are awaited, none once they arrived, not found once the file is gone.
     *
     * A retry returns the current state of the same resource.
     *
     * Requires the permissions `storage.file.upload`.
     */
    upload: op.filesUpload,
  },
} as const;
