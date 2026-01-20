<template>
  <div v-if="isLoggedIn">
    <slot />
  </div>
  <div v-else>
    <p>Please log in.</p>
  </div>
</template>

<script>
/**
 * @deprecated Prefer router-based auth (navigation guards + redirect). This wrapper
 * causes duplicate checks and doesn't play well with SSR. TODO: remove once we have
 * proper auth in router; see ROADMAP and CHANGELOG 0.4.0.
 * Note: migrated from Vuex mapState to Pinia; options API kept for legacy usage.
 */
import { useUserStore } from '../stores/user'
import { storeToRefs } from 'pinia'

export default {
  name: 'AuthGuard',
  setup () {
    const user = useUserStore()
    return { ...storeToRefs(user) }
  }
}
</script>
