<template>
  <div class="store-demo">
    <div class="container mx-auto px-4 py-8">
      <h2 class="text-3xl font-bold text-foreground mb-8 text-center">
        Pinia Store Management Demo
      </h2>

      <!-- App Store Section -->
      <div class="mb-12">
        <h3 class="text-2xl font-semibold text-foreground mb-6">App Store</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-6">
            <div class="p-6 bg-card rounded-xl border border-border">
              <h4 class="text-lg font-medium text-foreground mb-4">Theme Management</h4>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Current Theme:</span>
                  <span class="font-medium text-primary">{{ appStore.theme }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Dark Mode:</span>
                  <span class="font-medium" :class="appStore.isDarkMode ? 'text-success' : 'text-muted-foreground'">
                    {{ appStore.isDarkMode ? 'Yes' : 'No' }}
                  </span>
                </div>
                <el-button @click="appStore.toggleTheme" type="primary" class="w-full">
                  Toggle Theme
                </el-button>
              </div>
            </div>

            <div class="p-6 bg-card rounded-xl border border-border">
              <h4 class="text-lg font-medium text-foreground mb-4">Sidebar Management</h4>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Sidebar Width:</span>
                  <span class="font-medium text-primary">{{ appStore.sidebarWidth }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Collapsed:</span>
                  <span class="font-medium" :class="appStore.sidebarCollapsed ? 'text-warning' : 'text-success'">
                    {{ appStore.sidebarCollapsed ? 'Yes' : 'No' }}
                  </span>
                </div>
                <el-button @click="appStore.toggleSidebar" type="default" class="w-full">
                  Toggle Sidebar
                </el-button>
              </div>
            </div>
          </div>

          <div class="space-y-6">
            <div class="p-6 bg-card rounded-xl border border-border">
              <h4 class="text-lg font-medium text-foreground mb-4">Notifications</h4>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Unread:</span>
                  <span class="font-medium text-primary">{{ appStore.unreadNotifications }}</span>
                </div>
                <div class="space-y-2">
                  <el-button @click="addTestNotification('success')" type="success" size="small" class="w-full">
                    Add Success
                  </el-button>
                  <el-button @click="addTestNotification('warning')" type="warning" size="small" class="w-full">
                    Add Warning
                  </el-button>
                  <el-button @click="addTestNotification('error')" type="danger" size="small" class="w-full">
                    Add Error
                  </el-button>
                  <el-button @click="addTestNotification('info')" type="info" size="small" class="w-full">
                    Add Info
                  </el-button>
                </div>
                <el-button @click="appStore.clearAllNotifications" type="default" size="small" class="w-full">
                  Clear All
                </el-button>
              </div>
            </div>

            <div class="p-6 bg-card rounded-xl border border-border">
              <h4 class="text-lg font-medium text-foreground mb-4">Notification List</h4>
              <div class="space-y-2 max-h-40 overflow-y-auto">
                <div v-if="appStore.notifications.length === 0" class="text-muted-foreground text-center py-4">
                  No notifications
                </div>
                <div 
                  v-for="notification in appStore.notifications" 
                  :key="notification.id"
                  class="p-3 bg-muted rounded-lg border border-border"
                >
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-2">
                      <el-tag :type="notification.type" size="small" class="rounded-full">
                        {{ notification.type }}
                      </el-tag>
                      <span class="text-sm text-foreground">{{ notification.message }}</span>
                    </div>
                    <el-button 
                      @click="appStore.removeNotification(notification.id)" 
                      type="text" 
                      size="small"
                      class="text-muted-foreground hover:text-foreground"
                    >
                      ×
                    </el-button>
                  </div>
                  <div class="text-xs text-muted-foreground mt-1">
                    {{ formatTime(notification.timestamp) }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- User Store Section -->
      <div class="mb-12">
        <h3 class="text-2xl font-semibold text-foreground mb-6">User Store</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-6">
            <div class="p-6 bg-card rounded-xl border border-border">
              <h4 class="text-lg font-medium text-foreground mb-4">Authentication</h4>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Status:</span>
                  <span class="font-medium" :class="userStore.isAuthenticated ? 'text-success' : 'text-muted-foreground'">
                    {{ userStore.isAuthenticated ? 'Authenticated' : 'Not Authenticated' }}
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Loading:</span>
                  <span class="font-medium" :class="userStore.isLoading ? 'text-warning' : 'text-success'">
                    {{ userStore.isLoading ? 'Yes' : 'No' }}
                  </span>
                </div>
                
                <div v-if="!userStore.isAuthenticated" class="space-y-3">
                  <el-input v-model="loginForm.email" placeholder="Email" type="email" />
                  <el-input v-model="loginForm.password" placeholder="Password" type="password" show-password />
                  <el-button @click="handleLogin" type="primary" class="w-full" :loading="userStore.isLoading">
                    Login
                  </el-button>
                </div>
                
                <div v-else class="space-y-3">
                  <el-button @click="userStore.logout" type="danger" class="w-full">
                    Logout
                  </el-button>
                </div>
              </div>
            </div>

            <div v-if="userStore.currentUser" class="p-6 bg-card rounded-xl border border-border">
              <h4 class="text-lg font-medium text-foreground mb-4">User Profile</h4>
              <div class="space-y-4">
                <div class="flex items-center space-x-3">
                  <el-avatar :size="48" :src="userStore.currentUser.avatar" />
                  <div>
                    <div class="font-medium text-foreground">{{ userStore.currentUser.name }}</div>
                    <div class="text-sm text-muted-foreground">{{ userStore.currentUser.email }}</div>
                  </div>
                </div>
                <div class="space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Role:</span>
                    <el-tag :type="getRoleType(userStore.currentUser.role)" size="small" class="rounded-full">
                      {{ userStore.currentUser.role }}
                    </el-tag>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Admin:</span>
                    <span class="font-medium" :class="userStore.isAdmin ? 'text-success' : 'text-muted-foreground'">
                      {{ userStore.isAdmin ? 'Yes' : 'No' }}
                    </span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Initials:</span>
                    <span class="font-medium text-primary">{{ userStore.userInitials }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-6">
            <div v-if="userStore.currentUser" class="p-6 bg-card rounded-xl border border-border">
              <h4 class="text-lg font-medium text-foreground mb-4">Permissions</h4>
              <div class="space-y-3">
                <div class="text-sm text-muted-foreground mb-2">Available Permissions:</div>
                <div class="flex flex-wrap gap-2">
                  <el-tag 
                    v-for="permission in userStore.currentUser.permissions" 
                    :key="permission"
                    type="success" 
                    size="small" 
                    class="rounded-full"
                  >
                    {{ permission }}
                  </el-tag>
                </div>
                <div class="pt-4 space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Can Read:</span>
                    <span class="font-medium" :class="userStore.hasPermission('read') ? 'text-success' : 'text-muted-foreground'">
                      {{ userStore.hasPermission('read') ? 'Yes' : 'No' }}
                    </span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Can Write:</span>
                    <span class="font-medium" :class="userStore.hasPermission('write') ? 'text-success' : 'text-muted-foreground'">
                      {{ userStore.hasPermission('write') ? 'Yes' : 'No' }}
                    </span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Can Delete:</span>
                    <span class="font-medium" :class="userStore.hasPermission('delete') ? 'text-success' : 'text-muted-foreground'">
                      {{ userStore.hasPermission('delete') ? 'Yes' : 'No' }}
                    </span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-muted-foreground">Is Admin:</span>
                    <span class="font-medium" :class="userStore.hasPermission('admin') ? 'text-success' : 'text-muted-foreground'">
                      {{ userStore.hasPermission('admin') ? 'Yes' : 'No' }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="userStore.currentUser" class="p-6 bg-card rounded-xl border border-border">
              <h4 class="text-lg font-medium text-foreground mb-4">User Preferences</h4>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Language:</span>
                  <el-select v-model="userStore.userPreferences.language" size="small" class="w-24">
                    <el-option label="EN" value="en" />
                    <el-option label="KH" value="kh" />
                  </el-select>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Email Notifications:</span>
                  <el-switch v-model="userStore.userPreferences.emailNotifications" />
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Push Notifications:</span>
                  <el-switch v-model="userStore.userPreferences.pushNotifications" />
                </div>
                <el-button @click="savePreferences" type="primary" size="small" class="w-full">
                  Save Preferences
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Store Information -->
      <div class="text-center">
        <div class="p-6 bg-muted rounded-xl border border-border max-w-2xl mx-auto">
          <h4 class="text-lg font-medium text-foreground mb-4">Store Information</h4>
          <p class="text-muted-foreground mb-4">
            This demo showcases Pinia state management with two stores:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div>
              <h5 class="font-medium text-foreground mb-2">App Store</h5>
              <ul class="text-sm text-muted-foreground space-y-1">
                <li>• Theme management</li>
                <li>• Sidebar state</li>
                <li>• Notifications</li>
                <li>• Global app state</li>
              </ul>
            </div>
            <div>
              <h5 class="font-medium text-foreground mb-2">User Store</h5>
              <ul class="text-sm text-muted-foreground space-y-1">
                <li>• Authentication</li>
                <li>• User profile</li>
                <li>• Permissions</li>
                <li>• User preferences</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAppStore } from '../stores/app'
import { useUserStore } from '../stores/user'

// Store instances
const appStore = useAppStore()
const userStore = useUserStore()

// Login form
const loginForm = ref({
  email: 'demo@example.com',
  password: 'password123'
})

// Methods
const addTestNotification = (type: 'success' | 'warning' | 'error' | 'info') => {
  const messages = {
    success: 'This is a success notification!',
    warning: 'This is a warning notification!',
    error: 'This is an error notification!',
    info: 'This is an info notification!'
  }
  appStore.addNotification(type, messages[type])
}

const handleLogin = async () => {
  const result = await userStore.login(loginForm.value.email, loginForm.value.password)
  if (result.success) {
    appStore.addNotification('success', 'Login successful!')
  } else {
    appStore.addNotification('error', 'Login failed!')
  }
}

const savePreferences = () => {
  userStore.updatePreferences(userStore.userPreferences)
  appStore.addNotification('success', 'Preferences saved!')
}

const getRoleType = (role: string) => {
  switch (role) {
    case 'admin': return 'danger'
    case 'manager': return 'warning'
    case 'user': return 'info'
    default: return 'default'
  }
}

const formatTime = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(new Date(date))
}
</script>

<style scoped>
.store-demo {
  min-height: 100vh;
  background: hsl(var(--background));
}

.container {
  max-width: 1200px;
}

/* Grid utilities */
.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

@media (min-width: 768px) {
  .md\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* Spacing utilities */
.space-y-2 > * + * {
  margin-top: 0.5rem;
}

.space-y-3 > * + * {
  margin-top: 0.75rem;
}

.space-y-4 > * + * {
  margin-top: 1rem;
}

.space-y-6 > * + * {
  margin-top: 1.5rem;
}

/* Margin utilities */
.mb-4 {
  margin-bottom: 1rem;
}

.mb-6 {
  margin-bottom: 1.5rem;
}

.mb-8 {
  margin-bottom: 2rem;
}

.mb-12 {
  margin-bottom: 3rem;
}

/* Padding utilities */
.px-4 {
  padding-left: 1rem;
  padding-right: 1rem;
}

.py-8 {
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.p-6 {
  padding: 1.5rem;
}

.p-3 {
  padding: 0.75rem;
}

.pt-4 {
  padding-top: 1rem;
}

/* Text utilities */
.text-center {
  text-align: center;
}

.text-3xl {
  font-size: 1.875rem;
  line-height: 2.25rem;
}

.text-2xl {
  font-size: 1.5rem;
  line-height: 2rem;
}

.text-lg {
  font-size: 1.125rem;
  line-height: 1.75rem;
}

.text-sm {
  font-size: 0.875rem;
  line-height: 1.25rem;
}

.text-xs {
  font-size: 0.75rem;
  line-height: 1rem;
}

.font-bold {
  font-weight: 700;
}

.font-semibold {
  font-weight: 600;
}

.font-medium {
  font-weight: 500;
}

/* Width utilities */
.w-full {
  width: 100%;
}

.w-24 {
  width: 6rem;
}

.max-w-2xl {
  max-width: 42rem;
}

.mx-auto {
  margin-left: auto;
  margin-right: auto;
}

/* Gap utilities */
.gap-2 {
  gap: 0.5rem;
}

.gap-3 {
  gap: 0.75rem;
}

.gap-4 {
  gap: 1rem;
}

.gap-8 {
  gap: 2rem;
}

/* Flex utilities */
.flex {
  display: flex;
}

.flex-wrap {
  flex-wrap: wrap;
}

.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.space-x-2 > * + * {
  margin-left: 0.5rem;
}

.space-x-3 > * + * {
  margin-left: 0.75rem;
}

/* Border utilities */
.border {
  border-width: 1px;
}

.border-border {
  border-color: hsl(var(--border));
}

/* Background utilities */
.bg-card {
  background-color: hsl(var(--card));
}

.bg-muted {
  background-color: hsl(var(--muted));
}

/* Text color utilities */
.text-foreground {
  color: hsl(var(--foreground));
}

.text-muted-foreground {
  color: hsl(var(--muted-foreground));
}

.text-primary {
  color: hsl(var(--primary));
}

.text-success {
  color: hsl(var(--success));
}

.text-warning {
  color: hsl(var(--warning));
}

.text-danger {
  color: hsl(var(--destructive));
}

.text-info {
  color: hsl(var(--info));
}

/* Border radius utilities */
.rounded-xl {
  border-radius: calc(hsl(var(--radius)) + 0.25rem);
}

.rounded-lg {
  border-radius: calc(hsl(var(--radius)) + 0.125rem);
}

.rounded-full {
  border-radius: 9999px;
}

/* Overflow utilities */
.overflow-y-auto {
  overflow-y: auto;
}

/* Max height utilities */
.max-h-40 {
  max-height: 10rem;
}
</style>
