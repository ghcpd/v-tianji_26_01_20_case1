<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    <p>Widgets: {{ widgetCount }}</p>
    <WidgetList :widgets="widgets" @remove="removeWidget" />
    <button @click="addWidget({ id: Date.now(), title: 'New Widget' })">Add Widget</button>
  </div>
</template>

<script setup>
import { useDashboard } from '../composables/useDashboard'
import WidgetList from '../components/WidgetList.vue'

const { widgets, widgetCount, addWidget, removeWidget } = useDashboard()
</script>

<style scoped>
.dashboard { max-width: 800px; }
button { margin-top: 0.5rem; }
</style>
