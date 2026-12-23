import {
  createFormController, renderQuestion,
  type ActiveForm, type FormComponents, type FormController, type FormSnapshot, type KnownQuestion, type Question,
  type UnsupportedQuestion,
} from "@gatherdeal/sdk/form";

const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...children);
  return element;
}

/** Moves only the nodes that are out of place, so a focused control keeps its focus. */
function place(parent: Element, nodes: readonly Node[]): void {
  nodes.forEach((node, i) => {
    if (parent.childNodes[i] !== node) parent.insertBefore(node, parent.childNodes[i] ?? null);
  });
  while (parent.childNodes.length > nodes.length) parent.lastChild!.remove();
}

const marks = {
  added: "This question is new.",
  review: "This question changed. Please check your answer.",
  cleared: "This question changed and your answer was removed. Please answer again.",
};

type Control = HTMLInputElement | HTMLTextAreaElement;
type AnyQuestion = KnownQuestion | UnsupportedQuestion;

interface Drawn {
  readonly signature: string;
  readonly element: HTMLElement;
  update(question: AnyQuestion): void;
}

const drawn = new Map<string, Drawn>();

/** Builds a question once and afterwards only updates it, unless its wording or shape changed. */
function draw<Q extends AnyQuestion>(
  question: Q,
  controls: (question: Q) => { readonly inputs: readonly Control[]; readonly group?: boolean; show(question: Q): void },
): HTMLElement {
  const signature = JSON.stringify({ ...question, value: 0, disabled: 0, required: 0, violations: 0, change: 0 });
  let entry = drawn.get(question.id);
  if (entry?.signature !== signature) {
    const { id, prompt, help } = question;
    const { inputs, group, show } = controls(question);
    const need = el("span", { textContent: " (required)" });
    const hint = el("div", { id: `${id}-hint` });
    const mark = el("p", { className: "mark" });
    const errors = el("ul", { className: "errors" });
    if (help !== undefined) hint.append(el("p", { className: "help", textContent: help, dir: "auto" }));
    hint.append(mark, errors);
    const title = el("span", { textContent: prompt, dir: "auto" });
    const rows = inputs.map((input) => input.type === "radio" || input.type === "checkbox"
      ? el("label", { className: "choice" }, input, el("span", { textContent: input.dataset.label ?? "", dir: "auto" }))
      : input);
    const element = group
      ? el("fieldset", { className: "question" }, el("legend", {}, title, need), hint, ...rows)
      : el("div", { className: "question" }, el("label", { htmlFor: id }, title, need), hint, ...rows);
    if (inputs[0] !== undefined) inputs[0].id = id;
    for (const input of inputs) input.setAttribute("aria-describedby", hint.id);
    entry = {
      signature,
      element,
      update(next) {
        need.hidden = !next.required;
        mark.hidden = next.change === undefined;
        mark.textContent = next.change === undefined ? "" : marks[next.change];
        errors.replaceChildren(...next.violations.map((violation) => el("li", { textContent: violation.message })));
        for (const input of inputs) {
          input.disabled = next.disabled;
          input.setAttribute("aria-required", String(next.required));
          input.setAttribute("aria-invalid", String(next.violations.length > 0));
        }
        show(next as Q);
      },
    };
    drawn.set(id, entry);
  }
  entry.update(question);
  return entry.element;
}

type Of<K extends KnownQuestion["kind"]> = Extract<KnownQuestion, { kind: K }>;
type Typed = Of<"text" | "email" | "phone" | "date" | "decimal">;

const line = (type: string) => (question: Typed) => draw(question, (q) => {
  const input = type === "textarea" ? el("textarea", { rows: 4 }) : el("input", { type });
  if (q.kind === "decimal") input.inputMode = "decimal";
  input.oninput = () => q.setValue(input.value);
  return { inputs: [input], show: (next) => { if (input.value !== (next.value ?? "")) input.value = next.value ?? ""; } };
});

function choice(type: "radio" | "checkbox", name: string, value: string, label: string): HTMLInputElement {
  const input = el("input", { type, name, value });
  input.dataset.label = label;
  return input;
}

/** Radio buttons for one value out of a few. */
function radios<V>(id: string, items: readonly (readonly [V, string])[], set: (value: V) => void) {
  const inputs = items.map(([value, label]) => {
    const input = choice("radio", id, String(value), label);
    input.onchange = () => set(value);
    return input;
  });
  return {
    group: true,
    inputs,
    show: ({ value }: { readonly value: V | undefined }) => inputs.forEach((input, i) => { input.checked = items[i]![0] === value; }),
  };
}

