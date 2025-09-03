<template>
  <div class="shadcn-demo">
    <div class="container mx-auto px-4 py-8">
      <!-- Component Showcase -->
      <div class="mb-12">
        <h2 class="text-3xl font-bold text-foreground mb-8 text-center">
          shadcn-style Component Library
        </h2>
        
        <!-- Alert Section -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-foreground mb-6">Alerts & Messages</h3>
          <div class="space-y-4">
            <el-alert
              title="Success Alert"
              type="success"
              description="This is a success alert with shadcn-style curved styling."
              show-icon
              :closable="false"
              class="shadcn-alert rounded-xl"
            />
            <el-alert
              title="Warning Alert"
              type="warning"
              description="This is a warning alert with shadcn-style curved styling."
              show-icon
              :closable="false"
              class="shadcn-alert rounded-xl"
            />
            <el-alert
              title="Error Alert"
              type="error"
              description="This is an error alert with shadcn-style curved styling."
              show-icon
              :closable="false"
              class="shadcn-alert rounded-xl"
            />
            <el-alert
              title="Info Alert"
              type="info"
              description="This is an info alert with shadcn-style curved styling."
              show-icon
              :closable="false"
              class="shadcn-alert rounded-xl"
            />
          </div>
        </div>

        <!-- Progress & Loading Section -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-foreground mb-6">Progress & Loading</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 class="text-lg font-medium text-foreground mb-4">Progress Bars</h4>
              <div class="space-y-4">
                <div>
                  <div class="flex justify-between mb-2">
                    <span class="text-sm text-muted-foreground">Basic Progress</span>
                    <span class="text-sm font-medium text-foreground">75%</span>
                  </div>
                  <el-progress :percentage="75" class="shadcn-progress rounded-full" />
                </div>
                <div>
                  <div class="flex justify-between mb-2">
                    <span class="text-sm text-muted-foreground">Success Progress</span>
                    <span class="text-sm font-medium text-foreground">90%</span>
                  </div>
                  <el-progress :percentage="90" status="success" class="shadcn-progress rounded-full" />
                </div>
                <div>
                  <div class="flex justify-between mb-2">
                    <span class="text-sm text-muted-foreground">Warning Progress</span>
                    <span class="text-sm font-medium text-foreground">45%</span>
                  </div>
                  <el-progress :percentage="45" status="warning" class="shadcn-progress rounded-full" />
                </div>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-medium text-foreground mb-4">Loading States</h4>
              <div class="space-y-4">
                <div class="flex items-center space-x-4">
                  <el-button :loading="true" type="primary" class="rounded-xl">Loading Button</el-button>
                  <el-button :loading="true" type="default" class="rounded-xl">Loading Button</el-button>
                </div>
                <div class="flex items-center space-x-4">
                  <el-skeleton :rows="3" animated class="shadcn-skeleton rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tag & Badge Section -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-foreground mb-6">Tags & Badges</h3>
          <div class="flex flex-wrap gap-3">
            <el-tag type="success" size="large" class="shadcn-tag rounded-full">Success</el-tag>
            <el-tag type="warning" size="large" class="shadcn-tag rounded-full">Warning</el-tag>
            <el-tag type="danger" size="large" class="shadcn-tag rounded-full">Danger</el-tag>
            <el-tag type="info" size="large" class="shadcn-tag rounded-full">Info</el-tag>
            <el-tag type="default" size="large" class="shadcn-tag rounded-full">Default</el-tag>
            <el-tag type="success" size="large" effect="dark" class="shadcn-tag rounded-full">Dark Success</el-tag>
            <el-tag type="warning" size="large" effect="dark" class="shadcn-tag rounded-full">Dark Warning</el-tag>
          </div>
        </div>

        <!-- Switch & Checkbox Section -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-foreground mb-6">Switches & Checkboxes</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 class="text-lg font-medium text-foreground mb-4">Switches</h4>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Enable Notifications</span>
                  <el-switch v-model="switchStates.notifications" class="shadcn-switch" />
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Dark Mode</span>
                  <el-switch v-model="switchStates.darkMode" class="shadcn-switch" />
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-foreground">Auto Save</span>
                  <el-switch v-model="switchStates.autoSave" class="shadcn-switch" />
                </div>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-medium text-foreground mb-4">Checkboxes</h4>
              <div class="space-y-4">
                <el-checkbox v-model="checkboxStates.terms" class="shadcn-checkbox">
                  I agree to the terms and conditions
                </el-checkbox>
                <el-checkbox v-model="checkboxStates.newsletter" class="shadcn-checkbox">
                  Subscribe to newsletter
                </el-checkbox>
                <el-checkbox v-model="checkboxStates.marketing" class="shadcn-checkbox">
                  Allow marketing communications
                </el-checkbox>
              </div>
            </div>
          </div>
        </div>

        <!-- Radio & Slider Section -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-foreground mb-6">Radio Buttons & Sliders</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 class="text-lg font-medium text-foreground mb-4">Radio Buttons</h4>
              <div class="space-y-3">
                <el-radio v-model="radioValue" label="option1" class="shadcn-radio">
                  Option 1
                </el-radio>
                <el-radio v-model="radioValue" label="option2" class="shadcn-radio">
                  Option 2
                </el-radio>
                <el-radio v-model="radioValue" label="option3" class="shadcn-radio">
                  Option 3
                </el-radio>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-medium text-foreground mb-4">Sliders</h4>
              <div class="space-y-6">
                <div>
                  <div class="flex justify-between mb-2">
                    <span class="text-sm text-muted-foreground">Volume</span>
                    <span class="text-sm font-medium text-foreground">{{ sliderValues.volume }}%</span>
                  </div>
                  <el-slider v-model="sliderValues.volume" class="shadcn-slider" />
                </div>
                <div>
                  <div class="flex justify-between mb-2">
                    <span class="text-sm text-muted-foreground">Brightness</span>
                    <span class="text-sm font-medium text-foreground">{{ sliderValues.brightness }}%</span>
                  </div>
                  <el-slider v-model="sliderValues.brightness" class="shadcn-slider" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Rate & Color Section -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-foreground mb-6">Rating & Color Picker</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 class="text-lg font-medium text-foreground mb-4">Rating</h4>
              <div class="space-y-4">
                <div>
                  <span class="text-sm text-muted-foreground mr-3">Product Rating:</span>
                  <el-rate v-model="ratingValue" class="shadcn-rate" />
                </div>
                <div>
                  <span class="text-sm text-muted-foreground mr-3">Service Rating:</span>
                  <el-rate v-model="ratingValue2" class="shadcn-rate" />
                </div>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-medium text-foreground mb-4">Color Picker</h4>
              <div class="space-y-4">
                <div>
                  <span class="text-sm text-muted-foreground mr-3">Primary Color:</span>
                  <el-color-picker v-model="colorValue" class="shadcn-color-picker rounded-xl" />
                </div>
                <div>
                  <span class="text-sm text-muted-foreground mr-3">Accent Color:</span>
                  <el-color-picker v-model="colorValue2" class="shadcn-color-picker rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Timeline Section -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-foreground mb-6">Timeline</h3>
          <el-timeline class="shadcn-timeline">
            <el-timeline-item
              v-for="(activity, index) in timelineData"
              :key="index"
              :timestamp="activity.timestamp"
              :type="activity.type"
              :color="activity.color"
              class="shadcn-timeline-item"
            >
              <div class="p-4 bg-muted rounded-xl">
                <h4 class="text-lg font-medium text-foreground mb-2">{{ activity.title }}</h4>
                <p class="text-muted-foreground">{{ activity.description }}</p>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>

        <!-- Steps Section -->
        <div class="mb-12">
          <h3 class="text-xl font-semibold text-foreground mb-6">Steps</h3>
          <el-steps :active="currentStep" finish-status="success" class="shadcn-steps">
            <el-step title="Step 1" description="This is step 1" />
            <el-step title="Step 2" description="This is step 2" />
            <el-step title="Step 3" description="This is step 3" />
            <el-step title="Step 4" description="This is step 4" />
          </el-steps>
          <div class="flex justify-center mt-6 space-x-4">
            <el-button @click="prevStep" :disabled="currentStep === 1" class="rounded-xl">Previous</el-button>
            <el-button @click="nextStep" :disabled="currentStep === 4" type="primary" class="rounded-xl">Next</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Switch states
