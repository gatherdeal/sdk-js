# GatherDeal SDK for JavaScript and TypeScript

Use `@gatherdeal/sdk` to call the GatherDeal API at `https://api.gatherdeal.ai`.

## Requirements

- Node.js 22.12.0 or later, Bun, Deno, Cloudflare Workers, or a modern browser.
- TypeScript 5.0 or later, if you use TypeScript.

The SDK is in 0.x. Minor releases may change the API until 1.0.

## Install

```sh
npm install @gatherdeal/sdk
```

In Deno, you can import directly from `npm:@gatherdeal/sdk`.

## Authentication

Set `GATHERDEAL_API_KEY` on your server. With no explicit credential, the SDK
reads it in Node.js, Bun, and Deno. Deno requires environment permission for
that variable. Construction throws if no credential is configured or found.

```ts
import GatherDeal from "@gatherdeal/sdk";

const client = new GatherDeal();
```

You can also pass an organization key explicitly with `new GatherDeal({ apiKey })`.
In Cloudflare Workers, pass the key from a secret binding. The examples below
use the `client` created above unless they show a separate client.

In browsers, use a per-user bearer token. `accessToken` accepts a string or a
function that returns a token, including an async function. Browser visitors can
read any API key you include in your app, so the SDK requires explicit
`dangerouslyAllowBrowser: true` to use one.

```ts
import GatherDeal from "@gatherdeal/sdk";

const browserClient = new GatherDeal({ accessToken: "user-access-token" });
```

Choose one credential option. Pass `apiKey: null` to skip environment lookup
and call endpoints that allow anonymous access, such as outlet reads.

```ts
import GatherDeal from "@gatherdeal/sdk";

const anonymousClient = new GatherDeal({ apiKey: null });
const outlets = await anonymousClient.identity.outlets.list({ limit: 20 });
```

## Making calls

Pass the ID of the item the method acts on first. Put parent IDs, query fields,
and body fields in the params object. Call options go last.

| Method targets | Signature | Example |
| --- | --- | --- |
| Item | `get(id, params?, options?)` | Look up an outlet by its ID. |
| Nested collection | `list({ parent_id, ... }, options?)` | List messages for a chat. |
| Nested item | `remove(id, { parent_id }, options?)` | Remove a recipient from a draft broadcast. |
| Singleton sub-resource | `get({ parent_id }, options?)` | Get the pairing for an agent. |
| Command on an item | `cancel(id, params?, options?)` | Cancel a broadcast by its ID. |

```ts
const outlet = await client.identity.outlets.get("outlet-id", { with_owner: true });
```

```ts
const chats = await client.whatsapp.chats.list({ agent_id: "agent-id" });
const messages = await client.whatsapp.chats.messages.list({ chat_id: "chat-id" });
```

```ts
await client.whatsapp.broadcasts.recipients.remove("recipient-id", {
  broadcast_id: "draft-broadcast-id",
});
```

Agent pairing requires a user credential with the appropriate permission.

```ts
import GatherDeal from "@gatherdeal/sdk";

const userClient = new GatherDeal({ accessToken: "user-access-token" });
const pairing = await userClient.whatsapp.agents.pairing.get({ agent_id: "agent-id" });
```

```ts
const broadcast = await client.whatsapp.broadcasts.cancel("broadcast-id");
```

Add a single phone number to your organization's broadcast suppression list.

```ts
await client.whatsapp.broadcastSuppressions.create({ to: "+12025550126" });
```

## Results

Await a call to get its typed result. Resource, parameter, and operation-specific
response types are available from `@gatherdeal/sdk/appointment`,
`@gatherdeal/sdk/crm`, `@gatherdeal/sdk/identity`, `@gatherdeal/sdk/storage`, and
`@gatherdeal/sdk/whatsapp`.

**Resource**

```ts
import type { Outlet } from "@gatherdeal/sdk/identity";

const outlet: Outlet = await client.identity.outlets.get("outlet-id");
console.log(outlet.id);
```

**Page**

