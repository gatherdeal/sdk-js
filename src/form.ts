/**
 * A GatherDeal form inside your own site: a controller without UI, and a typed
 * registry of your components. See the README.
 */
import { snapshotLanguage } from "./form-controller.js";
import { textLanguage } from "./form-language.js";
import { texts } from "./form-texts.js";
import type { ActiveForm, FormComponents, Question } from "./form-types.js";

export { createFormController } from "./form-controller.js";
export type {
  ActiveForm, FormComponents, FormController, FormNotice, FormSnapshot, KnownQuestion, Question,
  TrafficSource, UnsupportedQuestion, Violation,
} from "./form-types.js";

/** Renders a question with your component for its kind, else with `unsupported`. */
export function renderQuestion<Out>(components: FormComponents<Out>, question: Question, form: ActiveForm): Out {
  if (question.kind !== "unknown") {
    const component = components[question.kind] as ((question: Question) => Out) | undefined;
    if (component !== undefined) return component(question);
  }
  const { id, prompt, help, required, disabled, violations, change } = question;
  const answerable = question.kind !== "unknown" || question.answerable;
  return components.unsupported({
    id,
    prompt,
    ...(help === undefined ? {} : { help }),
    required,
    disabled,
    violations,
    ...(change === undefined ? {} : { change }),
    reason: question.kind === "unknown" ? "unknown_kind" : "no_component",
    wireKind: question.kind === "unknown" ? question.wireKind : question.kind,
    answerable,
    ...(answerable ? {
      message: texts[snapshotLanguage.get(form) ?? textLanguage(form.locale)].unsupported,
      hostedUrl: form.hostedUrl,
    } : {}),
  });
}
