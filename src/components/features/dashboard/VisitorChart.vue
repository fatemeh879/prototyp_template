<script setup lang="ts">
import { computed, ref } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { AreaChart } from '@/ui/chart-area';

interface VisitorChartProps {
  title?: string;
  description?: string;
}

const props = withDefaults(defineProps<VisitorChartProps>(), {
  title: 'Total Visitors',
  description: 'Total for the last 3 months',
});

// Chart time period state
const selectedPeriod = ref('3months');
const chartPeriods = [
  { label: 'Last 3 months', value: '3months' },
  { label: 'Last 30 days', value: '30days' },
  { label: 'Last 7 days', value: '7days' },
];

// Chart data based on selected period
const chartData = computed(() => {
  const baseData = {
    '3months': [
      { x: 0, mobile: 45, desktop: 89, date: 'Oct 2023' },
      { x: 1, mobile: 52, desktop: 96, date: 'Nov 2023' },
      { x: 2, mobile: 48, desktop: 88, date: 'Dec 2023' },
      { x: 3, mobile: 61, desktop: 105, date: 'Jan 2024' },
      { x: 4, mobile: 55, desktop: 98, date: 'Feb 2024' },
      { x: 5, mobile: 67, desktop: 112, date: 'Mar 2024' },
    ],
    '30days': [
      { x: 0, mobile: 12, desktop: 28, date: 'Week 1' },
      { x: 1, mobile: 18, desktop: 34, date: 'Week 2' },
      { x: 2, mobile: 15, desktop: 31, date: 'Week 3' },
      { x: 3, mobile: 22, desktop: 38, date: 'Week 4' },
    ],
    '7days': [
      { x: 0, mobile: 5, desktop: 12, date: 'Mon' },
      { x: 1, mobile: 8, desktop: 15, date: 'Tue' },
      { x: 2, mobile: 6, desktop: 11, date: 'Wed' },
      { x: 3, mobile: 9, desktop: 18, date: 'Thu' },
      { x: 4, mobile: 11, desktop: 21, date: 'Fri' },
      { x: 5, mobile: 14, desktop: 25, date: 'Sat' },
      { x: 6, mobile: 13, desktop: 23, date: 'Sun' },
    ],
  };
  return baseData[selectedPeriod.value as keyof typeof baseData];
});
</script>

<template>
  <Card class="lg:col-span-2">
    <CardHeader>
      <div class="flex items-center justify-between">
        <div>
          <CardTitle class="text-heading-sm">{{ props.title }}</CardTitle>
          <p class="text-caption">{{ props.description }}</p>
        </div>
        <div class="flex bg-muted rounded-lg p-1">
          <button
            v-for="period in chartPeriods"
            :key="period.value"
            class="px-3 py-1 rounded-md transition-colors"
            :class="
              selectedPeriod === period.value
                ? 'bg-background shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            "
            @click="selectedPeriod = period.value"
          >
            {{ period.label }}
          </button>
        </div>
      </div>
    </CardHeader>
    <CardContent class="p-0">
      <!-- Chart -->
      <AreaChart
        :data="chartData"
        :categories="['mobile', 'desktop']"
        :show-legend="false"
        class="h-64 w-full"
        index="date"
      />
      <!-- Chart Legend -->
      <div class="flex justify-center gap-6 px-6 pb-6 pt-2 text-body">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-chart-1"></div>
          <span>Mobile</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-chart-2"></div>
          <span>Desktop</span>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
