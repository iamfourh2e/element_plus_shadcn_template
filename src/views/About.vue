<template>
  <div class="about-container">
    <el-card class="about-card">
      <template #header>
        <div class="card-header">
          <span>About Micro Report System</span>
        </div>
      </template>
      
      <div class="about-content">
        <div class="hero-section">
          <h2>🚀 Modern Reporting Solution</h2>
          <p class="subtitle">
            Built with cutting-edge technologies for optimal performance and developer experience.
          </p>
        </div>

        <div class="tech-stack">
          <h3>Technology Stack</h3>
          <div class="tech-grid">
            <div class="tech-item">
              <el-tag type="success" size="large">Vue 3</el-tag>
              <span>Progressive Framework</span>
            </div>
            <div class="tech-item">
              <el-tag type="primary" size="large">TypeScript</el-tag>
              <span>Type Safety</span>
            </div>
            <div class="tech-item">
              <el-tag type="warning" size="large">Vite</el-tag>
              <span>Lightning Fast Build</span>
            </div>
            <div class="tech-item">
              <el-tag type="info" size="large">Element Plus</el-tag>
              <span>UI Components</span>
            </div>
          </div>
        </div>

        <div class="features-section">
          <h3>Key Features</h3>
          <ul class="features-list">
            <li><el-icon><Check /></el-icon> Modern Vue 3 Composition API</li>
            <li><el-icon><Check /></el-icon> Full TypeScript Support</li>
            <li><el-icon><Check /></el-icon> Responsive Design</li>
            <li><el-icon><Check /></el-icon> Component-Based Architecture</li>
            <li><el-icon><Check /></el-icon> Hot Module Replacement (HMR)</li>
            <li><el-icon><Check /></el-icon> Production-Ready Build System</li>
          </ul>
        </div>

        <div class="version-info">
          <el-descriptions title="Project Information" direction="vertical" :column="2" border>
            <el-descriptions-item label="Version">1.0.0</el-descriptions-item>
            <el-descriptions-item label="Build Tool">Vite 7.1.2</el-descriptions-item>
            <el-descriptions-item label="Framework">Vue 3.5.18</el-descriptions-item>
            <el-descriptions-item label="Language">TypeScript 5.8.3</el-descriptions-item>
            <el-descriptions-item label="UI Library">Element Plus 2.11.1</el-descriptions-item>
            <el-descriptions-item label="License">MIT</el-descriptions-item>
          </el-descriptions>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { Check } from '@element-plus/icons-vue'
</script>

<style scoped>
.about-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.about-card {
  background: var(--el-bg-color);
}

.card-header {
  font-size: 1.2em;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.about-content {
  padding: 20px 0;
}

.hero-section {
  text-align: center;
  margin-bottom: 40px;
}

.hero-section h2 {
  color: var(--el-color-primary);
  margin-bottom: 15px;
}

.subtitle {
  font-size: 1.1em;
  color: var(--el-text-color-regular);
  line-height: 1.6;
}

.tech-stack {
  margin-bottom: 40px;
}

.tech-stack h3 {
  color: var(--el-text-color-primary);
  margin-bottom: 20px;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.tech-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 15px;
  border-radius: 8px;
  background: var(--el-fill-color-lighter);
  transition: all 0.2s;
}

.tech-item:hover {
  background: var(--el-fill-color-light);
  transform: translateY(-2px);
}

.tech-item span {
  font-size: 0.9em;
  color: var(--el-text-color-secondary);
}

.features-section {
  margin-bottom: 40px;
}

.features-section h3 {
  color: var(--el-text-color-primary);
  margin-bottom: 20px;
}

.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  color: var(--el-text-color-regular);
}

.features-list .el-icon {
  color: var(--el-color-success);
  font-size: 16px;
}

.version-info {
  margin-top: 30px;
}

@media (max-width: 768px) {
  .tech-grid {
    grid-template-columns: 1fr;
  }
  
  .about-container {
    padding: 10px;
  }
}
</style>