<template>
  <div class="report-viewer" :class="layout">
    <!-- Report Content -->
    <div class="report-content" ref="printArea">
      <!-- Report Header -->
      <div class="report-header">
        <div class="company-info">
          <h1 class="company-name">{{ companyName }}</h1>
          <p class="company-subtitle">{{ companySubtitle }}</p>
          <p class="company-address">{{ companyAddress }}</p>
        </div>
        <div class="report-meta">
          <div class="report-title">{{ reportTitle }}</div>
          <div class="report-period">{{ reportPeriod }}</div>
          <div class="report-generated">Generated: {{ generatedDate }} at {{ generatedTime }}</div>
        </div>
      </div>

      <!-- Report Body -->
      <div class="report-body">
        <slot name="report-content">
          <!-- Default content if no slot provided -->
          <div class="default-content">
            <p>Report content goes here</p>
          </div>
        </slot>
      </div>

      <!-- Report Footer -->
      <div class="report-footer">
        <div class="footer-content">
          <p class="footer-note">{{ footerNote }}</p>
          <div class="footer-meta">
            <span>Page 1 of 1</span>
            <span>{{ confidentiality }}</span>
            <span>Generated at {{ generatedTime }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Print Button (only visible in non-print mode) -->
    <div class="print-controls" v-if="showPrintControls">
      <el-button @click="printReport" type="primary" class="print-btn">
        <el-icon><Printer /></el-icon>
        Print Report
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Printer } from '@element-plus/icons-vue'

// Props
interface Props {
  layout?: 'portrait' | 'landscape'
  companyName?: string
  companySubtitle?: string
  companyAddress?: string
  reportTitle?: string
  reportPeriod?: string
  generatedDate?: string
  generatedTime?: string
  footerNote?: string
  confidentiality?: string
  showPrintControls?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  layout: 'portrait',
  companyName: 'BBWS Micro Report System',
  companySubtitle: 'Business Intelligence & Analytics Platform',
  companyAddress: 'Phnom Penh, Cambodia',
  reportTitle: 'Report',
  reportPeriod: 'All Time',
  generatedDate: '',
  generatedTime: '',
  footerNote: 'This report was generated automatically by the BBWS Micro Report System. For questions or additional analysis, please contact the analytics team.',
  confidentiality: 'Confidential - Internal Use Only',
  showPrintControls: true
})

// Refs
const printArea = ref<HTMLElement>()

// Helper: extract current :root CSS variables to sync colors into print iframe
const getRootCssVariables = (): string => {
  const computed = getComputedStyle(document.documentElement)
  let css = ':root{'
  for (let i = 0; i < computed.length; i++) {
    const name = computed[i]
    if (name.startsWith('--')) {
      css += `${name}:${computed.getPropertyValue(name)};`
    }
  }
  css += '}'
  return css
}