```ts
const page = await client.identity.outlets.list({ limit: 20 });
console.log(page.data.length, page.hasNextPage());
```

**Object receipts**

```ts
const { id } = await client.crm.contacts.create({ kind: "personal", name: "Alex Tan" });
console.log(id);
```

```ts
const deal = await client.crm.deals.get("deal-id");
const { revision } = await client.crm.deals.update(
  deal.id,
  { remark: "Contacted the customer" },
  { ifMatch: deal.revision },
);
console.log(revision);
```

**Batch receipts**

```ts
const { results } = await client.crm.contacts.batchCreate({
  items: [{ kind: "personal", name: "Alex Tan", phone: "+12025550126" }],
});
for (const result of results) console.log(result.id);
```

**Void**

```ts
const result: void = await client.crm.contactTagAssignments.add("tag-id", {
  contact_id: "contact-id",
});
// result is undefined.
```

**WhatsApp message feed**

`whatsapp.chatMessages.list({ agent_id })` returns message changes and an
`after_rev` watermark for that agent. Start at 0 or load the agent's saved
watermark. Drain available batches while `has_more` is true, then save the
watermark after processing the changes and pass it to the next poll.
A record with `merged_into_id` marks a message that was merged into another
message.

```ts
async function readMessageChanges(agentId: string, afterRev = 0): Promise<number> {
  for (;;) {
    const batch = await client.whatsapp.chatMessages.list({
      agent_id: agentId,
      after_rev: afterRev,
      limit: 100,
    });
    for (const message of batch.messages) {
      console.log(message.id, message.rev, message.merged_into_id);
    }
    afterRev = batch.after_rev;
    if (!batch.has_more) return afterRev;
  }
}

const watermark = await readMessageChanges("agent-id");
```

## Appointments

`client.appointment` reads services, staff, rooms, opening hours and bookings,
finds free times, and creates, moves and cancels bookings.

Creating, moving or cancelling a booking can message the customer at once.
Each of these writes takes two steps: preview it, show your user what the preview
says, and write only after they agree. The preview writes nothing. Its
`write_inputs` tie the write to what was shown, so send them back unchanged.

In TypeScript, assert the params type when you add `write_inputs`, as below.
The preview types the price currency as possibly `null`, which the write's type
does not allow.

A new booking is confirmed unless `is_confirmed_immediately` is `false`. With
`false` it is pending and held for a limited time: it is cancelled when the hold
ends unless staff confirm it in the web app, and the customer may be told.
`preview.review.status` says what the booking will be.

### Find a free time

```ts
const offerings = await client.appointment.offerings.list({ limit: 20 });
const offeringId = offerings.data[0]!.id;

const { candidates, zone } = await client.appointment.availability.get({
  offering_id: offeringId,
  from_date: "2030-03-04",
  until_date: "2030-03-08",
  duration_minutes: 60,
  place_count: 1,
});
for (const time of candidates) console.log(time.start_at, time.end_at, zone);
```

Listing a time does not reserve it.

### Preview, ask your user, then create

```ts
import type { BookingCreateParams } from "@gatherdeal/sdk/appointment";

// Stand-ins for your own user interface and storage.
declare function askUser(preview: unknown): Promise<boolean>;
declare function save(key: string, params: BookingCreateParams): Promise<void>;

const input = {
  contact_id: "contact-id", // the CRM contact who books
  destination: {
    kind: "on_demand" as const,
    offering_id: "offering-id",
    start_at: "2030-03-04T02:00:00Z",
    duration_minutes: 60,
  },
  places: [{ quantity: 1 }],
};
const preview = await client.appointment.bookings.previewCreate(input);
// Show at least preview.review (time, price, messages to the customer),
// preview.labels (names for the ids) and preview.findings.
if (await askUser(preview)) {
  const params = { ...input, ...preview.write_inputs } as BookingCreateParams;
  const idempotencyKey = crypto.randomUUID();
  await save(idempotencyKey, params);
  const { id, warnings } = await client.appointment.bookings.create(params, { idempotencyKey });
  console.log(id, warnings);
}
```

