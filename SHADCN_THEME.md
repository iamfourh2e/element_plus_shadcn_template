# shadcn-style Element Plus Theme

This project now features a comprehensive shadcn/ui-inspired theme for Element Plus components, providing a modern, clean design aesthetic with **beautiful curved edges and rounded corners** that matches the popular shadcn/ui design system.

## 🎨 Features

### **Curved Design System** ✨
- **Enhanced Border Radius**: Increased from 0.5rem to 0.75rem base radius for more curves
- **Progressive Curves**: Multiple radius levels (sm, md, lg, xl, 2xl) for design hierarchy
- **Rounded Components**: All UI elements feature smooth, curved edges
- **Soft Aesthetics**: Gentle curves that create a modern, friendly appearance

### Color System
- **Modern HSL Color Palette**: Uses CSS custom properties with HSL values for consistent theming
- **Dark Mode Support**: Automatic dark mode detection with `prefers-color-scheme`
- **Semantic Colors**: Primary, secondary, muted, accent, destructive, success, warning, and info colors
- **Accessibility**: High contrast ratios and proper color combinations

### Component Styling
- **Enhanced Buttons**: Hover effects, smooth transitions, modern shadows, and curved edges
- **Improved Inputs**: Better focus states, curved borders, and shadow effects
- **Modern Cards**: Subtle shadows, hover effects, clean borders, and rounded corners
- **Enhanced Tables**: Better spacing, hover states, modern styling, and curved borders
- **Improved Navigation**: Clean tabs, menus, and breadcrumbs with rounded edges

### Utility Classes
- **Spacing**: Consistent margin and padding utilities
- **Typography**: Font weights, sizes, and color utilities
- **Layout**: Grid, flexbox, and positioning utilities
- **Shadows**: Multiple shadow levels for depth
- **Border Radius**: **Enhanced curved corners** with multiple levels:
  - `.rounded-sm` - Subtle curves
  - `.rounded-md` - Medium curves
  - `.rounded-lg` - Large curves
  - `.rounded-xl` - Extra large curves
  - `.rounded-2xl` - Maximum curves
  - `.rounded-full` - Fully rounded (pills/circles)

## 🚀 Getting Started

### 1. Navigation
The theme includes a new "Demo" route at `/demo` that showcases all styled components with **beautiful curved edges**:

```bash
# Navigate to the demo page
http://localhost:5173/demo
```

### 2. Using the Theme
The theme automatically applies to all Element Plus components with **enhanced curves**. No additional configuration needed:

```vue
<template>
  <!-- These automatically use shadcn curved styling -->
  <el-button type="primary" class="rounded-xl">Primary Button</el-button>
  <el-input placeholder="Enter text..." class="rounded-lg" />
  <el-card class="rounded-xl">
    <template #header>Card Header</template>
    <p>Card content with shadcn curved styling</p>
  </el-card>
</template>
```

### 3. Custom Colors
Use the CSS custom properties for consistent theming:

```css
.my-component {
  background-color: hsl(var(--card));
  color: hsl(var(--card-foreground));
  border: 1px solid hsl(var(--border));
  border-radius: hsl(var(--radius));  /* Base curved radius */
  box-shadow: hsl(var(--shadow-sm));
}
```

## 🎯 Available Components

### Form Elements
- **Buttons**: All variants with hover effects, shadows, and **enhanced curves**
- **Inputs**: Enhanced focus states, **curved borders**, and modern styling
- **Selects**: Improved dropdown styling with **rounded corners**
- **Checkboxes**: Modern radio and checkbox designs with **soft edges**
- **Switches**: Enhanced toggle switches with **curved styling**
- **Sliders**: Better visual feedback with **rounded handles**
- **Date Pickers**: Modern calendar styling with **curved borders**

### Data Display
- **Tables**: Clean borders, hover effects, and **rounded corners**
- **Cards**: Subtle shadows, hover animations, **curved edges**, and rounded headers
- **Tags**: **Fully rounded** design with consistent border radius
- **Progress Bars**: Modern progress indicators with **curved edges**
- **Timelines**: Enhanced timeline styling with **rounded content boxes**
- **Steps**: Improved step indicators with **curved styling**

