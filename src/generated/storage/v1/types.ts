// Generated from the GatherDeal public API contracts. Do not edit.

/**
 * Encoding of the converted audio.
 */
export type AudioFormat = "aac" | (string & {});

/**
 * Encoding of the converted audio.
 */
export type AudioFormatParam = "aac";

/**
 * Duration and loudness waveform of the audio, when available.
 */
export interface AudioInfo {
  /**
   * DurationMs is the playing time in milliseconds, absent until known.
   */
  duration_ms?: number;
  kind: "audio";
  /**
   * Waveform is 100 loudness values from 0 to 255, over equal windows.
   */
  waveform?: number[];
}

/**
 * Format to request for converted audio.
 */
export interface AudioSelector {
  /**
   * Format is the encoding of the converted audio.
   */
  format: AudioFormatParam;
  kind: "audio";
}

/**
 * Format to request for converted audio.
 */
export interface AudioSelectorOutput {
  /**
   * Format is the encoding of the converted audio.
   */
  format: AudioFormat;
  kind: "audio";
}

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

export interface CreateFileUploadParam {
  /**
   * Filename is the name a download of the file is offered under.
   */
  filename: string;
  /**
   * MimeType is the declared type; storage records the detected one.
   */
  mime_type: string;
  /**
   * Size is the exact number of bytes, 1 B to 200 MiB.
   */
  size: number;
}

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
 * Status of the requested rendition. If ready, the URL serves the rendition.
 * If processing, retry after retry_after_ms milliseconds. If failed, do not
 * retry. If ineligible and a URL is present, display the original at that URL;
 * no other size is generated for this file. If omitted, the status could not
 * be retrieved in time.
 */
export type DerivativeStatus = "failed" | "ineligible" | "processing" | "ready" | (string & {});

/**
 * Content category of the original file or one of its variants.
 */
export type FileKind = "archive" | "audio" | "document" | "image" | "other" | "unknown" | "video" | (string & {});

export interface FileRead {
  /**
   * DerivativeStatus is absent without a selector, and when the state could
   * not be read in time.
   */
  derivative_status?: DerivativeStatus;
  /**
   * DetectedKind is the kind the scan found in the bytes; absent until a scan
   * is done, and when only the state of an upload is told.
   */
  detected_kind?: FileKind;
  /**
   * DetectedMimeType is the media type the scan found in the bytes; absent as
   * detected_kind is.
   */
  detected_mime_type?: string;
  /**
   * ExpiresAt is when url stops working.
   */
  expires_at?: string;
  /**
   * FileID is the file of the item.
   */
  file_id: string;
  /**
   * FileStatus is the state of the file's bytes.
   */
  file_status: FileStatus;
  /**
   * IsScanned says the scan has finished or given up.
   */
  is_scanned: boolean;
  /**
   * Media describes what the file holds.
   */
  media: AudioInfo | GenericFileInfo | ImageInfo | UnknownMediaInfo | VideoInfo;
  /**
   * MimeType is the media type of the file.
   */
  mime_type: string;
  /**
   * Requested is the selector of the item.
   */
  requested?: AudioSelectorOutput | ImageSelectorOutput | UnknownMediaSelector;
  /**
   * Resolved is the rendition that url serves; without it url serves the
   * original.
   */
  resolved?: AudioSelectorOutput | ImageSelectorOutput | UnknownMediaSelector;
  /**
   * RetryAfterMs is how long to wait before asking again for the rendition.
   */
  retry_after_ms?: number;
  /**
   * SizeBytes is the size of the file.
   */
  size_bytes: number;
  /**
   * URL is opaque: do not parse or build it. It is sent together with
   * expires_at or not at all.
   */
  url?: string;
}

export interface FileReadItem {
  /**
   * Disposition asks how the URL is to be treated; inline when missing.
   */
  disposition?: ReadDisposition;
  /**
   * FileID is the file to read.
   */
  file_id: string;
  /**
   * Selector names a rendition; without it the original is read.
   */
  selector?: AudioSelector | ImageSelector;
}

/**
 * State of the file's contents. An unavailable file is missing from storage.
 */
export type FileStatus = "awaiting_upload" | "processing" | "ready" | "unavailable" | (string & {});

/**
 * Send the file contents to this URL in a single request without your API
 * credential.
 */
export interface FileUploadTarget {
  /**
   * ExpiresAt is when url stops working.
   */
  expires_at: string;
  /**
   * Headers are sent unchanged; Host and Content-Length are the client's own.
   */
  headers: Record<string, string>;
  /**
   * Method is the HTTP method of the request.
   */
  method: string;
  /**
   * URL is opaque: do not parse or build it.
   */
  url: string;
}

/**
 * Details for a file other than an image, audio or video.
 */
export interface GenericFileInfo {
  kind: "file";
}

/**
 * Encoding of the resized image.
 */
export type ImageFormat = "jpeg" | "webp" | (string & {});

/**
 * Encoding of the resized image.
 */
export type ImageFormatParam = "jpeg" | "webp";

/**
 * Dimensions of the image as displayed, when known.
 */
export interface ImageInfo {
  /**
   * Height is in pixels, absent until known.
   */
  height?: number;
  kind: "image";
  /**
   * Width is in pixels, absent until known.
   */
  width?: number;
}

/**
 * Size and format to request for a resized image.
 */
export interface ImageSelector {
  /**
   * Format is the encoding of the resized image.
   */
  format: ImageFormatParam;
  kind: "image";
  /**
   * Size bounds the long edge of the image.
   */
  size: ImageSizeParam;
}

/**
 * Size and format to request for a resized image.
 */