For a session of a scheduled service, use
`{ kind: "scheduled", occurrence_id }` as the destination, with the
`occurrence_id` of the free time.

If you do not know whether a write succeeded, for example after a timeout or a
restart, call it again with the **same key and the same params**. A new key can
book the customer twice. Do not preview again for a retry.

If the write fails with `REVIEW_CHANGED`, `APPOINTMENT_VERSION_CHANGED` or
`APPOINTMENT_BOOKING_TERMS_CHANGED`, what your user agreed to is out of date. Preview again, ask again, and use a new key.
`CONFIRMATION_REQUIRED` and `FINDINGS_BLOCKED` mean that a booking rule refuses
the write. An API key cannot override it; choose another time.

### Move and cancel

`previewReschedule` and `previewCancel` take the booking ID as `id` in their
params. `reschedule` and `cancel` take it as the first argument. Their
`write_inputs` also carry the booking version that was shown. Set
`requested_by` to who asked: `"customer"` or `"business"`.

```ts
import type { BookingRescheduleParams } from "@gatherdeal/sdk/appointment";

declare function askUser(preview: unknown): Promise<boolean>;

const move = {
  requested_by: "customer" as const,
  destination: {
    kind: "on_demand" as const,
    offering_id: "offering-id",
    start_at: "2030-03-05T02:00:00Z",
    duration_minutes: 60,
  },
};
const movePreview = await client.appointment.bookings.previewReschedule({ id: "booking-id", ...move });
if (await askUser(movePreview)) {
  await client.appointment.bookings.reschedule(
    "booking-id",
    { ...move, ...movePreview.write_inputs } as BookingRescheduleParams,
    { idempotencyKey: crypto.randomUUID() }, // save it to retry
  );
}

const cancellation = { requested_by: "customer" as const, reason: "Travelling that week" };
const cancelPreview = await client.appointment.bookings.previewCancel({ id: "booking-id", ...cancellation });
if (await askUser(cancelPreview)) {
  await client.appointment.bookings.cancel(
    "booking-id",
    { ...cancellation, ...cancelPreview.write_inputs },
    { idempotencyKey: crypto.randomUUID() }, // save it to retry
  );
}
```

The customer may see the cancellation `reason`.

### List bookings

```ts
for await (const booking of client.appointment.bookings.list({
  start_at: "2030-03-01T00:00:00Z",
  sort: "start_at",
})) {
  console.log(booking.id, booking.start_at, booking.status);
}
```

### API keys and outlets

An API key with the needed permissions can call every appointment method except
`bookings.previewRecord` and `bookings.record`, which record past appointments
and need a user's access token. Availability for an API key lists only times
that need no confirmation by staff.

A key limited to some outlets works only in those outlets. Omit `outlet_id` to
use all of them, or pass one of them to narrow a call. An outlet outside the
key's outlets is refused.

## Raw responses

For a successful call, use `withResponse()` for the typed result, HTTP response,
and request ID. Use `asResponse()` for the HTTP response alone.

```ts
const call = client.identity.outlets.get("outlet-id");
const { data: outlet, response, requestID } = await call.withResponse();
console.log(outlet.id, response.status, requestID);

const raw = await call.asResponse();
console.log(await raw.text());
```

Both helpers share the same request execution and rebuild a fresh `Response`
from the buffered body text, status, and headers. The body has already been
read from the network when either helper resolves.

## Request IDs

The SDK exposes the `X-Correlation-Id` response header as `requestID` on
`withResponse()` results and HTTP errors. It is `undefined` when the header
is unavailable. Include it when reporting a failed request.

## Errors

```text
GatherDealError
├── APIError (including the HTTP status subclasses below)
├── APIConnectionError
│   ├── APIConnectionTimeoutError
│   └── OutcomeUnknownError
├── APIUserAbortError
└── InvalidResponseError
```

