// A proxy between the test site and the API, for making it misbehave.
//
//   node smoke/form-site/proxy.mjs <API base URL> [--port 4181]
//
// Point the site at it with ?api=http://127.0.0.1:<port>. With no rules every
// request and answer, preflights included, passes through.
//
// Rules are a JSON list that replaces the previous one; [] clears it:
//   curl -X PUT http://127.0.0.1:4181/__proxy -d '[{"do":"drop","times":1}]'
//   curl http://127.0.0.1:4181/__proxy
//
//   {"do":"kind","case":"optional"|"required"|"not_answerable"}
//       adds a question of an unknown kind to the form and its checks
//   {"do":"presentation","field_id"?:"..."}
//       gives every question, or one, an unknown presentation (on load)
//   {"do":"violation","on":"evaluate"|"submit","violation":{"code":"...","field_id"?:"...","message"?:"..."}}
//       evaluate: adds it to the real answer; submit: refuses with it, and the
//       API does not receive the submission
//   {"do":"drop"}
//       loses the answer of a submission the API has accepted
//   {"do":"limit","on"?:"...","seconds":20}
//       answers 429 with Retry-After; the API does not receive the request
//   {"do":"delay","on"?:"...","ms":3000}
//       waits before passing the request on
// "on" is "render", "evaluate" or "submit" (limit and delay: all without it).
// "times" limits a rule to that many matching requests.
//
// One line is logged per request: method, path, origin, whether Cookie and
// Authorization were sent, the idempotency key, the status and the rules used.
// Bodies, answers and query strings are not logged.
import { createServer, request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({ allowPositionals: true, options: { port: { type: "string", default: "4181" } } });
if (positionals.length !== 1) throw new Error("usage: proxy.mjs <API base URL> [--port 4181]");
const upstream = new URL(positionals[0]);
const prefix = upstream.pathname.replace(/\/+$/, "");
const INJECTED = "proxy-question";
let rules = [];

const body = async (stream) => Buffer.concat(await stream.toArray());

function routeOf(method, path) {
  if (method === "GET" && /\/v1\/forms\/[^/]+$/.test(path)) return "render";
  if (method !== "POST") return undefined;
  if (/\/v1\/revisions\/[^/]+\/evaluate$/.test(path)) return "evaluate";
  return /\/v1\/responses$/.test(path) ? "submit" : undefined;
}

/** The rules of one action for this request, counting down "times". */
function take(action, route, used, routes) {
  if (route === undefined) return [];
  const found = rules.filter((rule) => rule.do === action &&
    (routes === undefined ? rule.on === undefined || rule.on === route : routes.includes(route)));
  for (const rule of found) {
    used.push(action);
    if (rule.times !== undefined && --rule.times <= 0) rules = rules.filter((other) => other !== rule);
  }
  return found;
}

function forward(req, sent) {
  const headers = { ...req.headers, host: upstream.host };
  delete headers["accept-encoding"];
  delete headers.connection;
  const send = upstream.protocol === "https:" ? httpsRequest : httpRequest;
  return new Promise((resolve, reject) => {
    send(new URL(prefix + req.url, upstream), { method: req.method, headers }, resolve).on("error", reject).end(sent);
  });
}

function problem(res, status, code, extra = {}, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/problem+json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Expose-Headers": "Retry-After, X-Correlation-Id",
    ...headers,
  });
  res.end(JSON.stringify({ type: "about:blank", title: "Injected by the proxy", status, code, retryable: status === 429, ...extra }));
}

function inject(route, data, used) {
  for (const rule of take("kind", route, used, ["render", "evaluate"])) {
    const evaluation = route === "render" ? data.form.evaluation : data.evaluation;
    if (route === "render") {
      data.form.steps.at(-1).fields.push({
        id: INJECTED,
        prompt: "A question of a new kind",
        spec: { kind: "proxy_new_kind" },
        answerable: rule.case !== "not_answerable",
      });
    }
    evaluation.visible.push(INJECTED);
    if (rule.case === "required") evaluation.required.push(INJECTED);
  }
  for (const rule of take("presentation", route, used, ["render"])) {
    for (const field of data.form.steps.flatMap((step) => step.fields)) {
      if (rule.field_id === undefined || rule.field_id === field.id) field.presentation = "proxy_new_presentation";
    }
  }
  for (const rule of take("violation", route === "evaluate" ? route : undefined, used)) {
    data.evaluation.violations.push(rule.violation);
  }
}

async function control(req, res) {
  if (req.method !== "GET") {
    try {
      const next = JSON.parse(await body(req));
      if (!Array.isArray(next)) throw new Error("not a list");
      rules = next;
    } catch (error) {
      return res.writeHead(400).end(`${error.message}\n`);
    }
  }
  res.writeHead(200, { "Content-Type": "application/json" }).end(`${JSON.stringify(rules)}\n`);
}

async function proxy(req, res) {
  if (req.url === "/__proxy") return control(req, res);
  const path = new URL(req.url, "http://proxy").pathname;
  const route = routeOf(req.method, path);
  const used = [];
  res.on("close", () => {
    const yes = (name) => (req.headers[name] === undefined ? "no" : "yes");
    console.log(`${new Date().toISOString()} ${req.method} ${path} origin=${req.headers.origin ?? "-"} cookie=${yes("cookie")} ` +
      `authorization=${yes("authorization")} idempotency-key=${req.headers["idempotency-key"] ?? "-"} ` +
      `status=${res.headersSent ? res.statusCode : "-"} rules=${used.join(",") || "-"}`);
  });
  const sent = await body(req);
  for (const rule of take("delay", route, used)) await new Promise((resolve) => setTimeout(resolve, rule.ms));
  const [limit] = take("limit", route, used);
  if (limit) return problem(res, 429, "RATE_LIMITED", {}, { "Retry-After": String(limit.seconds) });
  const refused = take("violation", route === "submit" ? route : undefined, used);
  if (refused.length > 0) {
    return problem(res, 422, "FORM_ANSWERS_INVALID", { details: { violations: refused.map((rule) => rule.violation) } });
  }

  const answer = await forward(req, sent);
  let data = await body(answer);
  const headers = { ...answer.headers };
  const accepted = route !== undefined && answer.statusCode < 300;
  if (accepted && route !== "submit" && rules.length > 0) {
    const json = JSON.parse(data);
    inject(route, json, used);
    data = Buffer.from(JSON.stringify(json));
    delete headers["transfer-encoding"];
    headers["content-length"] = String(data.length);
  }
  if (accepted && take("drop", route === "submit" ? route : undefined, used).length > 0) {
    // Headers first: a browser may resend a request whose connection closed with no answer at all.
    delete headers["transfer-encoding"];
    res.writeHead(answer.statusCode, { ...headers, "content-length": String(data.length + 1) });
    return res.write(data.subarray(0, 1), () => res.socket?.destroy());
  }
  res.writeHead(answer.statusCode, headers).end(data);
}

createServer((req, res) => {
  proxy(req, res).catch((error) => {
    console.error(`proxy: ${error.message}`);
    if (res.headersSent) res.destroy();
    else problem(res, 502, "PROXY_ERROR");
  });
}).listen(Number(values.port), "127.0.0.1", () => console.log(`proxy on http://127.0.0.1:${values.port} to ${upstream.origin}${prefix}`));
