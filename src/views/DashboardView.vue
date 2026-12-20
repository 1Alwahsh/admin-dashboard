<script setup>
import { Users, Package, ChartLine, History, MapPin, Calendar } from '@lucide/vue'
import StatCard from '../components/StatCard.vue'
import SalesChart from '../components/SalesChart.vue'
import StatusBadge from '../components/StatusBadge.vue'

const stats = [
  {
    title: 'Total User',
    value: '40,689',
    change: 8.5,
    note: 'yesterday',
    icon: Users,
    color: 'purple',
  },
  {
    title: 'Total Order',
    value: '10,293',
    change: 1.3,
    note: 'past week',
    icon: Package,
    color: 'yellow',
  },
  {
    title: 'Total Sales',
    value: '$89,000',
    change: -4.3,
    note: 'yesterday',
    icon: ChartLine,
    color: 'green',
  },
  {
    title: 'Total Pending',
    value: '2,040',
    change: 1.8,
    note: 'yesterday',
    icon: History,
    color: 'orange',
  },
]

const deals = [
  {
    id: '#ORD-001',
    product: 'Wireless Headphones',
    location: 'New York, USA',
    date: '2024-01-15 10:30 AM',
    quantity: 2,
    amount: '$299.98',
    status: 'Completed',
  },
  {
    id: '#ORD-002',
    product: 'Smart Watch',
    location: 'London, UK',
    date: '2024-01-15 09:15 AM',
    quantity: 1,
    amount: '$349.00',
    status: 'Processing',
  },
  {
    id: '#ORD-003',
    product: 'Laptop Stand',
    location: 'Sydney, Australia',
    date: '2024-01-14 04:20 PM',
    quantity: 3,
    amount: '$89.97',
    status: 'In Transit',
  },
  {
    id: '#ORD-004',
    product: 'USB-C Hub',
    location: 'Tokyo, Japan',
    date: '2024-01-14 11:45 AM',
    quantity: 1,
    amount: '$129.00',
    status: 'On Hold',
  },
  {
    id: '#ORD-005',
    product: 'Mechanical Keyboard',
    location: 'Berlin, Germany',
    date: '2024-01-13 03:00 PM',
    quantity: 2,
    amount: '$199.98',
    status: 'Completed',
  },
  {
    id: '#ORD-006',
    product: 'Wireless Mouse',
    location: 'Paris, France',
    date: '2024-01-13 08:30 AM',
    quantity: 4,
    amount: '$159.96',
    status: 'Rejected',
  },
]
</script>

<template>
  <h1 class="mb-6 text-3xl font-bold">Dashboard</h1>

  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
    <StatCard v-for="stat in stats" :key="stat.title" v-bind="stat" />
  </div>

  <div class="mt-6">
    <SalesChart title="Sales Details" />
  </div>

  <div class="mt-6">
    <div class="rounded-2xl bg-white p-5 shadow-sm dark:bg-card-dark">
      <h3 class="text-lg font-bold">Deals Details</h3>
      <div class="mt-4 overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr class="border-b border-gray-200 dark:border-line-dark">
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Product</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Location</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Date/Time</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Quantity</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Amount</th>
              <th class="pr-6 pb-3 font-semibold text-gray-700 dark:text-gray-300">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="deal in deals"
              :key="deal.id"
              class="border-b border-gray-100 last:border-0 dark:border-line-dark"
            >
              <td class="py-4 pr-6 font-medium text-gray-900 dark:text-white">
                {{ deal.product }}
                <div class="text-xs font-normal text-gray-500 dark:text-gray-400">
                  {{ deal.id }}
                </div>
              </td>
              <td class="py-4 pr-6 text-gray-600 dark:text-gray-300">
                <div class="flex items-center gap-1.5">
                  <MapPin class="size-4 shrink-0" />
                  {{ deal.location }}
                </div>
              </td>
              <td class="py-4 pr-6 text-gray-600 dark:text-gray-300">
                <div class="flex items-center gap-1.5">
                  <Calendar class="size-4 shrink-0" />
                  {{ deal.date }}
                </div>
              </td>
              <td class="py-4 pr-6 text-gray-600 dark:text-gray-300">{{ deal.quantity }} pcs</td>
              <td class="py-4 pr-6 font-medium text-gray-900 dark:text-white">{{ deal.amount }}</td>
              <td class="py-4 pr-6">
                <StatusBadge :status="deal.status" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
