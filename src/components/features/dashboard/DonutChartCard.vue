<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { DonutChart } from '@/ui/chart-donut';
import type { ChartDataItem } from '@/types/ui';

interface DonutChartCardProps {
  title: string;
  description?: string;
  data: ChartDataItem[];
  index: string;
  category: string;
  colors?: string[];
  legendItems: { color: string; label: string; percentage?: string }[];
}

const props = withDefaults(defineProps<DonutChartCardProps>(), {
  description: '',
  colors: () => ['oklch(var(--chart-1))', 'oklch(var(--chart-2))', 'oklch(var(--chart-3))'],
});
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle class="text-heading-sm">{{ props.title }}</CardTitle>
      <p v-if="props.description" class="text-caption">{{ props.description }}</p>
    </CardHeader>
    <CardContent class="p-0">
      <DonutChart
        :data="props.data"
        :index="props.index"
        :category="props.category"
        :colors="props.colors"
        :show-legend="false"
        :margin="{ top: 20, right: 20, bottom: 60, left: 20 }"
        class="h-64 w-full"
      />
      <div class="flex justify-center gap-6 px-6 pb-6 pt-2 text-body">
        <div
          v-for="(item, itemIndex) in props.legendItems"
          :key="itemIndex"
          class="flex items-center gap-2"
        >
          <div class="w-3 h-3 rounded-full" :class="item.color"></div>
          <span>{{ item.label }}{{ item.percentage ? ` (${item.percentage})` : '' }}</span>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
