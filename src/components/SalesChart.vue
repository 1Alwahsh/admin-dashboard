<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { useTheme } from '../composables/useTheme'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

const props = defineProps({
  title: String,
})

const { isDark } = useTheme()

const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const data = [35000, 42000, 38000, 45000, 52000, 48000, 55000, 62000, 58000, 67000, 72000, 78000]

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: 'index',
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: isDark.value ? '#1b2431' : '#ffffff',
      titleColor: isDark.value ? '#ffffff' : '#1b2431',
      bodyColor: isDark.value ? '#d1d5db' : '#374151',
      borderColor: isDark.value ? '#313d4f' : '#e5e7eb',
      borderWidth: 1,
      callbacks: {
        label: (context) => `$${context.parsed.y.toLocaleString()}`,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: isDark.value ? '#313d4f' : '#e5e7eb',
      },
      ticks: {
        color: isDark.value ? '#d1d5db' : '#6b7280',
        callback: (value) => `$${value.toLocaleString()}`,
      },
    },
    x: {
      grid: {
        display: false,
      },
      ticks: {
        color: isDark.value ? '#d1d5db' : '#6b7280',
      },
    },
  },
}))

const chartData = {
  labels,
  datasets: [
    {
      label: 'Sales',
      data,
      fill: true,
      tension: 0.4,
      borderColor: '#4880ff',
      backgroundColor: 'rgba(72, 128, 255, 0.1)',
      pointBackgroundColor: '#4880ff',
      pointBorderColor: '#4880ff',
      pointBorderWidth: 2,
      pointRadius: 3,
      pointHoverRadius: 5,
    },
  ],
}
</script>

<template>
  <div class="rounded-2xl bg-white p-5 shadow-sm dark:bg-card-dark">
    <h3 class="text-lg font-bold">{{ title }}</h3>
    <div class="mt-4 h-72 sm:h-80">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>
