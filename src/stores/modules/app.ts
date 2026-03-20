import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarOpened = ref(true)
  const theme = ref<'light' | 'dark'>('light')
  const language = ref('zh-CN')

  function toggleSidebar() {
    sidebarOpened.value = !sidebarOpened.value
  }

  function setTheme(newTheme: 'light' | 'dark') {
    theme.value = newTheme
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  function setLanguage(lang: string) {
    language.value = lang
  }

  return {
    sidebarOpened,
    theme,
    language,
    toggleSidebar,
    setTheme,
    setLanguage
  }
})
