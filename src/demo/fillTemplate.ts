// Replaces {placeholders} in a wording template from messages.json.
// Example: fillTemplate('{count} of {total} gene results', { count: 4, total: 6 }) gives '4 of 6 gene results'.
// A placeholder with no matching value is left as it is, so a typo is easy to spot on screen.
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    key in values ? String(values[key]) : placeholder,
  )
}