| Status or failure | Error |
| --- | --- |
| 400 | `BadRequestError` |
| 401 | `AuthenticationError` |
| 403 | `PermissionDeniedError` |
| 404 | `NotFoundError` |
| 409 | `ConflictError` |
| 412 | `PreconditionFailedError` |
| 422 | `UnprocessableEntityError` |
| 429 | `RateLimitError` |
| 5xx | `InternalServerError` |
| Other HTTP failures | `APIError` |
| Connection failure | `APIConnectionError` |
| Attempt timed out | `APIConnectionTimeoutError` |
| Conditional write may have been applied | `OutcomeUnknownError` |
| Caller cancelled | `APIUserAbortError` |
| Invalid success response or refused redirect | `InvalidResponseError` |

`APIError` includes `status`, `headers`, and `requestID`. With a valid API
problem it also exposes `code`, `details`, `violations`, and the original `problem`.
Use `isAPIError(error, code)` to match a problem code or omit the code to
match any HTTP error. Method and service `isError()` guards can narrow
`details` for a declared code.

```ts
import { isAPIError } from "@gatherdeal/sdk";

try {
  await client.identity.outlets.list({ limit: 20 });
} catch (error) {
  if (client.identity.outlets.list.isError(error, "PAGINATION_PARAMS_INVALID")) {
    console.error(error.details.reason);
  } else if (isAPIError(error, "PAGINATION_CURSOR_INVALID")) {
    console.error(error.code, error.requestID);
  }
  throw error;
}
```

For an HTTP 422 `BATCH_REJECTED`, call the batch method's
`batchRejection(error)` accessor, for example
`client.crm.contacts.batchCreate.batchRejection(error)`. The result has
`complete` and an `errors` array with zero-based input indices, typed item
codes, and item-relative `violations`. `complete` indicates whether the server
reported all the failing items it found. The entire batch is uncommitted and
unlisted items have unknown validity. The accessor returns `undefined` if the
error is for another operation or the response lacks a valid batch rejection.

## Retries and timeouts

The default is two retries after the first attempt. Each attempt has a
60-second timeout covering token acquisition, fetch, and reading the response.
Use an abort signal for an overall deadline that includes retry delays.

Reads, writes that are safe to repeat and keyed writes can retry connection
failures, attempt timeouts, retryable API problems, and HTTP 429, 502, 503, or
504 answered without a problem document. A problem that says `retryable: false`
is not retried. An operation that cannot be repeated, a read included, is sent again only
when the server refused it with a 429 `RATE_LIMITED` problem marked
`not_started: true`. A definite 401 refusal can trigger one token refresh and
resend if you supplied an `accessToken` function and have an attempt left; that
resend is not a retry in this sense, so it applies to any operation.

A retry waits for the longer of the server's hint (`Retry-After` or
`retry_after_ms`) and an exponential backoff, plus a random spread. If the hint
is above 10 seconds, the SDK throws the error immediately. No retry starts more
than 15 seconds after the first attempt, whatever `maxRetries` says, so an
attempt that times out after that is not retried.

```ts
await client.identity.outlets.list(
  { limit: 20 },
  { timeout: 5_000, maxRetries: 1, signal: AbortSignal.timeout(10_000) },
);
```

## Idempotency keys

For writes that accept an `idempotencyKey`, the SDK generates one if you
omit it and reuses it across automatic retries. To retry the same logical
write across separate calls, save your own key and reuse it with the same
parameters. Use a new key for a different write. Keys must be 1–128 visible
ASCII characters without spaces.

```ts
const idempotencyKey = crypto.randomUUID();
const { id } = await client.crm.contacts.create(
  { kind: "personal", name: "Alex Tan" },
  { idempotencyKey },
);
```

## Conditional writes

Pass the revision from the read as the required `ifMatch` option, as shown
in the deal update above. The SDK sends it in `If-Match`. Reuse the returned
`revision` for the next update. If you get a 412 (`PreconditionFailedError`),
read the resource again and reapply your change with the fresh revision.

Some writes take `ifMatch` as an option you may leave out. Without it the
write applies whatever the current revision is; with it, the rules on this
page apply.

