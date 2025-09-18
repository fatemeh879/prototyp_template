<script setup lang="ts">
import { computed } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import { Progress } from '@/ui/progress';
import { AlertCircle, AlertTriangle, CheckCircle, Gauge } from 'lucide-vue-next';

interface GaugeData {
  id: string;
  label: string;
  value: number;
  max: number;
  unit: string;
  target?: number;
  thresholds: {
    warning: number;
    critical: number;
  };
  color?: string;
}

interface GaugeChartProps {
  title?: string;
  layout?: 'grid' | 'list';
}

// const _props = withDefaults(defineProps<GaugeChartProps>(), {
withDefaults(defineProps<GaugeChartProps>(), {
  title: 'Performance Gauges',
  layout: 'grid',
});

// Mock gauge data
const gaugeData: GaugeData[] = [
  {
    id: 'cpu',
    label: 'CPU Usage',
    value: 65,
    max: 100,
    unit: '%',
    target: 80,
    thresholds: {
      warning: 70,
      critical: 90,
    },
    color: '#3b82f6',
  },
  {
    id: 'memory',
    label: 'Memory',
    value: 78,
    max: 100,
    unit: '%',
    target: 85,
    thresholds: {
      warning: 80,
      critical: 95,
    },
    color: '#10b981',
  },
  {
    id: 'disk',
    label: 'Disk Usage',
    value: 45,
    max: 100,
    unit: '%',
    target: 75,
    thresholds: {
      warning: 80,
      critical: 95,
    },
    color: '#f59e0b',
  },
  {
    id: 'network',
    label: 'Network I/O',
    value: 32,
    max: 100,
    unit: 'Mbps',
    target: 50,
    thresholds: {
      warning: 60,
      critical: 80,
    },
    color: '#8b5cf6',
  },
];

const getStatusColor = (value: number, thresholds: { warning: number; critical: number }) => {
  if (value >= thresholds.critical) return 'text-red-500';
  if (value >= thresholds.warning) return 'text-yellow-500';
  return 'text-green-500';
};

const getStatusIcon = (value: number, thresholds: { warning: number; critical: number }) => {
  if (value >= thresholds.critical) return AlertTriangle;
  if (value >= thresholds.warning) return AlertCircle;
  return CheckCircle;
};

const getStatusBadge = (value: number, thresholds: { warning: number; critical: number }) => {
  if (value >= thresholds.critical) return { variant: 'destructive' as const, label: 'Critical' };
  if (value >= thresholds.warning) return { variant: 'secondary' as const, label: 'Warning' };
  return { variant: 'outline' as const, label: 'Normal' };
};

// Calculate gauge rotation (180° semicircle)
/*const getGaugeRotation = (value: number, max: number) => {
  const percentage = (value / max) * 180;
  return Math.min(percentage, 180);
};*/

// SVG gauge component
// const _GaugeCircle = ({ gauge }: { gauge: GaugeData }) => {
// Commented out unused component
/*const _GaugeCircle = ({ gauge }: { gauge: GaugeData }) => {
  const rotation = computed(() => getGaugeRotation(gauge.value, gauge.max));
  const circumference = 2 * Math.PI * 45; // radius = 45
  const strokeDasharray = circumference / 2; // semicircle
  const strokeDashoffset = computed(() => {
    const progress = gauge.value / gauge.max;
    return strokeDasharray - progress * strokeDasharray;
  });

  return {
    rotation: rotation.value,
    strokeDasharray,
    strokeDashoffset: strokeDashoffset.value,
  };
};*/

const summary = computed(() => {
  const critical = gaugeData.filter(g => g.value >= g.thresholds.critical).length;
  const warning = gaugeData.filter(
    g => g.value >= g.thresholds.warning && g.value < g.thresholds.critical
  ).length;
  const normal = gaugeData.filter(g => g.value < g.thresholds.warning).length;

  return { critical, warning, normal };
});
</script>

<template>
  <Card>
    <CardHeader class="pb-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Gauge class="h-4 w-4 text-muted-foreground" />
          <CardTitle class="text-table-header">{{ title }}</CardTitle>
        </div>
        <div class="flex items-center gap-1">
          <Badge v-if="summary.critical > 0" variant="destructive" class="h-4 px-1.5">
            {{ summary.critical }} Critical
          </Badge>
          <Badge v-if="summary.warning > 0" variant="secondary" class="h-4 px-1.5">
            {{ summary.warning }} Warning
          </Badge>
          <Badge variant="outline" class="h-4 px-1.5">{{ summary.normal }} Normal</Badge>
        </div>
      </div>
    </CardHeader>

    <CardContent>
      <div :class="[layout === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'space-y-4']">
        <div v-for="gauge in gaugeData" :key="gauge.id" class="flex items-center gap-3">
          <!-- SVG Gauge -->
          <div class="relative flex-shrink-0">
            <svg width="60" height="40" viewBox="0 0 100 60" class="transform">
              <!-- Background arc -->
              <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                stroke="currentColor"
                stroke-width="6"
                fill="none"
                class="text-muted/20"
              />
              <!-- Progress arc -->
              <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                :stroke="gauge.color"
                stroke-width="6"
                fill="none"
                stroke-linecap="round"
                :stroke-dasharray="`${(gauge.value / gauge.max) * 126} 126`"
                class="transition-all duration-500"
              />
              <!-- Center value text -->
              <text x="50" y="45" text-anchor="middle" class="text-body font-semibold fill-current">
                {{ gauge.value }}
              </text>
            </svg>
          </div>

          <!-- Gauge Info -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <span class="text-body font-medium truncate">{{ gauge.label }}</span>
              <component
                :is="getStatusIcon(gauge.value, gauge.thresholds)"
                :class="['h-4 w-4', getStatusColor(gauge.value, gauge.thresholds)]"
              />
            </div>

            <!-- Progress bar alternative -->
            <Progress :model-value="gauge.value" :max="gauge.max" class="h-2 mb-2" />

            <div class="flex items-center justify-between text-caption">
              <span>{{ gauge.value }}{{ gauge.unit }} / {{ gauge.max }}{{ gauge.unit }}</span>
              <Badge
                :variant="getStatusBadge(gauge.value, gauge.thresholds).variant"
                class="h-4 px-1"
              >
                {{ getStatusBadge(gauge.value, gauge.thresholds).label }}
              </Badge>
            </div>

            <!-- Target line if specified -->
            <div v-if="gauge.target" class="text-caption mt-1">
              Target: {{ gauge.target }}{{ gauge.unit }}
            </div>
          </div>
        </div>
      </div>

      <!-- Summary Stats -->
      <div class="mt-4 pt-3 border-t">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <div class="text-lg font-bold text-green-500">{{ summary.normal }}</div>
            <div class="text-caption">Normal</div>
          </div>
          <div>
            <div class="text-lg font-bold text-yellow-500">{{ summary.warning }}</div>
            <div class="text-caption">Warning</div>
          </div>
          <div>
            <div class="text-lg font-bold text-red-500">{{ summary.critical }}</div>
            <div class="text-caption">Critical</div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