const components: FormComponents<HTMLElement> = {
  text: (q) => line(q.presentation === "long" ? "textarea" : "text")(q),
  email: line("email"),
  phone: line("tel"),
  date: line("date"),
  decimal: line("text"),
  integer: (question) => draw(question, (q) => {
    const low = q.min ?? 1;
    if (q.presentation === "rating" && q.max !== undefined && q.max - low < 20) {
      return radios(q.id, Array.from({ length: q.max - low + 1 }, (_, i) => [low + i, String(low + i)] as const), q.setValue);
    }
    const input = el("input", { type: "number" });
    if (q.min !== undefined) input.min = String(q.min);
    if (q.max !== undefined) input.max = String(q.max);
    input.oninput = () => q.setValue(input.value === "" ? undefined : input.valueAsNumber);
    return {
      inputs: [input],
      show(next: Of<"integer">) {
        const shown = input.value === "" ? undefined : input.valueAsNumber;
        if (shown !== next.value) input.value = next.value === undefined ? "" : String(next.value);
      },
    };
  }),
  boolean: (question) => draw(question, (q) => {
    if (!q.mustBeTrue) return radios(q.id, [[true, "Yes"], [false, "No"]], q.setValue);
    const input = choice("checkbox", q.id, "true", "I agree");
    input.onchange = () => q.setValue(input.checked || undefined);
    return { group: true, inputs: [input], show: (next: Of<"boolean">) => { input.checked = next.value === true; } };
  }),
  single_choice: (question) => draw(question, (q) => radios(q.id, q.options.map((o) => [o.id, o.label] as const), q.setValue)),
  multi_choice: (question) => draw(question, (q) => {
    const inputs = q.options.map((o) => choice("checkbox", q.id, o.id, o.label));
    for (const input of inputs) input.onchange = () => q.setValue(inputs.filter((i) => i.checked).map((i) => i.value));
    return {
      group: true,
      inputs,
      show: (next: Of<"multi_choice">) => { for (const input of inputs) input.checked = next.value?.includes(input.value) ?? false; },
    };
  }),
  unsupported: (question) => {
    const element = draw(question, () => ({ inputs: [], show: () => {} }));
    element.classList.add("unsupported");
    element.querySelector("label")?.removeAttribute("for");
    if (question.hostedUrl !== undefined && element.querySelector("a") === null) {
      element.append(el("a", { id: question.id, href: question.hostedUrl, textContent: question.message ?? "" }));
    }
    return element;
  },
};

const sections: HTMLElement[] = [];

function drawSteps(view: ActiveForm): void {
  place(byId("steps"), view.steps.map((step, i) => {
    const section = sections[i] ??= el("section", {}, el("h2", { dir: "auto" }), el("div"));
    const [heading, questions] = section.children as unknown as [HTMLElement, HTMLElement];
    heading.hidden = step.title === undefined;
    heading.textContent = step.title ?? "";
    place(questions, step.questions.map((question: Question) => renderQuestion(components, question, view)));
    return section;
  }));
}

let noticeCode: string | undefined;

function render(view: FormSnapshot): void {
  const active = "steps" in view ? view : undefined;
  const notice = byId("notice");
  byId("form").hidden = active === undefined;
  byId("state").hidden = active !== undefined;
  byId("state").textContent = active !== undefined ? "" : view.status === "loading" ? "Loading..." : "message" in view ? view.message : "";
  notice.hidden = active?.notice === undefined;
  const removed = active?.notice?.removed;
  notice.textContent = active?.notice === undefined ? "" : removed === undefined
    ? active.notice.message
    : `${active.notice.message} Removed questions: ${removed.join(", ")}`;
  const formErrors = byId("form-errors");
  formErrors.hidden = (active?.violations.length ?? 0) === 0;
  formErrors.replaceChildren(...(active?.violations ?? []).map((violation) => el("li", { textContent: violation.message })));
  const code = active?.notice?.code;
  byId("retry").hidden = !(view.status === "load_failed" || active?.status === "unconfirmed" ||
    (active?.status === "editing" && (code === "check_failed" || code === "rate_limited")));
  byId("send-as-new").hidden = active?.canSendAsNew !== true;
  if (active !== undefined) {
    document.documentElement.lang = active.locale;
    byId("title").textContent = active.title;
    const campaign = byId("campaign");
    campaign.hidden = active.campaignNotice === undefined;
    campaign.textContent = active.campaignNotice ?? "";
    const send = byId<HTMLButtonElement>("send");
    send.hidden = active.status === "unconfirmed";
    send.disabled = active.status === "submitting";
    drawSteps(active);
    if (code === "form_updated" && noticeCode !== code) notice.focus();
  }
  noticeCode = code;
}

function start(): void {
  const query = new URLSearchParams(location.search);
  const config = JSON.parse(byId("config").textContent ?? "{}") as { code?: string; api?: string };
  const api = query.get("api") ?? config.api;
  let form: FormController;
  try {
    form = createFormController({
      code: query.get("code") ?? config.code ?? "",
      locale: query.get("lang") ?? navigator.language,
      ...(api === undefined ? {} : { baseURL: api }),
      onError: (error) => console.warn(error.message),
    });
  } catch (error) {
    byId("state").textContent = `This page is not set up: ${(error as Error).message}`;
    return;
  }
  byId("form").onsubmit = (event) => {
    event.preventDefault();
    void form.submit().then(({ focusId }) => {
      // A refusal that concerns no single question has no focusId.
      if (focusId !== undefined) document.getElementById(focusId)?.focus();
      else if (!byId("form-errors").hidden) byId("form-errors").focus();
    });
  };
  byId("retry").onclick = () => form.retry();
  byId("send-as-new").onclick = () => form.sendAsNew();
  const honeypot = byId<HTMLInputElement>("honeypot");
  honeypot.oninput = () => form.setHoneypot(honeypot.value);
  form.subscribe(() => render(form.getSnapshot()));
  render(form.getSnapshot());
}

start();
