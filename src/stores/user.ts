import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'user' | 'manager'
  permissions: string[]
  lastLogin?: Date
  createdAt: Date
}

export const useUserStore = defineStore('user', () => {
  // State
  const currentUser = ref<User | null>(null)
  const isAuthenticated = ref(false)
  const isLoading = ref(false)
  const userPreferences = ref({
    language: 'en',
    timezone: 'UTC',
    emailNotifications: true,
    pushNotifications: false
  })

  // Getters
  const hasPermission = computed(() => (permission: string) => {
    if (!currentUser.value) return false
    return currentUser.value.permissions.includes(permission)
  })

  const isAdmin = computed(() => {
    return currentUser.value?.role === 'admin'
  })

  const userInitials = computed(() => {
    if (!currentUser.value?.name) return ''
    return currentUser.value.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
  })

  // Actions
  const login = async (email: string, password: string) => {
    isLoading.value = true
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock user data
      const user: User = {
        id: '1',
        email,
        name: 'John Doe',
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        role: 'admin',
        permissions: ['read', 'write', 'delete', 'admin'],
        lastLogin: new Date(),
        createdAt: new Date('2024-01-01')
      }
      
      currentUser.value = user
      isAuthenticated.value = true
      
      // Store in localStorage
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('isAuthenticated', 'true')
      
      return { success: true, user }
    } catch (error) {
      return { success: false, error: 'Login failed' }
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    currentUser.value = null
    isAuthenticated.value = false
    localStorage.removeItem('user')
    localStorage.removeItem('isAuthenticated')
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (!currentUser.value) return false
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Update user data
      currentUser.value = { ...currentUser.value, ...updates }
      
      // Update localStorage
      localStorage.setItem('user', JSON.stringify(currentUser.value))
      
      return true
    } catch (error) {
      return false
    }
  }

  const updatePreferences = (preferences: Partial<typeof userPreferences.value>) => {
    userPreferences.value = { ...userPreferences.value, ...preferences }
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences.value))
  }

  const checkAuth = () => {
    const storedUser = localStorage.getItem('user')
    const storedAuth = localStorage.getItem('isAuthenticated')
    
    if (storedUser && storedAuth === 'true') {
      try {
        currentUser.value = JSON.parse(storedUser)
        isAuthenticated.value = true
      } catch (error) {
        logout()
      }
    }
  }

  const loadPreferences = () => {
    const stored = localStorage.getItem('userPreferences')
    if (stored) {
      try {
        userPreferences.value = { ...userPreferences.value, ...JSON.parse(stored) }
      } catch (error) {
        // Use default preferences
      }
    }
  }

  // Initialize store
  checkAuth()
  loadPreferences()

  return {
    // State
    currentUser,
    isAuthenticated,
    isLoading,
    userPreferences,
    
    // Getters
    hasPermission,
    isAdmin,
    userInitials,
    
    // Actions
    login,
    logout,
    updateProfile,
    updatePreferences,
    checkAuth
  }
})
