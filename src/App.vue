<script setup>
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import Topbar from './components/Topbar.vue'

const sidebarOpen = ref(false)
</script>

<template>
  <div class="min-h-screen bg-page text-gray-800 dark:bg-page-dark dark:text-gray-100">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <!-- lg:pl-60 makes space for the sidebar on big screens -->
    <div class="lg:pl-60">
      <Topbar @menu="sidebarOpen = true" />

      <main class="p-4 sm:p-6 lg:p-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>
