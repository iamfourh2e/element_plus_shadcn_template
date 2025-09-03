# Element Plus Icons Reference

This file lists commonly used and available icons in Element Plus to prevent import errors.

## 🏠 Navigation Icons
- `House` - Home icon
- `Document` - Document/file icon
- `InfoFilled` - Information icon
- `Menu` - Hamburger menu icon
- `Close` - Close/X icon
- `Back` - Back arrow icon
- `HomeFilled` - Filled home icon

## 👤 User & Profile Icons
- `User` - User/person icon
- `Avatar` - User avatar icon
- `Setting` - Settings/gear icon
- `UserFilled` - Filled user icon

## 📊 Data & Analytics Icons
- `TrendCharts` - Trending charts icon
- `DataAnalysis` - Data analysis icon
- `PieChart` - Pie chart icon
- `Histogram` - Histogram icon
- `BarChart` - Bar chart icon

## 📝 Form & Input Icons
- `Edit` - Edit/pencil icon
- `Plus` - Plus/add icon
- `Minus` - Minus/remove icon
- `Search` - Search/magnifying glass icon
- `Filter` - Filter icon
- `Sort` - Sort icon

## 📅 Date & Time Icons
- `Calendar` - Calendar icon
- `Clock` - Clock icon
- `Timer` - Timer icon
- `Date` - Date icon

## 📁 File & Document Icons
- `Download` - Download icon
- `Upload` - Upload icon
- `Folder` - Folder icon
- `File` - File icon
- `Picture` - Picture/image icon
- `VideoPlay` - Video play icon

## 🔔 Notification Icons
- `Bell` - Bell/notification icon
- `Message` - Message icon
- `ChatDotRound` - Chat icon
- `Warning` - Warning icon
- `InfoFilled` - Information icon

## ✅ Status Icons
- `Check` - Check/success icon
- `CircleCheck` - Circle check icon
- `CircleClose` - Circle close icon
- `Warning` - Warning icon
- `Error` - Error icon
- `Success` - Success icon

## 🔧 Action Icons
- `Refresh` - Refresh/reload icon
- `Delete` - Delete/trash icon
- `Copy` - Copy icon
- `Link` - Link icon
- `Share` - Share icon
- `Star` - Star/favorite icon

## 📱 UI Element Icons
- `ArrowUp` - Up arrow
- `ArrowDown` - Down arrow
- `ArrowLeft` - Left arrow
- `ArrowRight` - Right arrow
- `CaretTop` - Caret up
- `CaretBottom` - Caret down
- `CaretLeft` - Caret left
- `CaretRight` - Caret right

## 🎨 How to Use

### Import Icons
```vue
<script setup>
import { 
  House, 
  User, 
  Setting, 
  Bell 
} from '@element-plus/icons-vue'
</script>
```

### Use in Template
```vue
<template>
  <el-icon><House /></el-icon>
  <el-button>
    <el-icon><User /></el-icon>
    Profile
  </el-button>
</template>
```

### Global Registration (Already Done)
All icons are automatically registered globally in `main.ts`, so you can use them directly without importing in individual components.

## ⚠️ Common Issues

1. **Icon Not Found**: If you get an import error, check this list for the correct icon name
2. **Case Sensitivity**: Icon names are case-sensitive
3. **Version Differences**: Some icons might not be available in older versions

## 🔍 Finding More Icons

To see all available icons:
1. Visit [Element Plus Icons](https://element-plus.org/en-US/component/icon.html)
2. Check the icon gallery for the complete list
3. Use the search functionality to find specific icons

## 💡 Tips

- Use descriptive icon names that match their purpose
- Keep icon imports minimal - only import what you need
- Consider using the global registration for commonly used icons
- Test icon imports before building to catch errors early

---

**Note**: This list covers the most commonly used icons. For the complete list, refer to the official Element Plus documentation.
