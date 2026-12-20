import { ref, watch } from 'vue'

// Start from what the script in index.html already decided (saved choice or computer setting)
const isDark = ref(document.documentElement.classList.contains('dark'))

// Only when the user clicks the toggle: update the <html> class and save the choice
watch(isDark, (dark) => {
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem('theme', dark ? 'dark' : 'light')
})

export function useTheme() {
  const toggleTheme = () => {
    isDark.value = !isDark.value
  }
  return { isDark, toggleTheme }
}
