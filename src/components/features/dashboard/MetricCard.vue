<script setup lang="ts">
import { type Component } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { TrendingDown, TrendingUp } from 'lucide-vue-next';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  description: string;
  detail: string;
  icon: Component;
}

defineProps<MetricCardProps>();
</script>

<template>
  <Card class="p-4">
    <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle class="text-table-header">{{ title }}</CardTitle>
      <component :is="icon" class="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent class="p-0">
      <div class="text-heading-lg">{{ value }}</div>
      <div class="flex items-center text-caption">
        <component
          :is="changeType === 'positive' ? TrendingUp : TrendingDown"
          class="mr-1 h-3 w-3"
          :class="changeType === 'positive' ? 'text-green-500' : 'text-red-500'"
        />
        <span :class="changeType === 'positive' ? 'text-green-500' : 'text-red-500'">
          {{ change }}
        </span>
      </div>
      <div class="mt-2">
        <div class="flex items-center text-caption">
          <span class="text-muted-foreground">{{ description }}</span>
          <component :is="TrendingUp" class="ml-1 h-3 w-3 text-muted-foreground" />
        </div>
        <div class="text-caption">{{ detail }}</div>
      </div>
    </CardContent>
  </Card>
</template>