### Feedback
- **Alerts**: Better border radius, shadows, and **enhanced curves**
- **Messages**: Enhanced notification styling with **rounded corners**
- **Loading**: Improved skeleton and loading states with **curved masks**
- **Tooltips**: Modern popover styling with **soft edges**

### Navigation
- **Menus**: Clean navigation styling with **curved borders**
- **Tabs**: Enhanced tab indicators with **rounded top corners**
- **Breadcrumbs**: Modern breadcrumb styling with **soft edges**
- **Pagination**: Improved page navigation with **curved buttons**

## 🎨 Color Palette

### Light Mode
```css
--background: 0 0% 100%          /* White */
--foreground: 224 71.4% 4.1%     /* Dark gray */
--primary: 220.9 39.3% 11%       /* Dark blue */
--secondary: 220 14.3% 95.9%     /* Light gray */
--muted: 220 14.3% 95.9%         /* Very light gray */
--accent: 220 14.3% 95.9%        /* Light accent */
--destructive: 0 84.2% 60.2%     /* Red */
--success: 142.1 76.2% 36.3%     /* Green */
--warning: 47.9 95.8% 53.1%      /* Yellow */
--info: 199.89 89.09% 52.35%     /* Blue */
--radius: 0.75rem                 /* Enhanced curved radius */
```

### Dark Mode
```css
--background: 224 71.4% 4.1%     /* Dark */
--foreground: 210 20% 98%         /* Light */
--primary: 210 20% 98%            /* Light */
--secondary: 215 27.9% 16.9%     /* Dark gray */
--muted: 215 27.9% 16.9%         /* Dark muted */
--accent: 215 27.9% 16.9%        /* Dark accent */
--destructive: 0 62.8% 30.6%     /* Dark red */
--success: 142.1 76.2% 36.3%     /* Green */
--warning: 47.9 95.8% 53.1%      /* Yellow */
--info: 199.89 89.09% 52.35%     /* Blue */
--radius: 0.75rem                 /* Enhanced curved radius */
```

## 🛠️ Customization

### Adding New Components
To style a new Element Plus component with **curved edges**, add CSS rules to `src/style.scss`:

```scss
// Example: Styling a new component with curves
.el-my-component {
  border-radius: calc(hsl(var(--radius)) + 0.125rem);  /* Enhanced curves */
  border: 1px solid hsl(var(--border));
  background-color: hsl(var(--background));
  color: hsl(var(--foreground));
  
  &:hover {
    background-color: hsl(var(--accent));
    transform: translateY(-1px);  /* Subtle lift effect */
  }
}
```

### Modifying Curves
Update the CSS custom properties in `src/style.scss`:

```scss
:root {
  --radius: 1rem;                 /* Increase for more curves */
  --primary: 220.9 39.3% 11%;    /* Change primary color */
  --accent: 220 14.3% 95.9%;     /* Change accent color */
}
```

### Adding New Utility Classes
Extend the curved utility classes in `src/style.scss`:

```scss
// Example: Adding new curved utilities
.rounded-3xl {
  border-radius: calc(hsl(var(--radius)) + 0.75rem);
}

.rounded-4xl {
  border-radius: calc(hsl(var(--radius)) + 1rem);
}
```

## 📱 Responsive Design

The theme includes responsive utilities and mobile-first design with **consistent curves**:

```scss
// Grid utilities
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
@media (min-width: 768px) {
  .md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .md\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

// Curved spacing utilities
.space-y-4 > * + * { margin-top: 1rem; }
.space-y-6 > * + * { margin-top: 1.5rem; }
.space-y-8 > * + * { margin-top: 2rem; }
```

## 🎭 Animations & Transitions

### Smooth Transitions
All components include smooth transitions with **curved easing**:

```scss
transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
```

### Hover Effects
Enhanced hover states with shadows, transforms, and **curved animations**:

```scss
&:hover {
  transform: translateY(-1px);
  box-shadow: hsl(var(--shadow-md));
  border-radius: calc(hsl(var(--radius)) + 0.25rem);  /* Dynamic curves */
}
```

### Keyframe Animations
Custom animations for loading and transitions:

