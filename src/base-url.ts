function isLoopback(hostname: string): boolean {
  return hostname === "localhost" || hostname === "[::1]" || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname);
}

export function checkBaseURL(where: string, value: string, allowInsecureHttp: boolean): string {
  if (typeof value !== "string") throw new TypeError(`GatherDeal: ${where} must be a string`);
  const authority = /^[a-z][a-z\d+.-]*:\/\/([^/?#\\]+)/i.exec(value.trim())?.[1];
  if (authority === undefined || /[\u0000-\u001f\u007f\\]/.test(value)) {
    throw new TypeError(`GatherDeal: ${where} must be an absolute URL`);
  }
  const url = new URL(value);
  if (authority.includes("@") || /[?#]/.test(value)) {
    throw new TypeError(`GatherDeal: ${where} must not carry credentials, a query or a fragment`);
  }
  if (url.protocol !== "https:" && !(url.protocol === "http:" && (allowInsecureHttp || isLoopback(url.hostname)))) {
    throw new TypeError(`GatherDeal: ${where} must use https; non-loopback http requires allowInsecureHttp`);
  }
  return url.href.replace(/\/+$/, "");
}