If you get `OutcomeUnknownError`, the write may already have been applied.
Read the resource using the method named by `error.readOperation` and
compare the fields you intended to set. A changed revision alone cannot
tell you who wrote it. If your values are present, continue with the fresh
revision. Otherwise, reapply the change using that revision. Resending the
old revision can yield a 412 caused by your own earlier write. The server
accepts `*` and comma-separated revision lists, which relax the protection
of checking one exact revision.

## Pagination

Use `for await` to visit each item across pages. Await the list call itself
for the first page. Use `iterPages()` to iterate page by page.

```ts
for await (const outlet of client.identity.outlets.list({ limit: 20 })) {
  console.log(outlet.id);
}
```

Use `hasNextPage()` before `getNextPage()`. To resume later, save
`page.next_cursor` and pass it as `after` with the original filters, sort,
and limit. Omit any `page` or `before` selector when resuming by cursor.

```ts
const params = { limit: 20 };
let page = await client.identity.outlets.list(params);
console.log(page.data.length);
if (page.hasNextPage()) {
  page = await page.getNextPage();
  console.log(page.data.length);
}

// Resume using the cursor from the last processed page.
if (page.next_cursor !== undefined) {
  const resumed = await client.identity.outlets.list({ ...params, after: page.next_cursor });
  console.log(resumed.data.length);
}
```

## CRM event feed

`client.crm.events.subscribe` streams contact and deal changes. Pass at least
one entity, `"contact"` or `"deal"`. The subscription receives created,
updated, and deleted events for each selected entity. A merged contact emits
`crm.contact.merged` instead of `crm.contact.deleted`; `data.merged_into_id`,
when present, identifies the surviving contact. When resuming, pass the last
cursor your application saved for that selection.

```ts
import { isAPIError } from "@gatherdeal/sdk";

const subscription = client.crm.events.subscribe(
  ["contact", "deal"],
  {
    onEvent(event, cursor) {
      console.log(event.type, event.data, cursor);
    },
    onCheckpoint(cursor) {
      console.log("Checkpoint", cursor);
    },
    onError(error) {
      if (isAPIError(error, "FEED_RESYNC_REQUIRED")) {
        console.error("Reopen the feed and reload the snapshots");
      } else {
        console.error(error);
      }
    },
  },
  { cursor: "previously-saved-cursor" },
);

// Call subscription.abort() when finished.
```

To bootstrap or recover from HTTP 410 / `FEED_RESYNC_REQUIRED`:

1. Subscribe with no cursor and take the opening checkpoint.
2. In that first `onCheckpoint` handler, await all pages from
   `client.crm.contactSnapshots.list()` and/or `client.crm.dealSnapshots.list()`.
   Use the same `outlet_id` in the subscription and snapshot calls when filtering.
3. Install the snapshots, then let the handler resolve so the SDK can deliver
   subsequent events. Reconcile by entity revision, deduplicate by `event.id`,
   and persist each frame’s cursor after applying or reconciling the frame.

For `crm.contact.updated` and `crm.deal.updated`, pass the retained raw
snapshot and the full event to `applyContactUpdated(raw, event)` or
`applyDealUpdated(raw, event)` from `@gatherdeal/sdk`. Store both parts of
the result together. Use `value` as the validated snapshot and retain `raw`
for the next patch, including any fields added by newer servers. On
`FeedPatchMismatchError`, refetch the affected snapshot and reconcile its
revision. If validation failed, the error’s `cause` identifies the invalid field.

The SDK awaits each handler before advancing the resume cursor. Feed reconnects
use their own backoff and a 60-second idle watchdog. Set `reconnect: false`
to receive the first connection failure or close in `onError`, or pass
`reconnect` settings to tune the backoff. Use the returned controller or pass an
`AbortSignal` in the options to stop the feed.

CRM tag assignment calls are now `client.crm.contactTagAssignments.add` and
`client.crm.contactTagAssignments.remove`. The corresponding `contactTags`
methods and `ContactTagAdd*` and `ContactTagRemove*` operation types remain
available as deprecated aliases.

## Forms in your site

