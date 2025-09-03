<template>
  <div class="inventory-report">
    <!-- Filters specific to Inventory report -->
    <el-row class="controls-grid" :gutter="12">
      <el-col :xs="24" :sm="12" :md="8">
        <div class="control-group">
          <label class="control-label">Date Range</label>
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="to"
            start-placeholder="Start date"
            end-placeholder="End date"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            @change="emitRefresh"
          />
        </div>
      </el-col>

      <el-col :xs="24" :sm="12" :md="6">
        <div class="control-group">
          <label class="control-label">Warehouse</label>
          <el-select v-model="warehouse" placeholder="All Warehouses" clearable @change="emitRefresh">
            <el-option label="All Warehouses" value="" />
            <el-option label="Main Warehouse" value="main" />
            <el-option label="Secondary Warehouse" value="secondary" />
          </el-select>
        </div>
      </el-col>

      <el-col :xs="24" :sm="12" :md="6">
        <div class="control-group">
          <label class="control-label">Category</label>
          <el-select v-model="category" placeholder="All Categories" clearable filterable @change="emitRefresh">
            <el-option label="All Categories" value="" />
            <el-option label="Irrigation" value="irrigation" />
            <el-option label="Fertilizer" value="fertilizer" />
            <el-option label="Tools" value="tools" />
          </el-select>
        </div>
      </el-col>

      <el-col :xs="24" :sm="12" :md="4">
        <div class="control-group">
          <label class="control-label">Show Inactive Items</label>
          <el-switch v-model="showInactive" @change="emitRefresh" />
        </div>
      </el-col>
    </el-row>

    <ReportViewer
      ref="viewerRef"
      :layout="layout"
      report-title="Inventory Valuation Detail"
      :report-period="headerSummary"
      :generated-date="currentDate"
      :generated-time="currentTime"
      :show-print-controls="false"
    >
      <template #report-content>
        <div class="section">
          <div class="table-container">
            <table class="inventory-table">
              <thead>
                <tr>
                  <th class="type-col">Type</th>
                  <th class="date-col">Date</th>
                  <th class="name-col">Name</th>
                  <th class="num-col">Num</th>
                  <th class="qty-col">Qty</th>
                  <th class="cost-col">Cost</th>
                  <th class="onhand-col">On Hand</th>
                  <th class="avgcost-col">Avg Cost</th>
                  <th class="asset-col">Asset Value</th>
                </tr>
              </thead>
              <tbody>
                <tr class="category-header">
                  <td colspan="9" class="category-title">
                    Irrigation Hose (Vinyl Irrigation Line)
                  </td>
                </tr>
                <tr class="transaction-row">
                  <td>Inventory Adjust</td>
                  <td>12/31/2021</td>
                  <td>-</td>
                  <td>-</td>
                  <td class="qty-positive">2,430</td>
                  <td>-</td>
                  <td>2,430</td>
                  <td>$0.12</td>
                  <td class="asset-value">$291.60</td>
                </tr>
                <tr class="subcategory-total">
                  <td colspan="7" class="total-label">Total Irrigation Hose</td>
                  <td class="total-avg-cost">$0.12</td>
                  <td class="total-asset-value">$291.60</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>
    </ReportViewer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import ReportViewer from '../ReportViewer.vue'

const props = defineProps<{ layout: 'portrait' | 'landscape' }>()

const viewerRef = ref<InstanceType<typeof ReportViewer>>()
const dateRange = ref<[string, string] | null>(['2021-01-01', '2024-12-31'])
const warehouse = ref('')
const category = ref('')
const showInactive = ref(false)

const emit = defineEmits<{(e: 'refresh'): void}>()

const currentDate = computed(() => new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }))
const currentTime = computed(() => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }))

const headerSummary = computed(() => {
  const rangeText = !dateRange.value ? 'All Time' : `${dateRange.value[0]} to ${dateRange.value[1]}`
  const parts: string[] = [rangeText]
  if (warehouse.value) parts.push(`Warehouse: ${humanize(warehouse.value)}`)
  if (category.value) parts.push(`Category: ${humanize(category.value)}`)
  if (showInactive.value) parts.push('Including inactive items')
  return parts.join(' • ')
})

const humanize = (s: string) => s.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase())

const emitRefresh = () => emit('refresh')

defineExpose({
  printReport: () => viewerRef.value?.printReport()
})
</script>

<style scoped>
.controls-grid { margin-bottom: 1rem; }
.control-group { display: flex; flex-direction: column; gap: 0.5rem; }
.control-label { font-weight: 500; color: hsl(var(--foreground)); }

/* Table styles for preview */
.section { margin-bottom: 1rem; }
.table-container { overflow-x: auto; }
.inventory-table { width: 100%; border-collapse: collapse; border: 1px solid hsl(var(--border)); border-radius: calc(hsl(var(--radius)) + 0.125rem); overflow: hidden; font-size: 0.875rem; }
.inventory-table th, .inventory-table td { padding: 0.5rem; text-align: left; border-bottom: 1px solid hsl(var(--border)); vertical-align: top; }
.inventory-table th { background: hsl(var(--muted)); font-weight: 600; color: hsl(var(--foreground)); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; }
.type-col { width: 12%; } .date-col { width: 12%; } .name-col { width: 25%; } .num-col { width: 10%; } .qty-col, .cost-col, .onhand-col, .avgcost-col { width: 10%; text-align: right; } .asset-col { width: 13%; text-align: right; }

.category-header { background: hsl(var(--primary) / 0.1); border-top: 2px solid hsl(var(--primary)); }
.category-title { font-weight: 700; color: hsl(var(--primary)); font-size: 1rem; padding: 0.75rem 0.5rem; }
.subcategory-total { background: hsl(var(--muted) / 0.5); border-top: 1px solid hsl(var(--border)); }
.total-label { font-weight: 600; color: hsl(var(--foreground)); text-align: right; padding-right: 1rem; }
.total-avg-cost, .total-asset-value { font-weight: 600; background: hsl(var(--muted) / 0.3); }
.transaction-row { background: white; } .transaction-row.alt { background: hsl(var(--muted) / 0.3); }
.qty-positive { color: hsl(var(--success)); font-weight: 500; } .qty-negative { color: hsl(var(--destructive)); font-weight: 500; }
.asset-value { font-weight: 600; color: hsl(var(--foreground)); }
.category-total { background: hsl(var(--primary) / 0.1); border-top: 2px solid hsl(var(--primary)); }
.category-total .total-label { color: hsl(var(--primary)); font-weight: 700; }
.category-total .total-avg-cost, .category-total .total-asset-value { background: hsl(var(--primary) / 0.2); color: hsl(var(--primary)); font-weight: 700; }
.grand-total { background: hsl(var(--success) / 0.1); border-top: 3px solid hsl(var(--success)); }
.grand-total .total-label { color: hsl(var(--success)); font-weight: 700; } .grand-total .total-asset-value { background: hsl(var(--success) / 0.2); color: hsl(var(--success)); font-weight: 700; }
</style>
