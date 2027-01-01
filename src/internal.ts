import { problems as appointmentProblems } from "./generated/appointment/v1/errors.js";
import { operations as appointmentOperations, service as appointmentService } from "./generated/appointment/v1/index.js";
import { problems as crmProblems } from "./generated/crm/v1/errors.js";
import { operations as crmOperations, service as crmService } from "./generated/crm/v1/index.js";
import { problems as identityProblems } from "./generated/identity/v1/errors.js";
import { operations as identityOperations, service as identityService } from "./generated/identity/v1/index.js";
import { problems as storageProblems } from "./generated/storage/v1/errors.js";
import { operations as storageOperations, service as storageService } from "./generated/storage/v1/index.js";
import { problems as whatsappProblems } from "./generated/whatsapp/v1/errors.js";
import { operations as whatsappOperations, service as whatsappService } from "./generated/whatsapp/v1/index.js";
import { deepFreeze } from "./runtime.js";

export type {
  APIErrorShape, DelegatedAccessErrorCode, EmptyParams, ErrorGuard, JsonKind, Method, Methods,
  Operation, Pagination, Parameter, ParameterEncoding, ProblemInfo,
} from "./generated/operation.js";

export const operations = deepFreeze({ appointment: appointmentOperations, crm: crmOperations, identity: identityOperations, storage: storageOperations, whatsapp: whatsappOperations });
export const problems = deepFreeze({ appointment: appointmentProblems, crm: crmProblems, identity: identityProblems, storage: storageProblems, whatsapp: whatsappProblems });
export const service = deepFreeze({ appointment: appointmentService, crm: crmService, identity: identityService, storage: storageService, whatsapp: whatsappService });