const switchStates = ref({
  notifications: true,
  darkMode: false,
  autoSave: true
})

// Checkbox states
const checkboxStates = ref({
  terms: false,
  newsletter: true,
  marketing: false
})

// Radio value
const radioValue = ref('option1')

// Slider values
const sliderValues = ref({
  volume: 75,
  brightness: 60
})

// Rating values
const ratingValue = ref(4)
const ratingValue2 = ref(5)

// Color values
const colorValue = ref('#409EFF')
const colorValue2 = ref('#67C23A')

// Timeline data
const timelineData = ref([
  {
    timestamp: '2024-01-15',
    title: 'Project Started',
    description: 'Initial project setup and configuration completed.',
    type: 'primary',
    color: 'blue'
  },
  {
    timestamp: '2024-01-20',
    title: 'Design Phase',
    description: 'UI/UX design and wireframes created.',
    type: 'success',
    color: 'green'
  },
  {
    timestamp: '2024-01-25',
    title: 'Development',
    description: 'Core functionality implementation started.',
    type: 'warning',
    color: 'orange'
  },
  {
    timestamp: '2024-01-30',
    title: 'Testing',
    description: 'Quality assurance and testing phase.',
    type: 'info',
    color: 'blue'
  }
])

// Steps
const currentStep = ref(2)

