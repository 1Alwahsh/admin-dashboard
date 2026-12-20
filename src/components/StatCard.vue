<script setup>
import { computed } from 'vue'
import { TrendingUp, TrendingDown } from '@lucide/vue'

const props = defineProps({
  title: String, // "Total User"
  value: String, // "40,689"
  change: Number, // 8.5 (up) or -4.3 (down)
  note: String, // "yesterday"
  icon: [Object, Function], // the icon component
  color: String, // "purple", "yellow", "green" or "orange"
})

// Full class names for each color (Tailwind needs to see the whole name)
const colors = {
  purple: 'bg-violet-100 text-violet-500 dark:bg-violet-500/15',
  yellow: 'bg-amber-100 text-amber-500 dark:bg-amber-500/15',
  green: 'bg-emerald-100 text-emerald-500 dark:bg-emerald-500/15',
  orange: 'bg-orange-100 text-orange-500 dark:bg-orange-500/15',
}

const isUp = computed(() => props.change >= 0)
</script>

<template>
  <div class="rounded-2xl bg-white p-5 shadow-sm dark:bg-card-dark">
    <!-- Title, number and icon -->
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-sm font-semibold text-gray-500 dark:text-gray-400">{{ title }}</p>
        <p class="mt-3 text-2xl font-bold sm:text-3xl">{{ value }}</p>
      </div>
      <div class="grid size-14 shrink-0 place-items-center rounded-2xl" :class="colors[color]">
        <component :is="icon" class="size-7" />
      </div>
    </div>

    <!-- Up / down line -->
    <p class="mt-5 flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
      <component
        :is="isUp ? TrendingUp : TrendingDown"
        class="size-5"
        :class="isUp ? 'text-emerald-500' : 'text-red-500'"
      />
      <span class="font-semibold" :class="isUp ? 'text-emerald-500' : 'text-red-500'">
        {{ Math.abs(change) }}%
      </span>
      {{ isUp ? 'Up' : 'Down' }} from {{ note }}
    </p>
  </div>
</template>
