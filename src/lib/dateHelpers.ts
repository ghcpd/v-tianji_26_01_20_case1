/**
 * Duplicate of utils/date.formatDate. Kept for backward compat during migration.
 * TODO: remove and point imports to utils/date; see ROADMAP "Refactor utils vs lib vs helpers".
 */
export function formatDate (d: Date | string | number | null | undefined): string {
  if (!d) return ''
  const date = d instanceof Date ? d : new Date(d)
  return date.toLocaleDateString()
}
