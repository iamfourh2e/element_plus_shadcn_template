# BBWS Micro Report System

A comprehensive report generation and printing system with A4 layout support for both portrait and landscape orientations.

## Features

### 🎯 Report Types
- **Sales Performance Report** - Revenue analysis and growth metrics
- **Inventory Management Report** - Stock levels and turnover analysis
- **Financial Performance Report** - Revenue, expenses, and profit analysis
- **Customer Analysis Report** - Customer acquisition and retention metrics
- **Employee Performance Report** - Team productivity and performance metrics

### 📐 Layout Support
- **A4 Portrait** (210mm × 297mm) - Standard vertical layout
- **A4 Landscape** (297mm × 210mm) - Wide horizontal layout
- Responsive design that adapts to different screen sizes
- Print-optimized layouts with proper page breaks

### 🖨️ Print Features
- **Direct Printing** - Print reports directly from the browser
- **PDF Export** - Download reports as PDF files
- **Print Preview** - See exactly how the report will look when printed
- **Print CSS** - Optimized styles for professional printing

### 🎨 Design Features
- **shadcn-style Theme** - Modern, clean design aesthetic
- **Professional Layout** - Business-ready report formatting
- **Responsive Grids** - Adaptive layouts for different content types
- **Interactive Elements** - Charts, tables, and dynamic content

## Usage

### 1. Report Controls

#### Layout Orientation
```vue
<el-radio-group v-model="reportLayout" @change="updateLayout">
  <el-radio label="portrait">Portrait</el-radio>
  <el-radio label="landscape">Landscape</el-radio>
</el-radio-group>
```

#### Report Type Selection
```vue
<el-select v-model="reportType" placeholder="Select report type">
  <el-option label="Sales Summary" value="sales" />
  <el-option label="Inventory Report" value="inventory" />
  <el-option label="Financial Statement" value="financial" />
  <el-option label="Customer Analysis" value="customers" />
  <el-option label="Employee Performance" value="employees" />
</el-select>
```

#### Date Range Picker
```vue
<el-date-picker
  v-model="dateRange"
  type="daterange"
  range-separator="to"
  start-placeholder="Start date"
  end-placeholder="End date"
  format="YYYY-MM-DD"
  value-format="YYYY-MM-DD"
/>
```

### 2. Report Actions

#### Generate Report
```vue
<el-button @click="generateReport" type="primary" :loading="isGenerating">
  <el-icon><Refresh /></el-icon>
  Generate Report
</el-button>
```

#### Print Report
```vue
<el-button @click="printReport" type="success">
  <el-icon><Printer /></el-icon>
  Print Report
</el-button>
```

#### Export PDF
```vue
<el-button @click="exportPDF" type="warning">
  <el-icon><Download /></el-icon>
  Export PDF
</el-button>
```

#### Preview Report
```vue
<el-button @click="previewReport" type="info">
  <el-icon><View /></el-icon>
  Preview
</el-button>
```

## Report Structure

### 1. Report Header
- Company branding and information
- Report title and type
- Date range and generation timestamp
- Professional layout with proper spacing

### 2. Executive Summary
- Overview of report purpose and scope
- Key insights and highlights
- Strategic context and objectives

### 3. Key Performance Indicators
- **Total Metrics** - Overall performance numbers
- **Growth Rate** - Period-over-period changes
- **Target Achievement** - Goal completion percentages
- **Efficiency Score** - Performance optimization metrics

### 4. Detailed Data Analysis
- Comprehensive data tables
- Category breakdowns
- Period comparisons
- Trend indicators with visual icons

### 5. Visual Analytics (Optional)
- Chart placeholders for data visualization
- Interactive elements in web view
- Print-optimized chart representations

### 6. Recommendations
- Actionable insights and suggestions
- Strategic recommendations
- Implementation guidance
- Performance improvement tips

### 7. Report Footer
- System information and disclaimers
- Page numbering
- Confidentiality notices
- Contact information

## Print Optimization

### CSS Print Media Queries
```css
@media print {
  .reports-container {
    padding: 0;
    background: white;
  }
  
  .report-controls,
  .preview-header {
    display: none !important;
  }
  
  .report-page {
    box-shadow: none;
    border: none;
    border-radius: 0;
  }
}
```

### A4 Layout Specifications
```css
.report-page.portrait {
  width: 210mm;
  height: 297mm;
  padding: 20mm;
  margin: 0;
}

.report-page.landscape {
  width: 297mm;
  height: 210mm;
  padding: 20mm;
  margin: 0;
}
```

