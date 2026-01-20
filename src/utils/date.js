/**
 * Use from here; lib/dateHelpers has a duplicate. TODO: consolidate utils vs lib vs helpers.
 */
export function formatDate (d) {
  if (!d) return ''
  const date = d instanceof Date ? d : new Date(d)
  return date.toLocaleDateString()
}