`@gatherdeal/sdk/form` shows a published GatherDeal form in your own page, with
your own components. It has no UI, needs no API key, and submits from the
visitor's browser. `code` is the 12 characters in the form's share link and
`locale` is your page's language tag. Create the controller in the browser, not
on your server, and create a new one when the code or the language changes.

You give a component for each question kind you draw, and `unsupported` for
everything else. A required question you cannot draw has to be answered on the
hosted form, which `unsupported` links to.

```ts
import { createFormController, renderQuestion, type FormComponents, type KnownQuestion } from "@gatherdeal/sdk/form";

const root = document.getElementById("contact")!;
const form = createFormController({ code: "Ab12Cd34Ef56", locale: "en" });

function element<K extends keyof HTMLElementTagNameMap>(
  tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const changes = {
  added: "This question is new.",
  review: "This question changed. Check your answer.",
  cleared: "This question changed. Answer it again.",
};

function line(type: string, q: Extract<KnownQuestion, { kind: "text" | "email" | "phone" }>): Node {
  const input = element("input", { id: q.id, type, value: q.value ?? "", disabled: q.disabled, required: q.required });
  input.setAttribute("aria-invalid", String(q.violations.length > 0));
  input.setAttribute("aria-describedby", `${q.id}-hint`);
  input.addEventListener("change", () => q.setValue(input.value));
  const hint = [q.help, ...q.violations.map((v) => v.message), q.change && changes[q.change]].filter(Boolean).join(" ");
  return element("p", { dir: "auto" },
    element("label", { htmlFor: q.id }, q.prompt), input, element("span", { id: `${q.id}-hint` }, hint));
}

const components: FormComponents<Node> = {
  text: (q) => line("text", q),
  email: (q) => line("email", q),
  phone: (q) => line("tel", q),
  unsupported: (q) => element("p", { dir: "auto" }, q.prompt, " ",
    ...(q.hostedUrl ? [element("a", { id: q.id, href: q.hostedUrl }, q.message ?? "")] : [])),
};

async function send(): Promise<void> {
  const { focusId } = await form.submit();
  // Runs after the redraw that is already queued.
  if (focusId) setTimeout(() => document.getElementById(focusId)?.focus());
}

function draw(): void {
  const view = form.getSnapshot();
  if (view.status === "loading") return root.replaceChildren(element("p", { role: "status" }, "…"));
  if (view.status === "load_failed") {
    return root.replaceChildren(element("p", { role: "status" }, view.message),
      element("button", { type: "button", onclick: () => form.retry() }, "Try again"));
  }
  if (view.status === "unavailable" || view.status === "submitted") {
    return root.replaceChildren(element("p", { role: "status" }, view.message));
  }
  const focused = document.activeElement?.id;
  const honeypot = element("input", { hidden: true, tabIndex: -1, autocomplete: "off" });
  honeypot.addEventListener("change", () => form.setHoneypot(honeypot.value));
  const page = element("form", { noValidate: true, lang: view.locale, onsubmit: (e) => { e.preventDefault(); void send(); } },
    element("h2", { dir: "auto" }, view.title),
    element("p", { role: "status" }, [view.notice?.message, ...(view.notice?.removed ?? []), ...view.violations.map((v) => v.message)].filter(Boolean).join(" ")),
    ...view.steps.map((step) => element("section", {},
      ...(step.title ? [element("h3", {}, step.title)] : []),
      ...step.questions.map((q) => renderQuestion(components, q, view)))),
    honeypot,
    element("p", {}, view.campaignNotice ?? ""),
    view.status === "unconfirmed"
      ? element("button", { type: "button", onclick: () => form.retry() }, "Try again")
      : element("button", { disabled: view.status === "submitting" }, "Send"),
    ...(view.canSendAsNew
      ? [element("button", { type: "button", onclick: () => form.sendAsNew() }, "Send a new response anyway")] : []));
  root.replaceChildren(page);
  if (focused) document.getElementById(focused)?.focus();
}

// Draw after the browser has moved the focus, and never while a pointer is
// down: leaving a field answers it, and replacing the pressed button would lose
// the click.
let pressed = false;
let skipped = false;
const redraw = () => void setTimeout(() => {
  if (pressed) skipped = true;
  else draw();
});
addEventListener("pointerdown", () => { pressed = true; }, true);
for (const type of ["pointerup", "pointercancel"]) {
  addEventListener(type, () => {
    pressed = false;
    if (skipped) redraw();
    skipped = false;
  }, true);
}
form.subscribe(redraw);
draw();
```

