const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  // Braces and "$" would otherwise be read again by the placeholder replacements.
  "{": "&#123;",
  "}": "&#125;",
  $: "&#36;",
};

export const escapeHtml = (value: string): string =>
  value.replace(/[&<>"'{}$]/g, (char) => ENTITIES[char]);
