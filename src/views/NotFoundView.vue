<template>
  <div class="flex min-h-[60vh] flex-col items-center justify-center text-center">
    <h1 class="text-6xl font-bold text-gray-200 dark:text-gray-700">404</h1>
    <h2 class="mt-4 text-2xl font-bold">Page Not Found</h2>
    <p class="mt-2 text-gray-500 dark:text-gray-400">The page you're looking for doesn't exist.</p>
    <RouterLink
      to="/"
      class="mt-6 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
    >
      Go to Dashboard
    </RouterLink>
  </div>
</template>
