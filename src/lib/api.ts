/**
 * Placeholder for shared API client. Most views still call fetch directly or use useApi.
 * TODO: implement, add error boundary, retries. See ROADMAP "API error boundary".
 */
export async function apiGet (path: string): Promise<unknown> {
  const res = await fetch(path)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}
