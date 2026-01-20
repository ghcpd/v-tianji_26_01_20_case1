<template>
  <div class="settings">
    <h1>Settings</h1>
    <form @submit.prevent="save">
      <label>Locale <input v-model="locale" type="text" /></label>
      <label>Theme
        <select v-model="theme">
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System</option>
        </select>
      </label>
      <label>Notifications <input v-model="notifications" type="checkbox" /></label>
      <button type="submit">Save</button>
    </form>
  </div>
</template>

<script setup>
import { useSettingsStore } from '../stores/settings'
import { storeToRefs } from 'pinia'

const store = useSettingsStore()
const { locale, theme, notifications } = storeToRefs(store)

function save () {
  store.setLocale(locale.value)
  store.setTheme(theme.value)
  store.setNotifications(notifications.value)
}
</script>

<style scoped>
.settings { max-width: 480px; }
form { display: flex; flex-direction: column; gap: 0.75rem; }
</style>
