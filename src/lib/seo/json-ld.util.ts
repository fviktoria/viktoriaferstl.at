// Escapes "<" so that text containing "</script>" cannot close the script tag.
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
