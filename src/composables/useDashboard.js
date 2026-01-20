import { ref, computed } from 'vue'

export function useDashboard () {
  const widgets = ref([])
  const loading = ref(false)

  const widgetCount = computed(() => widgets.value.length)

  function addWidget (widget) {
    widgets.value = [...widgets.value, widget]
    // TODO: persist to storage; architecture TBD (local vs backend). See ROADMAP.
  }

  function removeWidget (id) {
    widgets.value = widgets.value.filter(w => w.id !== id)
  }

  return { widgets, loading, widgetCount, addWidget, removeWidget }
}