// Expose print method to parent components
const printReport = () => {
  if (!printArea.value) return

  // Create a hidden iframe for printing (avoids popup blockers)
  const iframe = document.createElement('iframe')
  iframe.style.position = 'fixed'
  iframe.style.right = '0'
  iframe.style.bottom = '0'
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.border = '0'
  document.body.appendChild(iframe)

  const doc = iframe.contentWindow?.document
  if (!doc) {
    document.body.removeChild(iframe)
    return
  }

  const reportContent = printArea.value.innerHTML
  const rootVars = getRootCssVariables()

  const printHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${props.reportTitle}</title>
      <meta charset="utf-8">
      <style>
        ${rootVars}
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; line-height: 1.4; color: hsl(var(--foreground)); background: hsl(var(--background)); }
        .report-content { width: 100%; max-width: none; }
        @page { size: A4 ${props.layout}; margin: 15mm; }
        .report-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20pt; padding-bottom: 10pt; border-bottom: 2pt solid hsl(var(--border)); }
        .company-info { flex: 1; }
        .company-name { font-size: 14pt; font-weight: bold; margin-bottom: 3pt; color: hsl(var(--foreground)); }
        .company-subtitle { font-size: 10pt; color: hsl(var(--muted-foreground)); margin-bottom: 3pt; }
        .company-address { font-size: 8pt; color: hsl(var(--muted-foreground)); }
        .report-meta { text-align: right; }
        .report-title { font-size: 12pt; font-weight: bold; margin-bottom: 5pt; color: hsl(var(--foreground)); }
        .report-period, .report-generated { font-size: 8pt; color: hsl(var(--muted-foreground)); margin-bottom: 2pt; }
        .report-body { margin-bottom: 20pt; }
        .report-footer { margin-top: 20pt; padding-top: 10pt; border-top: 1pt solid hsl(var(--border)); }
        .footer-note { color: hsl(var(--muted-foreground)); font-size: 7pt; margin-bottom: 8pt; line-height: 1.3; }
        .footer-meta { font-size: 6pt; color: hsl(var(--muted-foreground)); display: flex; justify-content: space-between; }
        table { width: 100%; border-collapse: collapse; font-size: 8pt; line-height: 1.2; background: hsl(var(--card)); border: 0.75pt solid #555; border-color: hsl(var(--border)); }
        th, td { padding: 2pt 3pt; border: 0.75pt solid #555; border-color: hsl(var(--border)); text-align: left; vertical-align: top; color: hsl(var(--foreground)); }
        th { background: hsl(var(--muted)); font-weight: bold; font-size: 7pt; text-transform: uppercase; letter-spacing: 0.05em; color: hsl(var(--foreground)); }
        .category-header { background: hsl(var(--primary) / 0.1); border-top: 1pt solid hsl(var(--primary)); }
        .category-title { color: hsl(var(--primary)); font-weight: bold; font-size: 10pt; padding: 3pt 2pt; }
        .subcategory-header { background: hsl(var(--secondary) / 0.15); border-top: 1pt solid hsl(var(--secondary)); }
        .subcategory-title { color: hsl(var(--secondary)); font-weight: bold; font-size: 9pt; padding: 2pt 2pt; }
        .transaction-row { background: hsl(var(--card)); border-bottom: 0.5pt solid hsl(var(--border)); }
        .transaction-row.alt { background: hsl(var(--muted) / 0.3); }
        .transaction-row td { font-size: 7pt; }
        .qty-positive { color: hsl(var(--success)); font-weight: bold; }
        .qty-negative { color: hsl(var(--destructive)); font-weight: bold; }
        .asset-value { font-weight: bold; color: hsl(var(--foreground)); }
        .subcategory-total { background: hsl(var(--muted) / 0.5); border-top: 1pt solid hsl(var(--border)); }
        .total-label { font-weight: bold; text-align: right; padding-right: 6pt; color: hsl(var(--foreground)); }
        .total-avg-cost, .total-asset-value { font-weight: bold; background: hsl(var(--muted) / 0.3); }
        .category-total { background: hsl(var(--primary) / 0.1); border-top: 2pt solid hsl(var(--primary)); }
        .category-total .total-label { color: hsl(var(--primary)); font-weight: bold; }
        .category-total .total-avg-cost, .category-total .total-asset-value { background: hsl(var(--primary) / 0.2); color: hsl(var(--primary)); font-weight: bold; }
        .grand-total { background: hsl(var(--success) / 0.1); border-top: 3pt solid hsl(var(--success)); }
        .grand-total .total-label { color: hsl(var(--success)); font-weight: bold; }
        .grand-total .total-asset-value { background: hsl(var(--success) / 0.2); color: hsl(var(--success)); font-weight: bold; }
        .expand-icon { display: none; }
        .section, table, .transaction-row, .subcategory-total, .category-total, .grand-total { page-break-inside: avoid; }
        * { color-adjust: exact; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      </style>
    </head>
    <body>
      ${reportContent}
    </body>
    </html>
  `

  doc.open()
  doc.write(printHTML)
  doc.close()

  iframe.onload = () => {
    iframe.contentWindow?.focus()
    iframe.contentWindow?.print()
    setTimeout(() => document.body.removeChild(iframe), 100)
  }
}

// Expose print method to parent
defineExpose({
  printReport
})

// Initialize
onMounted(() => {
  // Set default date and time if not provided
  if (!props.generatedDate) {
    props.generatedDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
  
  if (!props.generatedTime) {
    props.generatedTime = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
  }
})
</script>

<style scoped>
.report-viewer {
  background: white;
  box-shadow: hsl(var(--shadow-lg));
  border-radius: calc(hsl(var(--radius)) + 0.125rem);
  overflow: hidden;
  position: relative;
}

/* Layout variations */
.report-viewer.portrait {
  width: 210mm;
  min-height: 297mm;
  padding: 20mm;
}

.report-viewer.landscape {
  width: 297mm;
  min-height: 210mm;
  padding: 20mm;
}

.report-content {
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* Report Header */
.report-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid hsl(var(--border));
}

.company-info {
  flex: 1;
}

.company-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: hsl(var(--foreground));
  margin-bottom: 0.25rem;
}

.company-subtitle {
  font-size: 1rem;
  color: hsl(var(--muted-foreground));
  margin-bottom: 0.25rem;
}

.company-address {
  font-size: 0.875rem;
  color: hsl(var(--muted-foreground));
}

.report-meta {
  text-align: right;
}

.report-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 0.5rem;
}

.report-period,
.report-generated {
  font-size: 0.875rem;
  color: hsl(var(--muted-foreground));
  margin-bottom: 0.25rem;
}

/* Report Body */
.report-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.default-content {
  text-align: center;
  padding: 2rem;
  color: hsl(var(--muted-foreground));
}

/* Report Footer */
.report-footer {
  margin-top: auto;
  padding-top: 2rem;
  border-top: 1px solid hsl(var(--border));
}

.footer-content {
  text-align: center;
}

.footer-note {
  color: hsl(var(--muted-foreground));
  font-size: 0.875rem;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.footer-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: hsl(var(--muted-foreground));
}

/* Print Controls */
.print-controls {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  background: white;
  padding: 0.5rem;
  border-radius: calc(hsl(var(--radius)) + 0.125rem);
  box-shadow: hsl(var(--shadow-lg));
  border: 1px solid hsl(var(--border));
}

.print-btn {
  background: hsl(var(--primary));
  border-color: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  box-shadow: hsl(var(--shadow-md));
  font-weight: 600;
}

.print-btn:hover {
  background: hsl(var(--primary) / 0.9);
  border-color: hsl(var(--primary) / 0.9);
  transform: translateY(-1px);
  box-shadow: hsl(var(--shadow-lg));
}

/* Responsive Design */
@media (max-width: 768px) {
  .report-viewer.portrait,
  .report-viewer.landscape {
    width: 100%;
    min-height: auto;
    padding: 1rem;
  }
  
  .report-header {
    flex-direction: column;
    gap: 1rem;
  }
  
  .footer-meta {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .print-controls {
    position: static;
    text-align: center;
    margin-top: 1rem;
  }
}

/* Hide print controls in print mode */
@media print {
  .print-controls {
    display: none !important;
  }
}
</style>