const nextStep = () => {
  if (currentStep.value < 4) {
    currentStep.value++
  }
}

const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}
</script>

<style scoped>
.shadcn-demo {
  min-height: 100vh;
  background: hsl(var(--background));
}

.container {
  max-width: 1200px;
}

/* Grid utilities */
.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

@media (min-width: 768px) {
  .md\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* Spacing utilities */
.space-y-3 > * + * {
  margin-top: 0.75rem;
}

.space-y-4 > * + * {
  margin-top: 1rem;
}

.space-y-6 > * + * {
  margin-top: 1.5rem;
}

/* Margin utilities */
.mb-4 {
  margin-bottom: 1rem;
}

.mb-6 {
  margin-bottom: 1.5rem;
}

.mb-8 {
  margin-bottom: 2rem;
}

.mb-12 {
  margin-bottom: 3rem;
}

.mr-3 {
  margin-right: 0.75rem;
}

.mt-6 {
  margin-top: 1.5rem;
}

/* Padding utilities */
.px-4 {
  padding-left: 1rem;
  padding-right: 1rem;
}

.py-8 {
  padding-top: 2rem;
  padding-bottom: 2rem;
}

/* Text utilities */
.text-center {
  text-align: center;
}

.text-3xl {
  font-size: 1.875rem;
  line-height: 2.25rem;
}

.text-xl {
  font-size: 1.25rem;
  line-height: 1.75rem;
}

.text-lg {
  font-size: 1.125rem;
  line-height: 1.75rem;
}

.text-sm {
  font-size: 0.875rem;
  line-height: 1.25rem;
}

.font-bold {
  font-weight: 700;
}

.font-semibold {
  font-weight: 600;
}

.font-medium {
  font-weight: 500;
}

/* Width utilities */
.w-full {
  width: 100%;
}

/* Gap utilities */
.gap-3 {
  gap: 0.75rem;
}

.gap-4 {
  gap: 1rem;
}

.gap-8 {
  gap: 2rem;
}

/* Flex utilities */
.flex {
  display: flex;
}

.flex-wrap {
  flex-wrap: wrap;
}

.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.justify-center {
  justify-content: center;
}

/* Space utilities */
.space-x-3 > * + * {
  margin-left: 0.75rem;
}

.space-x-4 > * + * {
  margin-left: 1rem;
}

/* Text color utilities */
.text-foreground {
  color: hsl(var(--foreground));
}

.text-muted-foreground {
  color: hsl(var(--muted-foreground));
}

/* shadcn-style component overrides */
.shadcn-alert {
  border-radius: hsl(var(--radius));
  border: 1px solid hsl(var(--border));
  box-shadow: hsl(var(--shadow-sm));
}

.shadcn-progress {
  .el-progress-bar__outer {
    background-color: hsl(var(--muted));
    border-radius: hsl(var(--radius));
  }
  
  .el-progress-bar__inner {
    border-radius: hsl(var(--radius));
  }
}

.shadcn-skeleton {
  .el-skeleton__item {
    background: linear-gradient(90deg, hsl(var(--muted)) 25%, hsl(var(--accent)) 37%, hsl(var(--muted)) 63%);
    background-size: 400% 100%;
    animation: skeleton-loading 1.4s ease infinite;
  }
}

@keyframes skeleton-loading {
  0% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}

.shadcn-tag {
  border-radius: hsl(var(--radius));
  font-weight: 500;
  border: 1px solid transparent;
}

.shadcn-switch {
  .el-switch__core {
    border-radius: 9999px;
    background-color: hsl(var(--muted));
    border-color: hsl(var(--border));
  }
  
  .el-switch__core.is-checked {
    background-color: hsl(var(--primary));
    border-color: hsl(var(--primary));
  }
}

.shadcn-checkbox {
  .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: hsl(var(--primary));
    border-color: hsl(var(--primary));
  }
  
  .el-checkbox__inner {
    border-radius: hsl(var(--radius));
    border-color: hsl(var(--border));
  }
}