export interface ImageSelectorOutput {
  /**
   * Format is the encoding of the resized image.
   */
  format: ImageFormat;
  kind: "image";
  /**
   * Size bounds the long edge of the image.
   */
  size: ImageSize;
}

/**
 * Maximum length of the longer edge in pixels: nano 32, mini 96, small 256,
 * medium 640, large 1280, xlarge 1920. Use orig for the original dimensions.
 * Images are never enlarged.
 */
export type ImageSize = "large" | "medium" | "mini" | "nano" | "orig" | "small" | "xlarge" | (string & {});

/**
 * Maximum length of the longer edge in pixels: nano 32, mini 96, small 256,
 * medium 640, large 1280, xlarge 1920. Use orig for the original dimensions.
 * Images are never enlarged.
 */
export type ImageSizeParam = "large" | "medium" | "mini" | "nano" | "orig" | "small" | "xlarge";

/**
 * Outcome of one item of a batch in which each item succeeds or fails on its
 * own: data when it succeeded, problem when it failed.
 */
export interface ItemResultFileRead {
  /**
   * Result of a successful item.
   */
  data?: FileRead;
  /**
   * Position of the item in the request, from 0.
   */
  index: number;
  /**
   * Whether the item succeeded.
   */
  ok: boolean;
  /**
   * Why a failed item failed.
   */
  problem?: ItemResultProblem;
}

/**
 * The query, path or header parameter that a violation is about.
 */
export interface ItemResultParameter {
  /**
   * Part of the request that holds the parameter.
   */
  in: ParamIn;
  /**
   * Name of the parameter.
   */
  name: string;
}

/**
 * Why one item of a batch failed. The text is always English.
 */
export interface ItemResultProblem {
  /**
   * Stable error code.
   */
  code: string;
  /**
   * Explanation of this occurrence.
   */
  detail?: string;
  /**
   * More data about the problem, shaped by its code.
   */
  details?: unknown;
  /**
   * Invalid values of the item.
   */
  errors?: ItemResultViolation[];
  /**
   * Milliseconds to wait before sending the item again.
   */
  retry_after_ms?: number;
  /**
   * Whether the same item may succeed if sent again.
   */
  retryable: boolean;
  /**
   * HTTP status that the problem corresponds to.
   */
  status: number;
  /**
   * Short summary of the kind of problem.
   */
  title: string;
  /**
   * URI that identifies the kind of problem.
   */
  type: string;
}

/**
 * One invalid value in a failed item, identified by pointer (relative to the
 * item, "#" is the item itself) or by parameter.
 */
export interface ItemResultViolation {
  /**
   * Explanation of the violation.
   */
  detail: string;
  /**
   * Request parameter that holds the value.
   */
  parameter?: ItemResultParameter;
  /**
   * Values of the rule.
   */
  params?: ItemResultViolationParams;
  /**
   * JSON pointer to the value within the item.
   */
  pointer?: string;
  /**
   * Validation rule that was broken.
   */
  rule: Rule;
}

/**
 * Values of the validation rule that was broken, such as its limits or the
 * allowed values.
 */
export interface ItemResultViolationParams {
  /**
   * Allowed values.
   */
  allowed?: string[];
  /**
   * Required format.
   */
  format?: string;
  /**
   * Largest allowed value.
   */
  max?: number;
  /**
   * Latest allowed date.
   */
  max_date?: string;
  /**
   * Largest allowed length.
   */
  max_length?: number;
  /**
   * Smallest allowed value.
   */
  min?: number;
  /**
   * Earliest allowed date.
   */
  min_date?: string;
  /**
   * Smallest allowed length.
   */
  min_length?: number;
}

/**
 * Outcome of every item of a batch in which each item succeeds or fails on its
 * own.
 */
export interface ItemResultsFileRead {
  items: ItemResultFileRead[];
}

/**
 * ParamIn is the location of a request parameter.
 */
export type ParamIn = "header" | "path" | "query" | (string & {});

/**
 * Details of the QUOTA_EXCEEDED error.
 */
export interface QuotaExceededDetails {
  /**
   * The organization's limit.
   */
  limit: number;
  /**
   * Quota code, as the owning service declares it (for example "contacts").
   */
  quota: string;
  /**
   * Amount this request would have added.
   */
  requested: number;
  /**
   * Usage before this request.
   */
  used: number;
}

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

/**
 * How to handle the file at the URL: display it inline or download it.
 * Unchecked file types and types that cannot be displayed safely always
 * require a download.
 */
export type ReadDisposition = "attachment" | "inline";

/**
 * List of 1 to 100 public files to read, with optional rendition and display
 * preferences for each file.
 */
export interface ReadPublicFilesParam {
  /**
   * From 1 to 100 items.
   */
  items: FileReadItem[];
}

/**
 * Rule is the closed set of violation rules.
 */
export type Rule = "blank_value" | "duplicate_language" | "enum" | "format" | "invalid" | "max" | "max_items" | "max_length" | "min" | "min_items" | "min_length" | "non_canonical_language" | "null_map" | "null_value" | "pattern" | "required" | "type" | "unique" | "unknown_field" | (string & {});

export interface UnknownMediaInfo {
  kind: "unknown";
  wire_kind: string;
}

export interface UnknownMediaSelector {
  kind: "unknown";
  wire_kind: string;
}

/**
 * Dimensions and duration of the video, when known.
 */
export interface VideoInfo {
  /**
   * DurationMs is the playing time in milliseconds, absent until known.
   */
  duration_ms?: number;
  /**
   * Height is in pixels, absent until known.
   */
  height?: number;
  kind: "video";
  /**
   * Width is in pixels, absent until known.
   */
  width?: number;
}
