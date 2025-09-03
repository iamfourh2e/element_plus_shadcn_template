import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // State
  const theme = ref<'light' | 'dark'>('light')
  const sidebarCollapsed = ref(false)
  const notifications = ref<Array<{
    id: string
    type: 'success' | 'warning' | 'error' | 'info'
    message: string
    timestamp: Date
  }>>([])

  // Getters
  const isDarkMode = computed(() => theme.value === 'dark')
  const unreadNotifications = computed(() => notifications.value.length)
  const sidebarWidth = computed(() => sidebarCollapsed.value ? '64px' : '240px')

  // Actions
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  const addNotification = (type: 'success' | 'warning' | 'error' | 'info', message: string) => {
    const notification = {
      id: Date.now().toString(),
      type,
      message,
      timestamp: new Date()
    }
    notifications.value.push(notification)
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      removeNotification(notification.id)
    }, 5000)
  }

  const removeNotification = (id: string) => {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }

  const clearAllNotifications = () => {
    notifications.value = []
  }

  return {
    // State
    theme,
    sidebarCollapsed,
    notifications,
    
    // Getters
    isDarkMode,
    unreadNotifications,
    sidebarWidth,
    
    // Actions
    toggleTheme,
    toggleSidebar,
    addNotification,
    removeNotification,
    clearAllNotifications
  }
})