### Page Break Control
```css
.section {
  page-break-inside: avoid;
}

.metrics-grid {
  page-break-inside: avoid;
}

.data-table {
  page-break-inside: avoid;
}
```

## Data Structure

### Report Data Object
```typescript
interface ReportData {
  title: string
  metrics: {
    total: string
    growth: string
    target: string
    efficiency: string
  }
  tableData: Array<{
    category: string
    current: string
    previous: string
    change: string
    trend: 'up' | 'down' | 'neutral'
  }>
}
```

### Sample Data Structure
```typescript
const reportData = {
  sales: {
    title: 'Sales Performance Report',
    metrics: { 
      total: '$2,450,000', 
      growth: '8.3%', 
      target: '95.2%', 
      efficiency: '87.4%' 
    },
    tableData: [
      { 
        category: 'Electronics', 
        current: '$850,000', 
        previous: '$780,000', 
        change: '+9.0%', 
        trend: 'up' 
      }
      // ... more data
    ]
  }
  // ... more report types
}
```

## Responsive Design

### Mobile-First Approach
```css
@media (max-width: 768px) {
  .reports-container {
    padding: 1rem;
  }
  
  .controls-grid {
    grid-template-columns: 1fr;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

### Grid System
```css
.controls-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
```

## Customization

### Theme Variables
```css
:root {
  --radius: 0.75rem;
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --border: 214.3 31.8% 91.4%;
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96%;
  --secondary-foreground: 222.2 84% 4.9%;
  --muted: 210 40% 96%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 210 40% 96%;
  --accent-foreground: 222.2 84% 4.9%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  --success: 142.1 76.2% 36.3%;
  --success-foreground: 355.7 100% 97.3%;
  --warning: 38 92% 50%;
  --warning-foreground: 48 96% 89%;
  --info: 199 89% 48%;
  --info-foreground: 210 40% 98%;
}
```

### Component Styling
```css
.metric-card {
  background: hsl(var(--muted));
  border: 1px solid hsl(var(--border));
  border-radius: calc(hsl(var(--radius)) + 0.125rem);
  padding: 1rem;
  text-align: center;
}

.section-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: hsl(var(--foreground));
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid hsl(var(--border));
}
```

## Browser Support

### Print Support
- **Chrome/Edge** - Full support for print CSS and A4 layouts
- **Firefox** - Good support with minor layout differences
- **Safari** - Good support for print functionality
- **Mobile Browsers** - Limited print support, recommend desktop for printing

### CSS Features
- **CSS Grid** - Modern layout system
- **CSS Custom Properties** - Theme variables
- **CSS Calc()** - Dynamic calculations
- **CSS Media Queries** - Print and responsive design
- **CSS Flexbox** - Flexible layouts

## Best Practices

### 1. Print Optimization
- Use appropriate page sizes (A4 portrait/landscape)
- Ensure proper page breaks
- Hide unnecessary elements in print
- Use high contrast colors
- Test print layouts thoroughly

### 2. Responsive Design
- Mobile-first approach
- Flexible grid systems
- Adaptive typography
- Touch-friendly controls
- Optimized for different screen sizes

### 3. Performance
- Lazy loading for large reports
- Efficient data structures
- Optimized CSS selectors
- Minimal JavaScript execution
- Proper error handling

### 4. Accessibility
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Keyboard navigation support
- Screen reader compatibility

## Troubleshooting

### Common Issues

#### Print Layout Problems
- Ensure proper CSS print media queries
- Check page size specifications
- Verify page break controls
- Test with different browsers

#### Responsive Issues
- Check grid breakpoints
- Verify CSS custom properties
- Test on different devices
- Validate CSS syntax

#### Data Display Issues
- Verify data structure
- Check computed properties
- Validate template syntax
- Test with sample data

### Debug Tips
- Use browser developer tools
- Check console for errors
- Validate CSS and HTML
- Test print preview
- Verify responsive breakpoints

## Future Enhancements

### Planned Features
- **Chart Integration** - Real chart libraries (Chart.js, D3.js)
- **Data Export** - Excel, CSV, JSON formats
- **Template System** - Customizable report templates
- **Scheduling** - Automated report generation
- **Collaboration** - Shared reports and comments
- **Advanced Analytics** - Statistical analysis tools

### Technical Improvements
- **TypeScript** - Enhanced type safety
- **State Management** - Pinia store integration
- **API Integration** - Real data sources
- **Caching** - Performance optimization
- **Testing** - Comprehensive test coverage

## Support

For technical support or feature requests, please contact the development team or refer to the project documentation.

---

**BBWS Micro Report System** - Professional reporting solution for modern businesses.
