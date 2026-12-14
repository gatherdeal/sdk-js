import { ContactSnapshotSchema, DealSnapshotSchema } from "./crm-snapshot-schemas.js";
import { applyEntityPatch, isPatchOp } from "./feed-patch.js";
import type { AppliedPatch } from "./feed-patch.js";
import type { ContactSnapshot, ContactUpdated, CRMEvent, DealSnapshot, DealUpdated } from "./generated/crm/v1/types.js";

export function applyContactUpdated(raw: unknown, event: ContactUpdated): AppliedPatch<ContactSnapshot> {
  return applyEntityPatch(raw, event.data, ContactSnapshotSchema);
}

export function applyDealUpdated(raw: unknown, event: DealUpdated): AppliedPatch<DealSnapshot> {
  return applyEntityPatch(raw, event.data, DealSnapshotSchema);
}

const lifecycleTypes = {
  contact: ["crm.contact.created", "crm.contact.updated", "crm.contact.deleted", "crm.contact.merged"],
  deal: ["crm.deal.created", "crm.deal.updated", "crm.deal.deleted"],
} as const satisfies Record<string, readonly CRMEvent["type"][]>;

export type CRMFeedEntity = keyof typeof lifecycleTypes;
export type CRMFeedEntities = readonly [CRMFeedEntity, ...CRMFeedEntity[]];

export function selectCRMFeedTypes(entities: unknown): readonly CRMEvent["type"][] {
  if (!Array.isArray(entities) || entities.length === 0) {
    throw new TypeError("crm.events.subscribe: select at least one entity");
  }
  const types = new Set<CRMEvent["type"]>();
  for (const entity of entities as readonly unknown[]) {
    if (entity !== "contact" && entity !== "deal") {
      throw new TypeError('crm.events.subscribe: entities must be "contact" or "deal"');
    }
    for (const type of lifecycleTypes[entity]) types.add(type);
  }
  return [...types];
}

const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
const isUUID = (value: unknown): value is string => typeof value === "string" && UUID.test(value);
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function isSnapshot(value: Record<string, unknown>, contact: boolean): boolean {
  return isUUID(value.id) && Number.isInteger(value.revision) && (contact
    ? typeof value.kind === "string" && typeof value.is_archived === "boolean"
    : isUUID(value.pipeline_id) && isUUID(value.stage_id));
}

/** Validates the public CRM wire union, retaining fields added by newer servers. */
export function parseCRMEvent(value: unknown): CRMEvent {
  const valid = () => {
    if (!isObject(value) || typeof value.id !== "string" || !isUUID(value.organization_id) ||
        typeof value.timestamp !== "string" || !DATE_TIME.test(value.timestamp) ||
        !Number.isFinite(Date.parse(value.timestamp)) || !isObject(value.data)) {
      return false;
    }
    const data = value.data;
    if (!isUUID(data.id) || !Number.isInteger(data.revision)) return false;
    switch (value.type) {
      case "crm.contact.created": return isSnapshot(data, true);
      case "crm.deal.created": return isSnapshot(data, false);
      case "crm.contact.deleted":
      case "crm.deal.deleted": return true;
      case "crm.contact.merged": return data.merged_into_id === undefined || isUUID(data.merged_into_id);
      case "crm.contact.updated":
      case "crm.deal.updated": return Number.isInteger(data.base_revision) &&
        Array.isArray(data.patch) && data.patch.every(isPatchOp) &&
        (data.object === undefined || (isObject(data.object) && isSnapshot(data.object, value.type === "crm.contact.updated")));
      default: return false;
    }
  };
  if (!valid()) throw new TypeError("Invalid CRM event payload");
  return value as CRMEvent;
}
