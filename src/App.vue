<template>
  <div id="app">
    <nav class="nav">
      <router-link to="/">Home</router-link>
      <router-link to="/dashboard">Dashboard</router-link>
      <router-link to="/settings">Settings</router-link>
    </nav>
    <main>
      <router-view v-slot="{ Component }">
        <!-- TODO: replace with <router-view /> when we remove transition workaround for Safari -->
        <component :is="Component" />
      </router-view>
    </main>
  </div>
</template>

<script setup>
</script>

<style scoped>
#app { font-family: system-ui, sans-serif; }
.nav { display: flex; gap: 1rem; padding: 1rem; border-bottom: 1px solid #ddd; }
.nav a { color: #333; }
.nav a.router-link-active { font-weight: bold; }
main { padding: 1.5rem; }
</style>