```scss
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

## ♿ Accessibility

### Focus States
Clear focus indicators for keyboard navigation with **curved outlines**:

```scss
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
  border-radius: hsl(var(--radius));  /* Curved focus rings */
}
```

### Color Contrast
High contrast ratios for better readability
Semantic color usage for status indicators
Proper text color combinations

### Screen Reader Support
Semantic HTML structure
Proper ARIA labels
Logical tab order

## 🔧 Development

### File Structure
```
src/
├── style.scss              # Main theme file with enhanced curves
├── components/
│   └── ShadcnDemo.vue     # Component showcase with curved styling
├── views/
│   └── Home.vue           # Updated home page with rounded elements
└── App.vue                # Enhanced navigation with curved design
```

### Building
The theme is automatically included when building the project:

```bash
npm run build
```

### Hot Reload
Changes to the theme are automatically reflected during development:

```bash
npm run dev
```

## 🌟 Best Practices

### 1. Use Semantic Colors
```vue
<!-- Good -->
<el-button type="success" class="rounded-xl">Save</el-button>
<el-tag type="warning" class="rounded-full">Pending</el-tag>

<!-- Avoid custom colors unless necessary -->
<el-button style="background-color: #ff0000;">Custom</el-button>
```

### 2. Leverage Curved Utilities
```vue
<!-- Good - Use curved utility classes -->
<div class="space-y-4 p-6 bg-card rounded-xl shadow-sm">
  <h2 class="text-xl font-semibold text-foreground">Title</h2>
  <p class="text-muted-foreground">Content</p>
</div>

<!-- Enhanced curves for different elements -->
<el-card class="rounded-2xl">Extra curved card</el-card>
<el-button class="rounded-full">Pill button</el-button>
```

### 3. Maintain Curve Consistency
- Use the provided radius scale (sm, md, lg, xl, 2xl)
- Follow the established curved hierarchy
- Maintain consistent border radius across similar components
- Use appropriate curve levels for different UI elements

### 4. Test Responsiveness
- Test on mobile devices
- Verify dark mode appearance
- Check accessibility features
- Validate color contrast
- Ensure curves look good at all screen sizes

## 🎉 Examples

### Modern Curved Card Layout
```vue
<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <el-card class="hover:shadow-lg transition-all duration-200 rounded-xl">
      <template #header>
        <div class="flex items-center">
          <el-icon class="mr-2"><User /></el-icon>
          <span>User Profile</span>
        </div>
      </template>
      <div class="text-center">
        <el-avatar :size="64" src="avatar.jpg" class="rounded-full" />
        <h3 class="text-lg font-medium text-foreground mt-4">John Doe</h3>
        <p class="text-muted-foreground">Software Developer</p>
      </div>
    </el-card>
  </div>
</template>
```

### Enhanced Curved Form
```vue
<template>
  <div class="space-y-6">
    <div>
      <label class="text-sm font-medium text-foreground">Email</label>
      <el-input 
        v-model="email" 
        placeholder="Enter your email"
        class="mt-2 rounded-lg"
      />
    </div>
    <div class="flex space-x-4">
      <el-button type="primary" class="rounded-xl">Submit</el-button>
      <el-button type="default" class="rounded-xl">Cancel</el-button>
    </div>
  </div>
</template>
```

### Curved Data Display
```vue
<template>
  <div class="space-y-6">
    <!-- Curved table -->
    <el-table :data="tableData" class="rounded-xl overflow-hidden shadow-md">
      <!-- Table content -->
    </el-table>
    
    <!-- Curved tags -->
    <div class="flex gap-2">
      <el-tag type="success" class="rounded-full">Active</el-tag>
      <el-tag type="warning" class="rounded-full">Pending</el-tag>
    </div>
    
    <!-- Curved progress -->
    <el-progress :percentage="75" class="rounded-full" />
  </div>
</template>
```

## 🚀 Next Steps

1. **Explore the Demo**: Visit `/demo` to see all curved components
2. **Customize Curves**: Modify the radius values to match your design preferences
3. **Add Components**: Style additional Element Plus components with curved edges
4. **Create Patterns**: Build reusable curved component patterns
5. **Document**: Add component-specific documentation for your team

## 📚 Resources

- [Element Plus Documentation](https://element-plus.org/)
- [shadcn/ui Design System](https://ui.shadcn.com/)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [HSL Color Space](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/hsl)
- [Border Radius Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius)

---

**Enjoy your new curved shadcn-style Element Plus theme! 🎨✨**

The enhanced curves create a modern, friendly, and professional appearance that's characteristic of the shadcn/ui design system.
