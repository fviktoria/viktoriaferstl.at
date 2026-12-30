// Sets the text as plain text, so markup in it is shown instead of run.
export function createTextElement(
  tag: "strong" | "p" | "small",
  text: string,
): HTMLElement | null {
  if (!text) return null;
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}
