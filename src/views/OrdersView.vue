<script setup>
import { ref, computed, watch } from 'vue'
import { Search, Filter, RefreshCw, ChevronDown } from '@lucide/vue'
import StatusBadge from '../components/StatusBadge.vue'
import { orders, orderStatuses, orderTypes } from '../data/orders'

const searchQuery = ref('')
const selectedStatus = ref('')
const selectedType = ref('')
const currentPage = ref(1)
const itemsPerPage = 8

const filteredOrders = computed(() => {
  return orders.filter((order) => {
    const matchesSearch =
      order.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      order.address.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesStatus = !selectedStatus.value || order.status === selectedStatus.value
    const matchesType = !selectedType.value || order.type === selectedType.value

    return matchesSearch && matchesStatus && matchesType
  })
})

const totalPages = computed(() => Math.ceil(filteredOrders.value.length / itemsPerPage))

const paginatedOrders = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredOrders.value.slice(start, start + itemsPerPage)
})

const noResults = computed(() => filteredOrders.value.length === 0)

watch([searchQuery, selectedStatus, selectedType], () => {
  currentPage.value = 1
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedStatus.value = ''
  selectedType.value = ''
}
</script>

<template>
  <div>
    <h1 class="mb-6 text-3xl font-bold">Order Lists</h1>

    <div class="mb-6 rounded-2xl bg-white p-5 shadow-sm dark:bg-card-dark">
      <div>
        <!-- Filters: stacked on phones, one row (that can wrap) on bigger screens -->
        <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div class="relative w-full sm:w-64">
            <Search class="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search by name, ID or address..."
              class="w-full rounded-full border border-gray-200 bg-page py-2 pr-4 pl-10 text-sm outline-none focus:border-primary sm:w-64 dark:border-line-dark dark:bg-page-dark dark:text-white"
            />
          </div>

          <div class="flex flex-col gap-3 min-[400px]:flex-row">
            <div class="relative flex-1">
              <Filter class="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
              <ChevronDown
                class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-400"
              />
              <select
                v-model="selectedStatus"
                class="w-full appearance-none rounded-full border border-gray-200 bg-page py-2 pr-8 pl-10 text-sm outline-none focus:border-primary dark:border-line-dark dark:bg-page-dark dark:text-white"
              >
                <option value="">All Status</option>
                <option v-for="status in orderStatuses" :key="status" :value="status">
                  {{ status }}
                </option>
              </select>
            </div>

            <div class="relative flex-1">
              <Filter class="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
              <ChevronDown
                class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-400"
              />
              <select
                v-model="selectedType"
                class="w-full appearance-none rounded-full border border-gray-200 bg-page py-2 pr-8 pl-10 text-sm outline-none focus:border-primary dark:border-line-dark dark:bg-page-dark dark:text-white"
              >
                <option value="">All Types</option>
                <option v-for="type in orderTypes" :key="type" :value="type">
                  {{ type }}
                </option>
              </select>
            </div>
          </div>

          <button
            @click="resetFilters"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-200 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
          >
            <RefreshCw class="size-4" />
            Reset Filter
          </button>
        </div>
      </div>

      <div class="mt-6 overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr class="border-b border-gray-200 dark:border-line-dark">
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Order ID</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Customer</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Address</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Date</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Type</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="noResults" class="border-b border-gray-100 dark:border-line-dark">
              <td colspan="6" class="py-8 text-center text-gray-500 dark:text-gray-400">
                No orders found
              </td>
            </tr>
            <tr
              v-for="order in paginatedOrders"
              :key="order.id"
              class="border-b border-gray-100 last:border-0 dark:border-line-dark"
            >
              <td class="py-4 pr-6 font-medium text-gray-900 dark:text-white">{{ order.id }}</td>
              <td class="py-4 pr-6 font-medium text-gray-900 dark:text-white">{{ order.name }}</td>
              <td class="py-4 pr-6 text-gray-600 dark:text-gray-300">{{ order.address }}</td>
              <td class="py-4 pr-6 text-gray-600 dark:text-gray-300">{{ order.date }}</td>
              <td class="py-4 pr-6">
                <span
                  class="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:bg-blue-500/15 dark:text-blue-400"
                >
                  {{ order.type }}
                </span>
              </td>
              <td class="py-4 pr-6">
                <StatusBadge :status="order.status" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        v-if="!noResults"
        class="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 dark:border-line-dark"
      >
        <p class="text-sm text-gray-600 dark:text-gray-400">
          Showing {{ (currentPage - 1) * itemsPerPage + 1 }}–{{
            Math.min(currentPage * itemsPerPage, filteredOrders.length)
          }}
          of {{ filteredOrders.length }}
        </p>
        <div class="flex gap-2">
          <button
            :disabled="currentPage === 1"
            @click="currentPage--"
            class="rounded-lg bg-page px-3 py-1.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-page-dark dark:text-gray-300 dark:hover:bg-white/5"
          >
            Previous
          </button>
          <button
            :disabled="currentPage === totalPages || totalPages === 0"
            @click="currentPage++"
            class="rounded-lg bg-page px-3 py-1.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-page-dark dark:text-gray-300 dark:hover:bg-white/5"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
