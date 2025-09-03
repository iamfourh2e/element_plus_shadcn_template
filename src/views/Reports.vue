<template>
  <div class="reports-container">
    <!-- Reports shell (shared controls only) -->
  

    <!-- Report Preview with Menu -->
    <div class="report-preview">
      <div >

     

      <div class="action-buttons">
       
        <el-button @click="printReport" type="primary">
          <el-icon><Printer /></el-icon>
          Print
        </el-button>
        <el-button @click="exportExcel" type="warning">
          <el-icon><Download /></el-icon>
          Excel
        </el-button>
        <el-button @click="emailReport" type="info">
          <el-icon><Message /></el-icon>
          E-mail
        </el-button>
        <el-radio-group v-model="reportLayout" @change="updateLayout">
            <el-radio label="portrait">Portrait</el-radio>
            <el-radio label="landscape">Landscape</el-radio>
          </el-radio-group>
      </div>

    </div>
      <div class="preview-header">
        <h3 class="text-lg font-semibold">Report Preview</h3>
        <div class="preview-info">
          <span class="layout-badge">{{ reportLayout.toUpperCase() }}</span>
          <span class="type-badge">{{ getReportTitle() }}</span>
          <span class="time-badge">{{ getCurrentTime() }}</span>
        </div>
      </div>

      <div class="preview-container">
        <div class="report-layout-grid">
          <!-- Left: Report Menu -->
          <aside class="report-menu-col">
            <ReportMenu
              v-model="reportType"
              :items="reportItems"
              @change="onReportTypeChange"
            />
          </aside>

          <!-- Right: Dynamic Report -->
          <main class="report-content-col">
            <component
              :is="activeReportComponent"
              ref="activeReportRef"
              :layout="reportLayout"
              @refresh="handleChildRefresh"
            />
          </main>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { 
  Refresh, 
  Download, 
  Setting,
  Message,
  ArrowDown,
  Printer
} from '@element-plus/icons-vue'
import ReportMenu, { type ReportItem } from '../components/ReportMenu.vue'
import InventoryReport from '../components/reports/InventoryReport.vue'
import SalesReport from '../components/reports/SalesReport.vue'

// Report state
const reportLayout = ref<'portrait' | 'landscape'>('portrait')
const reportType = ref<'inventory' | 'sales'>('inventory')
const isGenerating = ref(false)

// Report menu items
const reportItems: ReportItem[] = [
  { label: 'Inventory Valuation Detail', value: 'inventory', icon: ArrowDown },
  { label: 'Sales Transaction Detail', value: 'sales', icon: ArrowDown }
]

// Active child component reference
const activeReportRef = ref<{ printReport: () => void } | null>(null)

const activeReportComponent = computed(() => {
  return reportType.value === 'inventory' ? InventoryReport : SalesReport
})

// Methods
const updateLayout = () => {
  document.documentElement.style.setProperty('--report-layout', reportLayout.value)
}

const onReportTypeChange = () => {
  refreshActiveReport()
}

const refreshActiveReport = () => {
  isGenerating.value = true
  setTimeout(() => {
    isGenerating.value = false
  }, 250)
}

const customizeReport = () => {
  console.log('Customize report clicked')
}

const exportExcel = () => {
  const link = document.createElement('a')
  link.href = '#'
  link.download = `${getReportTitle()}-${getCurrentDate()}.xlsx`
  link.click()
}

const emailReport = () => {
  console.log('Email report clicked')
}

const printReport = () => {
  activeReportRef.value?.printReport()
}

const getReportTitle = () => {
  const titles: Record<string, string> = {
    inventory: 'Inventory Valuation Detail',
    sales: 'Sales Transaction Detail'
  }
  return titles[reportType.value] || 'Report'
}

const getCurrentDate = () => {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getCurrentTime = () => {
  return new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
}

const handleChildRefresh = () => {
  refreshActiveReport()
}

onMounted(() => {
  updateLayout()
  refreshActiveReport()
})
</script>

<style scoped>
.reports-container {
  min-height: 100vh;
  background: hsl(var(--background));
  padding: 1rem;
}

.report-controls {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: calc(hsl(var(--radius)) + 0.25rem);
  padding: 1.25rem;
  margin-bottom: 1rem;
  box-shadow: hsl(var(--shadow-md));
}

.controls-header {
  text-align: center;
  margin-bottom: 1rem;
}

.controls-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.control-group { display: flex; flex-direction: column; gap: 0.5rem; }
.control-label { font-weight: 500; color: hsl(var(--foreground)); }

.action-buttons { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }

.report-preview { background: hsl(var(--card)); border: 1px solid hsl(var(--border)); border-radius: calc(hsl(var(--radius)) + 0.25rem); padding: 1.25rem; box-shadow: hsl(var(--shadow-md)); }
.preview-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 1px solid hsl(var(--border)); }
.preview-info { display: flex; gap: 0.5rem; }
.layout-badge, .type-badge, .time-badge { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); padding: 0.2rem 0.5rem; border-radius: calc(hsl(var(--radius)) - 0.125rem); font-size: 0.7rem; font-weight: 500; }
.type-badge { background: hsl(var(--secondary)); color: hsl(var(--secondary-foreground)); }
.time-badge { background: hsl(var(--info)); color: hsl(var(--info-foreground)); }

.preview-container { background: hsl(var(--muted)); border-radius: calc(hsl(var(--radius)) + 0.125rem); padding: 0.75rem; }
.report-layout-grid { display: grid; grid-template-columns: 260px 1fr; gap: 0.75rem; }

/* Inventory table (shared styles from previous version retained in child components) */
.section { margin-bottom: 1rem; }
.table-container { overflow-x: auto; }
.inventory-table { width: 100%; border-collapse: collapse; border: 1px solid hsl(var(--border)); border-radius: calc(hsl(var(--radius)) + 0.125rem); overflow: hidden; font-size: 0.875rem; }
.inventory-table th, .inventory-table td { padding: 0.4rem; text-align: left; border-bottom: 1px solid hsl(var(--border)); vertical-align: top; }
.inventory-table th { background: hsl(var(--muted)); font-weight: 600; color: hsl(var(--foreground)); font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; }
.type-col { width: 12%; } .date-col { width: 12%; } .name-col { width: 25%; } .num-col { width: 10%; } .qty-col, .cost-col, .onhand-col, .avgcost-col { width: 10%; text-align: right; } .asset-col { width: 13%; text-align: right; }

@media (max-width: 1024px) {
  .report-layout-grid { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .reports-container { padding: 0.75rem; }
  .controls-grid { grid-template-columns: 1fr; }
  .action-buttons { flex-direction: column; gap: 0.5rem; }
  .inventory-table { font-size: 0.75rem; }
  .inventory-table th, .inventory-table td { padding: 0.3rem; }
  .type-col, .date-col, .num-col { width: auto; }
}
</style>