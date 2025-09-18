<script setup lang="ts">
import { computed } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/ui/tooltip';
import { Activity, TrendingDown, TrendingUp } from 'lucide-vue-next';

interface HeatMapData {
  day: string;
  hour: number;
  value: number;
  label: string;
}

interface HeatMapProps {
  title?: string;
  type?: 'activity' | 'performance' | 'usage';
}

const props = withDefaults(defineProps<HeatMapProps>(), {
  title: 'Activity Heat Map',
  type: 'activity',
});

// Mock heat map data (7 days x 24 hours)
const generateHeatMapData = (): HeatMapData[] => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data: HeatMapData[] = [];

  days.forEach(day => {
    for (let hour = 0; hour < 24; hour++) {
      // Simulate realistic activity patterns
      let value = Math.random() * 100;

      // Higher activity during business hours (9-17)
      if (hour >= 9 && hour <= 17 && !['Sat', 'Sun'].includes(day)) {
        value = Math.random() * 40 + 60;
      }
      // Lower activity during night hours (0-6, 22-23)
      else if (hour <= 6 || hour >= 22) {
        value = Math.random() * 20;
      }
      // Weekend patterns
      else if (['Sat', 'Sun'].includes(day)) {
        value = Math.random() * 30 + 10;
      }

      data.push({
        day,
        hour,
        value: Math.round(value),
        label: `${day} ${hour}:00 - ${value.toFixed(0)}%`,
      });
    }
  });

  return data;
};

const heatMapData = generateHeatMapData();

// Get color intensity based on value
const getIntensityColor = (value: number): string => {
  const intensity = Math.min(value / 100, 1);

  if (props.type === 'performance') {
    // Green scale for performance
    const green = Math.round(255 - intensity * 100);
    return `rgb(${green}, 255, ${green})`;
  } else if (props.type === 'usage') {
    // Blue scale for usage
    const blue = Math.round(200 + intensity * 55);
    const other = Math.round(255 - intensity * 100);
    return `rgb(${other}, ${other}, ${blue})`;
  } else {
    // Default orange/red scale for activity
    const red = Math.round(255);
    const green = Math.round(255 - intensity * 200);
    const blue = Math.round(255 - intensity * 255);
    return `rgb(${red}, ${green}, ${blue})`;
  }
};

const getIntensityClass = (value: number): string => {
  const intensity = value / 100;
  if (intensity < 0.2) return 'opacity-20';
  if (intensity < 0.4) return 'opacity-40';
  if (intensity < 0.6) return 'opacity-60';
  if (intensity < 0.8) return 'opacity-80';
  return 'opacity-100';
};

const hours = Array.from({ length: 24 }, (_, i) => i);
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Calculate statistics
const stats = computed(() => {
  const values = heatMapData.map(d => d.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
  const peak = heatMapData.find(d => d.value === max);

  return {
    max: max.toFixed(0),
    min: min.toFixed(0),
    avg: avg.toFixed(1),
    peak: peak ? `${peak.day} ${peak.hour}:00` : 'N/A',
  };
});
</script>

<template>
  <Card>
    <CardHeader class="pb-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Activity class="h-4 w-4 text-muted-foreground" />
          <CardTitle class="text-table-header">{{ title }}</CardTitle>
        </div>
        <div class="flex items-center gap-2">
          <Badge variant="outline" class="h-4">Peak: {{ stats.peak }}</Badge>
          <Badge variant="secondary" class="h-4">Avg: {{ stats.avg }}%</Badge>
        </div>
      </div>
    </CardHeader>

    <CardContent class="space-y-3">
      <!-- Heat Map Grid -->
      <div class="relative">
        <!-- Day Labels -->
        <div class="grid grid-cols-[auto_1fr] gap-1">
          <div class="w-8"></div>
          <div class="grid grid-cols-24 gap-px">
            <div
              v-for="hour in [0, 6, 12, 18]"
              :key="hour"
              class="text-caption text-center"
              :style="{ gridColumn: `${hour + 1} / span 6` }"
            >
              {{ hour }}h
            </div>
          </div>
        </div>

        <!-- Heat Map Rows -->
        <div v-for="day in days" :key="day" class="grid grid-cols-[auto_1fr] gap-1 mt-1">
          <div class="w-8 text-caption flex items-center">
            {{ day }}
          </div>
          <div class="grid grid-cols-24 gap-px">
            <TooltipProvider v-for="hour in hours" :key="`${day}-${hour}`">
              <Tooltip>
                <TooltipTrigger as-child>
                  <div
                    class="w-3 h-3 rounded-sm cursor-pointer transition-all hover:scale-110"
                    :class="
                      getIntensityClass(
                        heatMapData.find(d => d.day === day && d.hour === hour)?.value || 0
                      )
                    "
                    :style="{
                      backgroundColor: getIntensityColor(
                        heatMapData.find(d => d.day === day && d.hour === hour)?.value || 0
                      ),
                    }"
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p class="text-caption">
                    {{ heatMapData.find(d => d.day === day && d.hour === hour)?.label }}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>

      <!-- Legend and Stats -->
      <div class="flex items-center justify-between pt-2 border-t">
        <div class="flex items-center gap-2 text-caption">
          <span>Less</span>
          <div class="flex gap-px">
            <div class="w-2 h-2 bg-primary/20 rounded-sm"></div>
            <div class="w-2 h-2 bg-primary/40 rounded-sm"></div>
            <div class="w-2 h-2 bg-primary/60 rounded-sm"></div>
            <div class="w-2 h-2 bg-primary/80 rounded-sm"></div>
            <div class="w-2 h-2 bg-primary rounded-sm"></div>
          </div>
          <span>More</span>
        </div>

        <div class="flex items-center gap-3 text-caption">
          <div class="flex items-center gap-1">
            <TrendingUp class="h-3 w-3 text-green-500" />
            <span>{{ stats.max }}%</span>
          </div>
          <div class="flex items-center gap-1">
            <TrendingDown class="h-3 w-3 text-red-500" />
            <span>{{ stats.min }}%</span>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<style scoped>
.grid-cols-24 {
  grid-template-columns: repeat(24, minmax(0, 1fr));
}
</style>
