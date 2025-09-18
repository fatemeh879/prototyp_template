<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { LineChart } from '@/ui/chart-line';
import type { ChartDataItem } from '@/types/ui';

interface LineChartCardProps {
  title: string;
  description?: string;
  data: ChartDataItem[];
  categories: string[];
  colors?: string[];
  legendItems: { color: string; label: string }[];
}

const props = withDefaults(defineProps<LineChartCardProps>(), {
  description: '',
  colors: () => ['oklch(var(--chart-1))', 'oklch(var(--chart-5))'],
});
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle class="text-heading-sm">{{ props.title }}</CardTitle>
      <p v-if="props.description" class="text-caption">{{ props.description }}</p>
    </CardHeader>
    <CardContent class="p-0">
      <LineChart
        :data="props.data"
        :categories="props.categories"
        :index="props.data[0] ? Object.keys(props.data[0])[0] || '' : ''"
        :colors="props.colors"
        :show-legend="false"
        :margin="{ top: 20, right: 20, bottom: 60, left: 20 }"
        class="h-64 w-full"
      />
      <div class="flex justify-center gap-6 px-6 pb-6 pt-2 text-body">
        <div
          v-for="(item, index) in props.legendItems"
          :key="index"
          class="flex items-center gap-2"
        >
          <div class="w-3 h-3 rounded-full" :class="item.color"></div>
          <span>{{ item.label }}</span>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
