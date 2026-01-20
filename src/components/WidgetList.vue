<template>
  <ul class="widget-list">
    <li v-for="w in widgets" :key="w.id">
      {{ w.title }} <button @click="$emit('remove', w.id)">×</button>
    </li>
  </ul>
</template>

<script setup>
defineProps({ widgets: { type: Array, default: () => [] } })
defineEmits(['remove'])
</script>

<style scoped>
.widget-list { list-style: none; padding: 0; }
li { display: flex; justify-content: space-between; padding: 0.25rem 0; }
</style>
