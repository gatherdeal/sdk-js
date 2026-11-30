export type FeedPatchOp =
  | { op: "add" | "replace"; path: string; value: unknown }
  | { op: "remove"; path: string };

export interface FeedUpdatedData {
  id: string | { toString(): string };
  base_revision: number;
  revision: number;
  patch: readonly FeedPatchOp[];
}

export interface AppliedPatch<T> {
  raw: unknown;
  value: T;
}

export class FeedPatchMismatchError extends Error {
  override readonly name = "FeedPatchMismatchError";
}

const POINTER = /^(?:\/(?:[^~/]|~[01])*)*(?![\s\S])/;

export function isPatchOp(value: unknown): value is FeedPatchOp {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const { op, path } = value as Partial<FeedPatchOp>;
  if (typeof path !== "string" || !POINTER.test(path)) return false;
  const count = Object.keys(value).length;
  return op === "remove" ? count === 2
    : (op === "add" || op === "replace") && count === 3 && Object.hasOwn(value, "value");
}

function container(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null) throw new FeedPatchMismatchError("Patch path has no parent");
  return value as Record<string, unknown>;
}

function arrayIndex(array: readonly unknown[], token: string, add: boolean): number {
  if (add && token === "-") return array.length;
  const index = /^(0|[1-9]\d*)$/.test(token) ? Number(token) : NaN;
  if (!Number.isSafeInteger(index) || index >= array.length + Number(add)) {
    throw new FeedPatchMismatchError("Patch array index is out of bounds");
  }
  return index;
}

function apply(raw: unknown, patch: FeedPatchOp): unknown {
  if (!isPatchOp(patch)) throw new FeedPatchMismatchError("Invalid patch operation");
  if (patch.path === "") return patch.op === "remove" ? undefined : structuredClone(patch.value);
  const path = patch.path.slice(1).split("/").map((token) => token.replace(/~1/g, "/").replace(/~0/g, "~"));
  const key = path.pop()!;
  let current = raw;
  for (const token of path) {
    const parent = container(current);
    const member = Array.isArray(parent) ? arrayIndex(parent, token, false) : token;
    if (!Object.hasOwn(parent, member)) throw new FeedPatchMismatchError("Patch path does not exist");
    current = parent[member];
  }
  const parent = container(current);
  if (Array.isArray(parent)) {
    const index = arrayIndex(parent, key, patch.op === "add");
    if (patch.op === "remove") parent.splice(index, 1);
    else parent.splice(index, patch.op === "replace" ? 1 : 0, structuredClone(patch.value));
  } else {
    if (patch.op !== "add" && !Object.hasOwn(parent, key)) throw new FeedPatchMismatchError("Patch member does not exist");
    if (patch.op === "remove") delete parent[key];
    else Object.defineProperty(parent, key, {
      value: structuredClone(patch.value), writable: true, configurable: true, enumerable: true,
    });
  }
  return raw;
}

interface PatchSchema<T> {
  safeParse(raw: unknown): { success: true; data: T } | { success: false; error: unknown };
}

function matches(raw: unknown, id: string, revision: number): boolean {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return false;
  const entity = raw as { id?: unknown; revision?: unknown };
  return entity.id === id && entity.revision === revision;
}

export function applyEntityPatch<T>(raw: unknown, data: FeedUpdatedData, schema: PatchSchema<T>): AppliedPatch<T> {
  const id = String(data.id);
  if (!matches(raw, id, data.base_revision)) throw new FeedPatchMismatchError("Patch base id or revision does not match");
  let result: unknown;
  try {
    result = structuredClone(raw);
    for (const patch of data.patch) result = apply(result, patch);
  } catch (cause) {
    if (cause instanceof FeedPatchMismatchError) throw cause;
    throw new FeedPatchMismatchError("Invalid patch", { cause });
  }
  if (!matches(result, id, data.revision)) throw new FeedPatchMismatchError("Patch result id or revision does not match");
  const parsed = schema.safeParse(result);
  if (!parsed.success) throw new FeedPatchMismatchError("Patched entity failed validation", { cause: parsed.error });
  return { raw: result, value: parsed.data };
}
