// Usage: node scripts/generate-crm-snapshot-schemas.mjs <public CRM v1 OpenAPI JSON>
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2];
if (!file) throw new Error("Pass the CRM v1 public OpenAPI JSON file");
const contract = readFileSync(file);
const lock = JSON.parse(readFileSync(new URL("../generated.lock.json", import.meta.url), "utf8"));
const crm = lock.services.find(({ service, version }) => service === "crm" && version === "v1");
if (createHash("sha256").update(contract).digest("hex") !== crm?.contract_sha256) {
  throw new Error("CRM OpenAPI JSON does not match generated.lock.json");
}
const { schemas } = JSON.parse(contract).components;

function fieldCheck(field, schema) {
  const keys = Object.keys(schema).filter((key) => key !== "description").sort().join(",");
  if (keys === "$ref" && schema.$ref === "#/components/schemas/ContactKind") {
    return fieldCheck(field, schemas.ContactKind);
  }
  if (keys === "enum,type" && schema.type === "string" && schema.enum.every((item) => typeof item === "string")) {
    return schema.enum.map((item) => `${field} !== ${JSON.stringify(item)}`).join(" && ");
  }
  if (keys === "type" && schema.type === "boolean") return `typeof ${field} !== "boolean"`;
  if (keys === "format,type" && schema.type === "string" && schema.format === "uuid") {
    return `typeof ${field} !== "string" || !UUID.test(${field})`;
  }
  if (keys === "format,type" && schema.type === "integer" && schema.format === "int64") {
    return `typeof ${field} !== "number" || !Number.isInteger(${field})`;
  }
  throw new Error(`Unsupported CRM snapshot field schema for ${field}`);
}

function render(name) {
  const { description, type, properties, required, ...extra } = schemas[name];
  const fields = Object.keys(properties);
  if (Object.keys(extra).length || type !== "object" || !Array.isArray(required) ||
      !required.every((field) => fields.includes(field)) || !fields.every((field) => /^[a-z_]+$/.test(field))) {
    throw new Error(`Unsupported CRM snapshot schema for ${name}`);
  }
  const checks = fields.map((field) => {
    const check = fieldCheck(field, properties[field]);
    const condition = required.includes(field) ? check : `${field} !== undefined && (${check})`;
    return `    if (${condition}) return invalid("${name}.${field}");`;
  }).join("\n");
  const data = fields.map((field) => required.includes(field) ? field
    : `...(${field} === undefined ? {} : { ${field} })`).join(", ");
  return `export const ${name}Schema = {
  safeParse(raw: unknown): { success: true; data: ${name} } | ValidationFailure {
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return invalid("${name}");
    const { ${fields.join(", ")} } = raw as Record<string, unknown>;
${checks}
    const data = { ${data} } as const;
    return { success: true, data: data satisfies CompleteSnapshot<${name}, typeof data> };
  },
};
`;
}

const names = ["ContactSnapshot", "DealSnapshot"];
const source = `// Generated from the locked public CRM v1 OpenAPI contract by scripts/generate-crm-snapshot-schemas.mjs.
import type { ${names.join(", ")} } from "./generated/crm/v1/types.js";

const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

type ValidationFailure = { success: false; error: TypeError };
// Fail typechecking if the generated DTO adds a field absent from the validator.
type CompleteSnapshot<Snapshot, Parsed> = Snapshot & Record<Exclude<keyof Snapshot, keyof Parsed>, never>;

function invalid(field: string): ValidationFailure {
  return { success: false, error: new TypeError(\`Invalid \${field}\`) };
}

${names.map(render).join("\n")}`;
writeFileSync(new URL("../src/crm-snapshot-schemas.ts", import.meta.url), source);
