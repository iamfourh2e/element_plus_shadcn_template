<template>
  <div class="report-menu">
    <div class="menu-header">Reports</div>
    <el-menu
      :default-active="modelValue"
      class="el-menu-vertical"
      @select="onSelect"
      :router="false"
    >
      <el-menu-item
        v-for="item in items"
        :key="item.value"
        :index="item.value"
      >
        <el-icon v-if="item.icon" class="mr-2">
          <component :is="item.icon" />
        </el-icon>
        <span>{{ item.label }}</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup lang="ts">

export interface ReportItem {
  label: string
  value: string
  icon?: any
}

const props = defineProps<{
  items: ReportItem[]
  modelValue: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}>()

const onSelect = (value: string) => {
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<style scoped>
.report-menu {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: calc(hsl(var(--radius)) + 0.25rem);
  overflow: hidden;
}

.menu-header {
  padding: 0.75rem 1rem;
  font-weight: 600;
  color: hsl(var(--foreground));
  border-bottom: 1px solid hsl(var(--border));
}

.el-menu-vertical {
  border-right: none;
}

.mr-2 { margin-right: 0.5rem; }
</style>
