// Generated from the locked public CRM v1 OpenAPI contract by scripts/generate-crm-snapshot-schemas.mjs.
import type { ContactSnapshot, DealSnapshot } from "./generated/crm/v1/types.js";

const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

type ValidationFailure = { success: false; error: TypeError };

function invalid(field: string): ValidationFailure {
  return { success: false, error: new TypeError(`Invalid ${field}`) };
}

export const ContactSnapshotSchema = {
  safeParse(raw: unknown): { success: true; data: ContactSnapshot } | ValidationFailure {
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return invalid("ContactSnapshot");
    const { id, revision, kind, is_archived } = raw as Record<string, unknown>;
    if (typeof id !== "string" || !UUID.test(id)) return invalid("ContactSnapshot.id");
    if (typeof revision !== "number" || !Number.isInteger(revision)) return invalid("ContactSnapshot.revision");
    if (kind !== "personal" && kind !== "company") return invalid("ContactSnapshot.kind");
    if (typeof is_archived !== "boolean") return invalid("ContactSnapshot.is_archived");
    return { success: true, data: { id, revision, kind, is_archived } };
  },
};

export const DealSnapshotSchema = {
  safeParse(raw: unknown): { success: true; data: DealSnapshot } | ValidationFailure {
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return invalid("DealSnapshot");
    const { id, revision, pipeline_id, stage_id } = raw as Record<string, unknown>;
    if (typeof id !== "string" || !UUID.test(id)) return invalid("DealSnapshot.id");
    if (typeof revision !== "number" || !Number.isInteger(revision)) return invalid("DealSnapshot.revision");
    if (typeof pipeline_id !== "string" || !UUID.test(pipeline_id)) return invalid("DealSnapshot.pipeline_id");
    if (typeof stage_id !== "string" || !UUID.test(stage_id)) return invalid("DealSnapshot.stage_id");
    return { success: true, data: { id, revision, pipeline_id, stage_id } };
  },
};
