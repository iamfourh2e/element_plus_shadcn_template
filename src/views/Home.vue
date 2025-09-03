<template>
  <div class="home">
    <div class="container mx-auto px-4 py-8">
      <!-- Hero Section -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-foreground mb-4">
          shadcn-style Element Plus
        </h1>
        <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
          Experience the modern, clean design of shadcn/ui with the power and flexibility of Element Plus components.
        </p>
      </div>

      <!-- Buttons Section -->
      <div class="mb-12">
        <h2 class="text-2xl font-semibold text-foreground mb-6">Buttons</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <el-button type="primary" size="large">Primary</el-button>
          <el-button type="default" size="large">Secondary</el-button>
          <el-button type="success" size="large">Success</el-button>
          <el-button type="danger" size="large">Danger</el-button>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <el-button type="warning" size="default">Warning</el-button>
          <el-button type="info" size="default">Info</el-button>
          <el-button type="default" size="default" plain>Plain</el-button>
          <el-button type="default" size="default" round>Round</el-button>
        </div>
      </div>

      <!-- Form Elements Section -->
      <div class="mb-12">
        <h2 class="text-2xl font-semibold text-foreground mb-6">Form Elements</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 class="text-lg font-medium text-foreground mb-4">Input Fields</h3>
            <div class="space-y-4">
              <el-input v-model="formData.name" placeholder="Enter your name" />
              <el-input v-model="formData.email" placeholder="Enter your email" type="email" />
              <el-input v-model="formData.password" placeholder="Enter your password" type="password" show-password />
            </div>
          </div>
          <div>
            <h3 class="text-lg font-medium text-foreground mb-4">Select & Date</h3>
            <div class="space-y-4">
              <el-select v-model="formData.country" placeholder="Select country" class="w-full">
                <el-option label="United States" value="us" />
                <el-option label="Canada" value="ca" />
                <el-option label="United Kingdom" value="uk" />
                <el-option label="Australia" value="au" />
              </el-select>
              <el-date-picker v-model="formData.date" type="date" placeholder="Pick a date" class="w-full" />
            </div>
          </div>
        </div>
      </div>

      <!-- Cards Section -->
      <div class="mb-12">
        <h2 class="text-2xl font-semibold text-foreground mb-6">Cards</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <el-card class="hover:shadow-lg transition-all duration-200 rounded-xl">
            <template #header>
              <div class="flex items-center">
                <el-icon class="mr-2"><User /></el-icon>
                <span>User Profile</span>
              </div>
            </template>
            <div class="text-center">
              <el-avatar :size="64" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
              <h3 class="text-lg font-medium text-foreground mt-4">John Doe</h3>
              <p class="text-muted-foreground">Software Developer</p>
            </div>
          </el-card>

          <el-card class="hover:shadow-lg transition-all duration-200 rounded-xl">
            <template #header>
              <div class="flex items-center">
                <el-icon class="mr-2"><TrendCharts /></el-icon>
                <span>Analytics</span>
              </div>
            </template>
            <div class="space-y-3">
              <div class="flex justify-between">
                <span class="text-muted-foreground">Revenue</span>
                <span class="font-medium text-success">$12,345</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted-foreground">Users</span>
                <span class="font-medium text-primary">1,234</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted-foreground">Growth</span>
                <span class="font-medium text-info">+23%</span>
              </div>
            </div>
          </el-card>

          <el-card class="hover:shadow-lg transition-all duration-200 rounded-xl">
            <template #header>
              <div class="flex items-center">
                <el-icon class="mr-2"><Bell /></el-icon>
                <span>Notifications</span>
              </div>
            </template>
            <div class="space-y-2">
              <div class="flex items-center text-sm">
                <el-icon class="mr-2 text-success"><Check /></el-icon>
                <span>System update completed</span>
              </div>
              <div class="flex items-center text-sm">
                <el-icon class="mr-2 text-warning"><Warning /></el-icon>
                <span>New user registration</span>
              </div>
              <div class="flex items-center text-sm">
                <el-icon class="mr-2 text-info"><InfoFilled /></el-icon>
                <span>Database backup ready</span>
              </div>
            </div>
          </el-card>
        </div>
      </div>

      <!-- Table Section -->
      <div class="mb-12">
        <h2 class="text-2xl font-semibold text-foreground mb-6">Data Table</h2>
        <el-table :data="tableData" style="width: 100%" class="rounded-xl overflow-hidden shadow-md">
          <el-table-column prop="name" label="Name" />
          <el-table-column prop="email" label="Email" />
          <el-table-column prop="role" label="Role" />
          <el-table-column prop="status" label="Status">
            <template #default="scope">
              <el-tag :type="getStatusType(scope.row.status)" size="small" class="rounded-full">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="Actions" width="150">
            <template #default="scope">
              <el-button size="small" type="primary" @click="editRow(scope.row)" class="rounded-lg">Edit</el-button>
              <el-button size="small" type="danger" @click="deleteRow(scope.row)" class="rounded-lg">Delete</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- Tabs Section -->
      <div class="mb-12">
        <h2 class="text-2xl font-semibold text-foreground mb-6">Tabs & Navigation</h2>
        <el-tabs v-model="activeTab" class="w-full">
          <el-tab-pane label="Overview" name="overview">
            <div class="p-4 bg-muted rounded-xl">
              <h3 class="text-lg font-medium text-foreground mb-2">Overview Content</h3>
              <p class="text-muted-foreground">
                This is the overview tab content. It demonstrates how tabs look with the new shadcn-style theme.
              </p>
            </div>
          </el-tab-pane>
          <el-tab-pane label="Settings" name="settings">
            <div class="p-4 bg-muted rounded-xl">
              <h3 class="text-lg font-medium text-foreground mb-2">Settings Content</h3>
              <p class="text-muted-foreground">
                This is the settings tab content. You can add form elements or other components here.
              </p>
            </div>
          </el-tab-pane>
          <el-tab-pane label="Analytics" name="analytics">
            <div class="p-4 bg-muted rounded-xl">
              <h3 class="text-lg font-medium text-foreground mb-2">Analytics Content</h3>
              <p class="text-muted-foreground">
                This is the analytics tab content. Perfect for charts and data visualization.
              </p>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>

      <!-- Messages & Notifications Section -->
      <div class="mb-12">
        <h2 class="text-2xl font-semibold text-foreground mb-6">Messages & Notifications</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 class="text-lg font-medium text-foreground mb-4">Message Types</h3>
            <div class="space-y-4">
              <el-button @click="showMessage('success')" type="success" class="rounded-xl">Success Message</el-button>
              <el-button @click="showMessage('warning')" type="warning" class="rounded-xl">Warning Message</el-button>
              <el-button @click="showMessage('error')" type="danger" class="rounded-xl">Error Message</el-button>
              <el-button @click="showMessage('info')" type="info" class="rounded-xl">Info Message</el-button>
            </div>
          </div>
          <div>
            <h3 class="text-lg font-medium text-foreground mb-4">Notifications</h3>
            <div class="space-y-4">
              <el-button @click="showNotification('success')" type="success" class="rounded-xl">Success Notification</el-button>
              <el-button @click="showNotification('warning')" type="warning" class="rounded-xl">Warning Notification</el-button>
              <el-button @click="showNotification('error')" type="danger" class="rounded-xl">Error Notification</el-button>
              <el-button @click="showNotification('info')" type="info" class="rounded-xl">Info Notification</el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination Section -->
      <div class="mb-12">
        <h2 class="text-2xl font-semibold text-foreground mb-6">Pagination</h2>
        <div class="flex justify-center">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[10, 20, 50, 100]"
            :total="100"
            layout="total, sizes, prev, pager, next, jumper"
            class="rounded-lg"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElNotification } from 'element-plus'
