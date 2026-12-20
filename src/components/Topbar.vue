<script setup>
import { Menu, Search, Sun, Moon } from '@lucide/vue'
import { useTheme } from '../composables/useTheme'

const emit = defineEmits(['menu'])
const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <header
    class="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-gray-100 bg-white px-4 sm:px-6 dark:border-line-dark dark:bg-card-dark"
  >
    <!-- ☰ button (phones only) -->
    <button
      class="text-gray-600 lg:hidden dark:text-gray-300"
      aria-label="Open menu"
      @click="emit('menu')"
    >
      <Menu class="size-6" />
    </button>

    <!-- Search (hidden on very small phones) -->
    <div class="relative hidden w-full max-w-sm sm:block">
      <Search class="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        placeholder="Search"
        class="w-full rounded-full border border-gray-200 bg-page py-2 pr-4 pl-11 text-sm outline-none focus:border-primary dark:border-line-dark dark:bg-page-dark dark:text-white"
      />
    </div>

    <div class="ml-auto flex items-center gap-4">
      <!-- Dark / light button -->
      <button
        class="grid size-10 place-items-center rounded-full bg-page text-gray-600 transition hover:text-primary dark:bg-page-dark dark:text-gray-300"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        @click="toggleTheme"
      >
        <Sun v-if="isDark" class="size-5" />
        <Moon v-else class="size-5" />
      </button>

      <!-- User -->
      <div class="flex items-center gap-3">
        <div
          class="grid size-10 place-items-center rounded-full bg-primary text-sm font-bold text-white"
        >
          AU
        </div>
        <div class="hidden leading-tight sm:block">
          <p class="text-sm font-bold text-gray-800 dark:text-white">Admin User</p>
          <p class="text-xs text-gray-500 dark:text-gray-400">Admin</p>
        </div>
      </div>
    </div>
  </header>
</template>
