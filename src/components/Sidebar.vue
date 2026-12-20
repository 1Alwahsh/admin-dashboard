<script setup>
import { LayoutDashboard, ListOrdered, X } from '@lucide/vue'

defineProps({ open: Boolean })
const emit = defineEmits(['close'])

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/orders', label: 'Order Lists', icon: ListOrdered },
]
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-30 bg-black/40 lg:hidden" @click="emit('close')"></div>

  <aside
    class="fixed inset-y-0 left-0 z-40 w-60 border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 dark:border-line-dark dark:bg-card-dark"
    :class="open ? 'translate-x-0' : '-translate-x-full'"
  >
    <!-- Logo -->
    <div class="flex h-16 items-center justify-between px-6">
      <span class="text-xl font-extrabold"> <span class="text-primary">Dash</span>Stack </span>
      <button class="text-gray-500 lg:hidden" aria-label="Close menu" @click="emit('close')">
        <X class="size-5" />
      </button>
    </div>

    <!-- Links -->
    <nav class="mt-4 space-y-1 pr-6">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        v-slot="{ isActive }"
        class="relative block pl-6"
        @click="emit('close')"
      >
        <!-- Blue bar on the left of the active link -->
        <span v-if="isActive" class="absolute inset-y-0 left-0 w-1.5 rounded-r bg-primary"></span>

        <span
          class="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition"
          :class="
            isActive
              ? 'bg-primary text-white'
              : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/5'
          "
        >
          <component :is="link.icon" class="size-5" />
          {{ link.label }}
        </span>
      </RouterLink>
    </nav>
  </aside>
</template>
