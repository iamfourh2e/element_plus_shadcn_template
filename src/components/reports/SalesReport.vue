<template>
  <div class="sales-report">
    <!-- Filters specific to Sales report -->
    <el-row class="controls-grid" :gutter="12">
      <el-col :xs="24" :sm="12" :md="8">
        <div class="control-group">
          <label class="control-label">Date Range</label>
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            style="width: 95%;"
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
          <label class="control-label">Customer</label>
          <el-select v-model="customer" placeholder="All Customers" clearable filterable @change="emitRefresh">
            <el-option label="All Customers" value="" />
            <el-option label="Garden Center ABC" value="garden-center-abc" />
            <el-option label="Landscape Pro" value="landscape-pro" />
          </el-select>
        </div>
      </el-col>

      <el-col :xs="24" :sm="12" :md="5">
        <div class="control-group">
          <label class="control-label">Status</label>
          <el-select v-model="status" placeholder="Any Status" clearable @change="emitRefresh">
            <el-option label="Any" value="" />
            <el-option label="Paid" value="paid" />
            <el-option label="Unpaid" value="unpaid" />
            <el-option label="Refunded" value="refunded" />
          </el-select>
        </div>
      </el-col>

      <el-col :xs="24" :sm="12" :md="5">
        <div class="control-group">
          <label class="control-label">Payment Method</label>
          <el-select v-model="paymentMethod" placeholder="Any Method" clearable @change="emitRefresh">
            <el-option label="Any" value="" />
            <el-option label="Cash" value="cash" />
            <el-option label="Card" value="card" />
            <el-option label="ABA Bank" value="aba" />
            <el-option label="KHQR" value="khqr" />
          </el-select>
        </div>
      </el-col>
    </el-row>

    <ReportViewer
      ref="viewerRef"
      :layout="layout"
      report-title="Sales Transaction Detail"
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
                  <th class="date-col">Date</th>
                  <th class="name-col">Customer</th>
                  <th class="num-col">Invoice #</th>
                  <th class="qty-col">Items</th>
                  <th class="cost-col">Subtotal</th>
                  <th class="cost-col">Tax</th>
                  <th class="asset-col">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr class="transaction-row">
                  <td>01/05/2024</td>
                  <td>Garden Center ABC</td>
                  <td>INV-1001</td>
                  <td>12</td>
                  <td>$450.00</td>
                  <td>$31.50</td>
                  <td class="asset-value">$481.50</td>
                </tr>
                <tr class="transaction-row alt">
                  <td>01/07/2024</td>
                  <td>Landscape Pro</td>
                  <td>INV-1002</td>
                  <td>8</td>
                  <td>$320.00</td>
                  <td>$22.40</td>
                  <td class="asset-value">$342.40</td>
                </tr>
                <tr class="category-total">
                  <td colspan="5" class="total-label">Total Sales</td>
                  <td class="total-avg-cost">$53.90</td>
                  <td class="total-asset-value">$823.90</td>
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
const dateRange = ref<[string, string] | null>(['2024-01-01', '2024-12-31'])
const customer = ref('')
const status = ref('')
const paymentMethod = ref('')

const emit = defineEmits<{(e: 'refresh'): void}>()

const currentDate = computed(() => new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }))
const currentTime = computed(() => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }))

const headerSummary = computed(() => {
  const rangeText = !dateRange.value ? 'All Time' : `${dateRange.value[0]} to ${dateRange.value[1]}`
  const parts: string[] = [rangeText]
  if (customer.value) parts.push(`Customer: ${humanize(customer.value)}`)
  if (status.value) parts.push(`Status: ${humanize(status.value)}`)
  if (paymentMethod.value) parts.push(`Payment: ${humanize(paymentMethod.value)}`)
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
.date-col { width: 14%; } .name-col { width: 30%; } .num-col { width: 12%; } .qty-col { width: 10%; text-align: right; } .cost-col { width: 12%; text-align: right; } .asset-col { width: 12%; text-align: right; }

.category-total { background: hsl(var(--primary) / 0.1); border-top: 2px solid hsl(var(--primary)); }
.total-label { font-weight: 600; color: hsl(var(--foreground)); text-align: right; padding-right: 1rem; }
.total-avg-cost, .total-asset-value { font-weight: 600; background: hsl(var(--muted) / 0.3); }
.transaction-row { background: white; } .transaction-row.alt { background: hsl(var(--muted) / 0.3); }
.asset-value { font-weight: 600; color: hsl(var(--foreground)); }
</style>
