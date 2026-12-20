<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: String,
})

const statusConfig = {
  Completed: {
    bg: 'bg-emerald-100 dark:bg-emerald-500/15',
    text: 'text-emerald-600 dark:text-emerald-400',
  },
  Processing: {
    bg: 'bg-blue-100 dark:bg-blue-500/15',
    text: 'text-blue-600 dark:text-blue-400',
  },
  Rejected: {
    bg: 'bg-red-100 dark:bg-red-500/15',
    text: 'text-red-600 dark:text-red-400',
  },
  'On Hold': {
    bg: 'bg-amber-100 dark:bg-amber-500/15',
    text: 'text-amber-600 dark:text-amber-400',
  },
  'In Transit': {
    bg: 'bg-purple-100 dark:bg-purple-500/15',
    text: 'text-purple-600 dark:text-purple-400',
  },
}

const config = computed(() => {
  const key = props.status || 'Processing'
  return statusConfig[key] || statusConfig.Processing
})
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
    :class="[config.bg, config.text]"
  >
    {{ status }}
  </span>
</template>
