<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { House, Document, InfoFilled, Menu, Close, Monitor, DataAnalysis } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const activeIndex = ref('/')
const isMobileMenuOpen = ref(false)

// Update active menu item based on current route
watch(() => route.path, (newPath) => {
  activeIndex.value = newPath
  isMobileMenuOpen.value = false
}, { immediate: true })

const handleSelect = (key: string) => {
  activeIndex.value = key
  router.push(key)
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<template>
  <div id="app">
    <!-- Navigation Header -->
    <el-container>
      <el-header   class="app-header fixed">
        <div class="header-content">
          <div class="logo-section">
            <h2 class="app-title">
              <span class="logo-icon">📊</span>
              <span class="logo-text">Micro Report</span>
            </h2>
          </div>
          
          <!-- Desktop Navigation -->
          <el-menu
            :default-active="activeIndex"
            mode="horizontal"
            @select="handleSelect"
            class="nav-menu desktop-nav"
          >
            <el-menu-item index="/" class="nav-item">
              <el-icon class="nav-icon"><House /></el-icon>
              <span>Home</span>
            </el-menu-item>
            <el-menu-item index="/reports" class="nav-item">
              <el-icon class="nav-icon"><Document /></el-icon>
              <span>Reports</span>
            </el-menu-item>
            <el-menu-item index="/about" class="nav-item">
              <el-icon class="nav-icon"><InfoFilled /></el-icon>
              <span>About</span>
            </el-menu-item>
          </el-menu>

          <!-- Mobile Menu Button -->
          <div class="mobile-menu-button">
            <el-button
              type="text"
              @click="toggleMobileMenu"
              class="mobile-toggle-btn"
            >
              <el-icon v-if="!isMobileMenuOpen"><Menu /></el-icon>
              <el-icon v-else><Close /></el-icon>
            </el-button>
          </div>
        </div>

        <!-- Mobile Navigation -->
        <div v-show="isMobileMenuOpen" class="mobile-nav">
          <div class="mobile-nav-item" @click="handleSelect('/')">
            <el-icon><House /></el-icon>
            <span>Home</span>
          </div>
          <div class="mobile-nav-item" @click="handleSelect('/reports')">
            <el-icon><Document /></el-icon>
            <span>Reports</span>
          </div>
          <div class="mobile-nav-item" @click="handleSelect('/demo')">
            <el-icon><InfoFilled /></el-icon>
            <span>Demo</span>
          </div>
          <div class="mobile-nav-item" @click="handleSelect('/about')">
            <el-icon><InfoFilled /></el-icon>
            <span>About</span>
          </div>
        </div>
      </el-header>
      
      <!-- Main Content Area -->
      <el-main class="app-main">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
      
      <!-- Footer -->
      <el-footer class="app-footer">
        <div class="footer-content">
          <div class="footer-text">
            <span>© 2024 Micro Report System</span>
            <span class="footer-separator">•</span>
            <span>Built with Vue 3 + TypeScript + Element Plus</span>
            <span class="footer-separator">•</span>
            <span>shadcn-style Theme</span>
          </div>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  background: hsl(var(--background));
  color: hsl(var(--foreground));
}

.app-header {
  background: hsl(var(--card));
  border-bottom: 1px solid hsl(var(--border));
  padding: 0;
  height: auto;
  min-height: 64px;
  box-shadow: hsl(var(--shadow-sm));
  position: relative;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.logo-section {
  display: flex;
  align-items: center;
}

.app-title {
  display: flex;
  align-items: center;
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: hsl(var(--foreground));
}

.logo-icon {
  font-size: 1.75rem;
  margin-right: 0.75rem;
}

.logo-text {
  background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.8));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Desktop Navigation */
.nav-menu.desktop-nav {
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
}

.nav-menu.desktop-nav .nav-item {
  height: 64px;
  line-height: 64px;
  padding: 0 1.25rem;
  color: hsl(var(--muted-foreground));
  font-weight: 500;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  border-bottom: 2px solid transparent;
}

.nav-menu.desktop-nav .nav-item:hover {
  color: hsl(var(--foreground));
  background-color: hsl(var(--accent));
}

.nav-menu.desktop-nav .nav-item.is-active {
  color: hsl(var(--primary));
  border-bottom-color: hsl(var(--primary));
  background-color: hsl(var(--accent));
}

.nav-icon {
  margin-right: 0.5rem;
  font-size: 1.125rem;
}

/* Mobile Menu Button */
.mobile-menu-button {
  display: none;
}

.mobile-toggle-btn {
  color: hsl(var(--foreground));
  font-size: 1.25rem;
  padding: 0.5rem;
}

/* Mobile Navigation */
.mobile-nav {
  display: none;
  background: hsl(var(--card));
  border-top: 1px solid hsl(var(--border));
  padding: 1rem 0;
}

.mobile-nav-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  color: hsl(var(--muted-foreground));
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-nav-item:hover {
  color: hsl(var(--foreground));
  background-color: hsl(var(--accent));
}

.mobile-nav-item .el-icon {
  margin-right: 0.75rem;
  font-size: 1.125rem;
}

.app-main {
  flex: 1;
  padding: 0;
  background: hsl(var(--background));
  min-height: calc(100vh - 64px - 80px);
}

.app-footer {
  background: hsl(var(--card));
  border-top: 1px solid hsl(var(--border));
  padding: 1.5rem 0;
  height: auto;
  min-height: 80px;
  box-shadow: hsl(var(--shadow-sm));
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  text-align: center;
}

.footer-text {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  color: hsl(var(--muted-foreground));
  font-size: 0.875rem;
}

.footer-separator {
  color: hsl(var(--border));
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .desktop-nav {
    display: none !important;
  }
  
  .mobile-menu-button {
    display: block;
  }
  
  .mobile-nav {
    display: block;
  }
  
  .header-content {
    padding: 0 1rem;
  }
  
  .footer-content {
    padding: 0 1rem;
  }
  
  .app-title {
    font-size: 1.25rem;
  }
  
  .logo-icon {
    font-size: 1.5rem;
    margin-right: 0.5rem;
  }
}

@media (max-width: 480px) {
  .header-content {
    padding: 0 0.75rem;
  }
  
  .footer-content {
    padding: 0 0.75rem;
  }
  
  .footer-text {
    flex-direction: column;
    gap: 0.25rem;
  }
  
  .footer-separator {
    display: none;
  }
}

/* Focus states for accessibility */
.nav-item:focus-visible,
.mobile-nav-item:focus-visible,
.mobile-toggle-btn:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
  border-radius: hsl(var(--radius));
}

/* Hover effects */
.app-header:hover {
  box-shadow: hsl(var(--shadow-md));
}

.app-footer:hover {
  box-shadow: hsl(var(--shadow-md));
}
</style>