Use `renderQuestion` rather than switching over `question.kind` yourself: a
later release can add a kind, which then goes to `unsupported`.

Errors never reject `submit()`; they show in the snapshot. Pass `onError` to log
error codes and request IDs. Answers are never written to browser storage and
are not included in those errors. When the form takes no more responses,
`status` is `unavailable` and `reason` tells why: `deadline_passed`, `closed`
(closed for another reason), `response_cap_reached` or `not_found`.

Pass `trafficSource` to record the page and link that brought the visitor:

```ts
import { createFormController } from "@gatherdeal/sdk/form";

const form = createFormController({
  code: "Ab12Cd34Ef56",
  locale: "en",
  trafficSource: { pageId: "0199f0a2-7c1e-7b3a-9c4d-2f6e8a1b5c70", code: "newsletter" },
});
```

It is sent with the response as a hint, so put no personal data in it. A badly
written value is left out and the response is still accepted.

Your part of the page:

- Show `campaignNotice` when it is present, and link your own privacy notice.
- Tie a label to each question's `id`, and help and errors to it with
  `aria-describedby`. Set `aria-required` or `required`, and `aria-invalid`.
- Put yes/no and choice groups in a `fieldset`.
- Keep notices in a live region (`role="status"`), move focus to `focusId`, and
  to the notice after the form was updated. A refused send can carry only
  whole-form `violations` and no `focusId`: then move focus to where you show
  them.
- Set `dir="auto"` on form text and `lang` to `locale`.
- Keep the honeypot out of the tab order and the accessibility tree.
- With a content security policy, allow `connect-src https://api.gatherdeal.ai`.

### What is recorded with the answers

`campaignNotice` tells the visitor, in Malay and English, what is recorded
beside their answers. Show it when it is present. Its lines are separated by
newlines.

| Recorded | When | In the notice |
| --- | --- | --- |
| Campaign parameters from your page's URL | The form collects them | The campaign text and the parameter names |
| The page ID, link code and referring host name in `trafficSource` | You pass a `trafficSource` with a page ID | The traffic source text |

With both, the notice holds both texts; with neither, it is absent. The traffic
source text names all three values, also when you pass only some of them.

## Using from CommonJS

```js
const { GatherDeal } = require("@gatherdeal/sdk");

const client = new GatherDeal();
client.identity.outlets.get("outlet-id").then((outlet) => console.log(outlet.id));
```

## Per-call options and `withOptions`

| Call option | Use |
| --- | --- |
| `timeout` | Override the per-attempt timeout in milliseconds. |
| `maxRetries` | Override the retry count. Use `0` for a single attempt. |
| `signal` | Cancel the call with an `AbortSignal`. |
| `headers` | Override default headers case-insensitively. Use `null` to remove an inherited header. |
| `idempotencyKey` | Set the key for a write that accepts one. |
| `ifMatch` | Supply the revision for a conditional write. |

Pass `undefined` in the params slot when you only need call options.
Use `withOptions()` to create a client with inherited settings and selected
overrides. You can also set `defaultHeaders`, a custom `fetch`, or a
`baseURL` on the client. Use the dedicated authentication and write options
for SDK-managed headers such as `Authorization`, `Idempotency-Key`, and `If-Match`.

```ts
const quickClient = client.withOptions({ timeout: 5_000, maxRetries: 0 });
const outlet = await quickClient.identity.outlets.get(
  "outlet-id",
  undefined,
  { signal: AbortSignal.timeout(10_000) },
);
```

## License

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
