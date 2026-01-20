import { ref } from 'vue'

// Temporary workaround: we don't have a real API yet; this mocks for dashboard.
// Architecture: we need a shared API layer with error handling. See ROADMAP "API error boundary".
export function useApi<T> (url: string) {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)

  async function fetch () {
    error.value = null
    try {
      // stub
      data.value = null
    } catch (e) {
      error.value = e instanceof Error ? e : new Error(String(e))
    }
  }

  return { data, error, fetch }
}