.shadcn-radio {
  .el-radio__input.is-checked .el-radio__inner {
    background-color: hsl(var(--primary));
    border-color: hsl(var(--primary));
  }
  
  .el-radio__inner {
    border-radius: 50%;
    border-color: hsl(var(--border));
  }
}

.shadcn-slider {
  .el-slider__runway {
    background-color: hsl(var(--muted));
    border-radius: hsl(var(--radius));
  }
  
  .el-slider__bar {
    background-color: hsl(var(--primary));
    border-radius: hsl(var(--radius));
  }
  
  .el-slider__button {
    border-color: hsl(var(--primary));
    background-color: hsl(var(--background));
    box-shadow: hsl(var(--shadow-md));
  }
}

.shadcn-rate {
  .el-rate__item .el-rate__icon {
    color: hsl(var(--muted));
  }
  
  .el-rate__item.is-active .el-rate__icon {
    color: hsl(var(--warning));
  }
}

.shadcn-color-picker {
  .el-color-picker__trigger {
    border-radius: hsl(var(--radius));
    border-color: hsl(var(--border));
    box-shadow: hsl(var(--shadow-sm));
  }
}

.shadcn-timeline {
  .el-timeline-item__node {
    background-color: hsl(var(--primary));
    border-color: hsl(var(--primary));
  }
  
  .el-timeline-item__tail {
    border-color: hsl(var(--border));
  }
  
  .el-timeline-item__content {
    color: hsl(var(--foreground));
  }
  
  .el-timeline-item__timestamp {
    color: hsl(var(--muted-foreground));
  }
}

.shadcn-steps {
  .el-step__title {
    color: hsl(var(--foreground));
    font-weight: 500;
  }
  
  .el-step__description {
    color: hsl(var(--muted-foreground));
  }
  
  .el-step__icon {
    background-color: hsl(var(--muted));
    border-color: hsl(var(--border));
    color: hsl(var(--muted-foreground));
  }
  
  .el-step__icon.is-text {
    border-radius: 50%;
  }
  
  .el-step__icon.is-process {
    background-color: hsl(var(--primary));
    border-color: hsl(var(--primary));
    color: hsl(var(--primary-foreground));
  }
  
  .el-step__icon.is-finish {
    background-color: hsl(var(--success));
    border-color: hsl(var(--success));
    color: hsl(var(--success-foreground));
  }
}
</style>
