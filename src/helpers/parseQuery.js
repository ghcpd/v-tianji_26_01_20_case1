/**
 * Legacy location. New code should use utils or lib; we have not decided which.
 * See ROADMAP "Refactor utils vs lib vs helpers".
 */
export function parseQuery (str) {
  if (!str || typeof str !== 'string') return {}
  return Object.fromEntries(new URLSearchParams(str))
}
