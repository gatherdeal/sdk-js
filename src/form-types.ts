/**
 * The page and link that brought the visitor, sent with the response. A hint
 * only: put no personal data in it. A value the server cannot read is left out.
 */
export interface TrafficSource {
  /** The page's ID, a UUID. Without a valid one nothing is stored. */
  readonly pageId: string;
  /** The link's code: up to 32 lowercase letters, digits or hyphens. */
  readonly code?: string | undefined;
  /** Host name of the referring site. */
  readonly referrerHost?: string | undefined;
}

export interface FormController {
  /** The first subscriber starts loading; the last one to leave stops requests. */
  subscribe(listener: () => void): () => void;
  /** The same object until something changes. */
  getSnapshot(): FormSnapshot;
  /** A second call while one runs returns the same promise. */
  submit(): Promise<{ readonly focusId?: string }>;
  /** Load, check or update again, or repeat the same submission with its key. */
  retry(): void;
  /** Call only for the visitor's own choice. Does nothing unless canSendAsNew. */
  sendAsNew(): void;
  setHoneypot(value: string): void;
}

export type FormSnapshot =
  | { readonly status: "loading" }
  | { readonly status: "load_failed"; readonly message: string }
  | ActiveForm
  | { readonly status: "unavailable"; readonly reason: "not_found" | "deadline_passed" | "closed" | "response_cap_reached"; readonly message: string }
  | { readonly status: "submitted"; readonly responseId: string; readonly message: string };

export interface ActiveForm {
  readonly status: "editing" | "submitting" | "unconfirmed";
  readonly checking: boolean;
  readonly canSendAsNew: boolean;
  readonly title: string;
  readonly locale: string;
  readonly locales: readonly string[];
  readonly hostedUrl: string;
  /** What is recorded beside the answers: campaign parameters, the traffic source or both. Show it when present. */
  readonly campaignNotice?: string;
  readonly notice?: FormNotice;
  /** Problems with the whole form, in server order. */
  readonly violations: readonly Violation[];
  /** Visible questions only. */
  readonly steps: readonly { readonly title?: string; readonly questions: readonly Question[] }[];
}

export interface Violation {
  readonly code: string;
  readonly scalarCode?: string;
  /** The form owner's message, else a built-in one. */
  readonly message: string;
}

export interface FormNotice {
  readonly message: string;
  /** Prompts of answered questions that are gone. */
  readonly removed?: readonly string[];
  readonly code:
    | "form_updated" | "review_answers" | "answers_too_long" | "check_failed"
    | "rate_limited" | "unconfirmed" | "maybe_received" | "cannot_submit_here";
}

interface Common {
  readonly id: string;
  readonly prompt: string;
  readonly help?: string;
  readonly required: boolean;
  readonly disabled: boolean;
  readonly violations: readonly Violation[];
  readonly change?: "added" | "review" | "cleared";
}

interface Answerable<V> extends Common {
  readonly value: V | undefined;
  /** An empty string or undefined clears the answer. */
  setValue(value: V | undefined): void;
}

export type KnownQuestion =
  | Answerable<string> & { readonly kind: "text"; readonly presentation?: "short" | "long"; readonly minLength?: number; readonly maxLength?: number }
  | Answerable<string> & { readonly kind: "email" }
  | Answerable<string> & { readonly kind: "phone" }
  | Answerable<number> & { readonly kind: "integer"; readonly presentation?: "rating"; readonly min?: number; readonly max?: number; readonly unit?: string }
  | Answerable<string> & { readonly kind: "decimal"; readonly maxScale?: number; readonly min?: string; readonly max?: string; readonly unit?: string }
  | Answerable<string> & { readonly kind: "date"; readonly min?: string; readonly max?: string }
  | Answerable<boolean> & { readonly kind: "boolean"; readonly mustBeTrue: boolean }
  | Answerable<string> & { readonly kind: "single_choice"; readonly options: readonly { readonly id: string; readonly label: string }[] }
  | Answerable<readonly string[]> & { readonly kind: "multi_choice"; readonly options: readonly { readonly id: string; readonly label: string }[] };

export type Question = KnownQuestion | Common & { readonly kind: "unknown"; readonly wireKind: string; readonly answerable: boolean };

export interface UnsupportedQuestion extends Common {
  readonly reason: "unknown_kind" | "no_component";
  readonly wireKind: string;
  readonly answerable: boolean;
  /** Absent, like hostedUrl, when there is nothing to answer. */
  readonly message?: string;
  readonly hostedUrl?: string;
}

export type FormComponents<Out> =
  & { readonly [K in KnownQuestion["kind"]]?: (question: Extract<KnownQuestion, { kind: K }>) => Out }
  & { readonly unsupported: (question: UnsupportedQuestion) => Out };
