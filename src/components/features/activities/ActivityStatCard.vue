<template>
  <div class="activity-stat-card bg-white rounded-lg border p-4 hover:shadow-md transition-shadow">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-caption text-muted-foreground">{{ title }}</p>
        <p class="text-heading-lg font-bold" :class="valueClass">
          {{ displayValue }}
        </p>
        <p v-if="subtitle" class="text-caption text-muted-foreground mt-1">
          {{ subtitle }}
        </p>
      </div>
      <div class="flex-shrink-0">
        <div class="p-3 rounded-full" :class="iconBackgroundClass">
          <component :is="icon" class="h-5 w-5" :class="iconClass" />
        </div>
      </div>
    </div>

    <!-- Trend indicator -->
    <div v-if="trend" class="flex items-center mt-3 pt-3 border-t">
      <component
        :is="trend.direction === 'up' ? TrendingUp : TrendingDown"
        class="h-4 w-4 mr-1"
        :class="trend.direction === 'up' ? 'text-green-600' : 'text-red-600'"
      />
      <span
        class="text-caption font-medium"
        :class="trend.direction === 'up' ? 'text-green-600' : 'text-red-600'"
      >
        {{ trend.percentage }}%
      </span>
      <span class="text-caption text-muted-foreground ml-1">vs last {{ trend.period }}</span>
    </div>

    <!-- Progress bar -->
    <div v-if="progress" class="mt-3">
      <div class="flex justify-between items-center mb-1">
        <span class="text-caption text-muted-foreground">{{ progress.label }}</span>
        <span class="text-caption font-medium">{{ progress.current }}/{{ progress.total }}</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2">
        <div
          class="h-2 rounded-full transition-all duration-300"
          :class="progress.colorClass || 'bg-primary'"
          :style="{ width: `${(progress.current / progress.total) * 100}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TrendingDown, TrendingUp } from 'lucide-vue-next';

interface Props {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: any;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  trend?: {
    direction: 'up' | 'down';
    percentage: number;
    period: 'week' | 'month' | 'quarter';
  };
  progress?: {
    label: string;
    current: number;
    total: number;
    colorClass?: string;
  };
  format?: 'number' | 'currency' | 'percentage';
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  format: 'number',
});

const displayValue = computed(() => {
  if (typeof props.value === 'string') return props.value;

  switch (props.format) {
    case 'currency':
      return new Intl.NumberFormat('sv-SE', {
        style: 'currency',
        currency: 'SEK',
      }).format(props.value);
    case 'percentage':
      return `${props.value}%`;
    default:
      return props.value.toLocaleString('sv-SE');
  }
});

const valueClass = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'text-green-600';
    case 'warning':
      return 'text-yellow-600';
    case 'danger':
      return 'text-red-600';
    case 'info':
      return 'text-blue-600';
    default:
      return 'text-foreground';
  }
});

const iconBackgroundClass = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'bg-green-100';
    case 'warning':
      return 'bg-yellow-100';
    case 'danger':
      return 'bg-red-100';
    case 'info':
      return 'bg-blue-100';
    default:
      return 'bg-gray-100';
  }
});

const iconClass = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'text-green-600';
    case 'warning':
      return 'text-yellow-600';
    case 'danger':
      return 'text-red-600';
    case 'info':
      return 'text-blue-600';
    default:
      return 'text-gray-600';
  }
});
</script>

<style scoped>
.activity-stat-card:hover {
  transform: translateY(-2px);
}
</style>