import {
  User,
  TrendCharts,
  Bell,
  Check,
  Warning,
  InfoFilled
} from '@element-plus/icons-vue'

// Form data
const formData = ref({
  name: '',
  email: '',
  password: '',
  country: '',
  date: ''
})

// Table data
const tableData = ref([
  { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor', status: 'Inactive' },
  { name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'Active' }
])

// Tabs
const activeTab = ref('overview')

// Pagination
const currentPage = ref(1)
const pageSize = ref(10)

// Methods
const getStatusType = (status: string) => {
  switch (status) {
    case 'Active': return 'success'
    case 'Inactive': return 'danger'
    default: return 'info'
  }
}

const editRow = (row: any) => {
  ElMessage.success(`Editing ${row.name}`)
}

const deleteRow = (row: any) => {
  ElMessage.warning(`Deleting ${row.name}`)
}

const showMessage = (type: 'success' | 'warning' | 'error' | 'info') => {
  ElMessage({
    type,
    message: `This is a ${type} message with shadcn-style styling!`
  })
}

const showNotification = (type: 'success' | 'warning' | 'error' | 'info') => {
  ElNotification({
    type,
    title: `${type.charAt(0).toUpperCase() + type.slice(1)} Notification`,
    message: `This is a ${type} notification with shadcn-style styling!`
  })
}
</script>

<style scoped>
.home {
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

.grid-cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (min-width: 768px) {
  .md\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  
  .md\:grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  
  .md\:grid-cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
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

.space-y-8 > * + * {
  margin-top: 2rem;
}

/* Margin utilities */
.mx-auto {
  margin-left: auto;
  margin-right: auto;
}

.mb-2 {
  margin-bottom: 0.5rem;
}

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

.mr-2 {
  margin-right: 0.5rem;
}

.mt-4 {
  margin-top: 1rem;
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

.p-4 {
  padding: 1rem;
}

/* Text utilities */
.text-center {
  text-align: center;
}

.text-4xl {
  font-size: 2.25rem;
  line-height: 2.5rem;
}

.text-2xl {
  font-size: 1.5rem;
  line-height: 2rem;
}

.text-xl {
  font-size: 1.25rem;
  line-height: 1.75rem;
}

.text-lg {
  font-size: 1.125rem;
  line-height: 1.75rem;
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

/* Max width utilities */
.max-w-2xl {
  max-width: 42rem;
}

/* Width utilities */
.w-full {
  width: 100%;
}

/* Gap utilities */
.gap-4 {
  gap: 1rem;
}

.gap-6 {
  gap: 1.5rem;
}

.gap-8 {
  gap: 2rem;
}

/* Hover utilities */
.hover\:shadow-lg:hover {
  box-shadow: hsl(var(--shadow-lg));
}

/* Transition utilities */
.transition-all {
  transition-property: all;
}

.duration-200 {
  transition-duration: 200ms;
}

/* Flex utilities */
.flex {
  display: flex;
}

.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.justify-center {
  justify-content: center;
}

/* Border radius utilities */
.rounded-lg {
  border-radius: 0.5rem;
}

.overflow-hidden {
  overflow: hidden;
}

/* Background utilities */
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

.text-success {
  color: hsl(var(--success));
}

.text-primary {
  color: hsl(var(--primary));
}

.text-info {
  color: hsl(var(--info));
}
</style>