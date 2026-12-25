/** The languages the built-in texts are written in. */
export type TextLanguage = "en" | "ms" | "zh-Hans" | "zh-Hant";

/**
 * The tag to send for a language: canonical, and with its script when
 * shortening the tag would not reach it (zh-CN becomes zh-Hans-CN). Chinese is
 * always sent with a script. Throws a RangeError for a malformed tag.
 */
export function prepareLanguage(tag: string): string {
  const locale = new Intl.Locale(tag);
  const canonical = locale.toString();
  if (locale.script !== undefined) return canonical;
  const script = locale.maximize().script;
  const usual = new Intl.Locale(locale.language).maximize().script;
  if (script === undefined || (script === usual && locale.language !== "zh")) return canonical;
  return new Intl.Locale(canonical, { script }).toString();
}

export function textLanguage(tag: string): TextLanguage {
  const locale = new Intl.Locale(tag);
  if (locale.language === "ms") return "ms";
  if (locale.language === "zh") return locale.maximize().script === "Hant" ? "zh-Hant" : "zh-Hans";
  return "en";
}
