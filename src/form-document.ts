/**
 * Reads the parts of a response the controller uses. A missing required member
 * is reported through `invalid`; a limit that cannot be read is left out.
 */
import type { InvalidResponseError } from "./errors.js";

export type Invalid = (message: string) => InvalidResponseError;

export type Value = string | number | boolean | readonly string[];

export const KINDS = ["text", "email", "phone", "integer", "decimal", "date", "boolean", "single_choice", "multi_choice"] as const;
export type Kind = (typeof KINDS)[number];

export interface Field {
  readonly id: string;
  readonly prompt: string;
  readonly help?: string;
  /** Undefined for a kind this version does not know. */
  readonly kind?: Kind;
  readonly wireKind: string;
  readonly answerable: boolean;
  readonly options: readonly { readonly id: string; readonly label: string }[];
  /** The kind's limits, under the names a question has. */
  readonly extra: Readonly<Record<string, string | number | boolean>>;
  /** The wording-independent part of the question, for comparing revisions. */
  readonly spec: string;
}

export interface Document {
  readonly revisionId: string;
  readonly title: string;
  readonly locale: string;
  readonly locales: readonly string[];
  readonly hostedUrl: string;
  readonly captureUtm: readonly string[];
  readonly dependsOn: ReadonlySet<string>;
  readonly steps: readonly { readonly title?: string; readonly fields: readonly Field[] }[];
  readonly evaluation: Evaluation;
}

export interface ServerViolation {
  readonly fieldId?: string;
  readonly code: string;
  readonly scalarCode?: string;
  readonly message?: string;
}

export interface Evaluation {
  readonly visible: ReadonlySet<string>;
  readonly required: ReadonlySet<string>;
  readonly violations: readonly ServerViolation[];
}

type Json = Readonly<Record<string, unknown>>;

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

function object(value: unknown, what: string, invalid: Invalid): Json {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw invalid(`${what} is not an object`);
  return value as Json;
}

function text(value: unknown, what: string, invalid: Invalid): string {
  if (typeof value !== "string") throw invalid(`${what} is missing`);
  return value;
}

function array(value: unknown, what: string, invalid: Invalid): readonly unknown[] {
  if (!Array.isArray(value)) throw invalid(`${what} is missing`);
  return value;
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function readViolation(value: Json): ServerViolation {
  return {
    code: String(value.code),
    ...(typeof value.field_id === "string" ? { fieldId: value.field_id } : {}),
    ...(typeof value.scalar_code === "string" ? { scalarCode: value.scalar_code } : {}),
    ...(typeof value.message === "string" && value.message !== "" ? { message: value.message } : {}),
  };
}

export function readEvaluation(value: unknown, invalid: Invalid): Evaluation {
  const data = object(value, "evaluation", invalid);
  const ids = (name: string) => new Set(array(data[name], name, invalid).map((id) => text(id, name, invalid)));
  array(data.discard, "discard", invalid);
  return {
    visible: ids("visible"),
    required: ids("required"),
    violations: array(data.violations, "violations", invalid).map((item) => {
      const violation = object(item, "violation", invalid);
      text(violation.code, "violation code", invalid);
      return readViolation(violation);
    }),
  };
}

function readLimits(kind: Kind, spec: Json, presentation: unknown, unit: unknown): Field["extra"] {
  const extra: Record<string, string | number | boolean> = {};
  const take = (name: string, value: unknown, type: "string" | "number") => {
    if (typeof value === type) extra[name] = value as string | number;
  };
  switch (kind) {
    case "text":
      take("minLength", spec.min_length, "number");
      take("maxLength", spec.max_length, "number");
      if (presentation === "short" || presentation === "long") extra.presentation = presentation;
      break;
    case "integer":
      take("min", spec.min, "number");
      take("max", spec.max, "number");
      take("unit", unit, "string");
      if (presentation === "rating") extra.presentation = presentation;
      break;
    case "decimal":
      take("maxScale", spec.max_scale, "number");
      take("min", spec.min, "string");
      take("max", spec.max, "string");
      take("unit", unit, "string");
      break;
    case "date":
      take("min", spec.min, "string");
      take("max", spec.max, "string");
      break;
    case "boolean":
      extra.mustBeTrue = spec.is_true_required === true;
      break;
  }
  return extra;
}

/** JSON with object members in a fixed order. */
function stable(value: unknown): string {
  return JSON.stringify(value, (_key, item: unknown) =>
    typeof item === "object" && item !== null && !Array.isArray(item)
      ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => (a < b ? -1 : 1)))
      : item);
}

function readField(value: unknown, invalid: Invalid): Field {
  const field = object(value, "field", invalid);
  const spec = object(field.spec, "spec", invalid);
  const specKind = text(spec.kind, "spec.kind", invalid);
  const wireKind = specKind === "unknown" && typeof spec.wire_kind === "string" ? spec.wire_kind : specKind;
  const kind = KINDS.find((known) => known === specKind);
  const choice = kind === "single_choice" || kind === "multi_choice";
  const options = choice ? array(field.options, "options", invalid).map((item) => {
    const option = object(item, "option", invalid);
    return { id: text(option.id, "option id", invalid), label: text(option.label, "option label", invalid) };
  }) : [];
  return {
    id: text(field.id, "field id", invalid),
    prompt: text(field.prompt, "field prompt", invalid),
    ...(typeof field.help === "string" ? { help: field.help } : {}),
    ...(kind === undefined ? {} : { kind }),
    wireKind,
    answerable: field.answerable !== false,
    options,
    extra: kind === undefined ? {} : readLimits(kind, spec, field.presentation, field.unit),
    spec: stable(spec),
  };
}

export function readDocument(value: unknown, invalid: Invalid): Document {
  const form = object(value, "form", invalid);
  const locale = text(form.locale, "locale", invalid);
  const hostedUrl = text(form.hosted_url, "hosted_url", invalid);
  if (!/^https?:\/\//i.test(hostedUrl)) throw invalid("hosted_url is not a web address");
  const locales = strings(form.locales);
  return {
    revisionId: text(form.revision_id, "revision_id", invalid),
    title: text(form.title, "title", invalid),
    locale,
    locales: locales.length > 0 ? locales : [locale],
    hostedUrl,
    captureUtm: strings(form.capture_utm).filter((key) => UTM_KEYS.includes(key)),
    dependsOn: new Set(strings(form.depends_on)),
    steps: array(form.steps, "steps", invalid).map((item) => {
      const step = object(item, "step", invalid);
      return {
        ...(typeof step.title === "string" ? { title: step.title } : {}),
        fields: array(step.fields, "fields", invalid).map((field) => readField(field, invalid)),
      };
    }),
    evaluation: readEvaluation(form.evaluation, invalid),
  };
}
