<script setup lang="ts" generic="T extends Record<string, unknown>">
import type { BaseChartProps } from '.';
import { Area, Axis, type BulletLegendItemInterface, CurveType, Line } from '@unovis/ts';
import { VisArea, VisAxis, VisLine, VisXYContainer } from '@unovis/vue';
import { useMounted } from '@vueuse/core';
import { useId } from 'reka-ui';
import { type Component, computed } from 'vue';
import { cn } from '@/lib/utils';
import { ChartCrosshair, ChartLegend, defaultColors } from '@/ui/chart';

const props = withDefaults(
  defineProps<
    BaseChartProps<T> & {
      /**
       * Render custom tooltip component.
       */
      customTooltip?: Component;
      /**
       * Type of curve
       */
      curveType?: CurveType;
      /**
       * Controls the visibility of gradient.
       * @default true
       */
      showGradiant?: boolean;
    }
  >(),
  {
    curveType: CurveType.MonotoneX,
    filterOpacity: 0.2,
    margin: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
    showXAxis: true,
    showYAxis: true,
    showTooltip: true,
    showLegend: true,
    showGridLine: true,
    showGradiant: true,
  }
);

const emits = defineEmits<{
  legendItemClick: [d: BulletLegendItemInterface, i: number];
}>();

type Data = (typeof props.data)[number];

const chartRef = useId();

const index = computed(() => props.index);
const colors = computed(() => {
  const finalColors = props.colors?.length ? props.colors : defaultColors(props.categories.length);
  return finalColors;
});

// Resolve CSS variables to actual color values for SVG compatibility
const resolvedColors = computed(() => {
  if (typeof window === 'undefined') return colors.value;

  return colors.value.map(color => {
    // If it's a CSS variable reference, extract and resolve it directly
    const cssVarMatch = color.match(/var\(--([^)]+)\)/);
    if (cssVarMatch) {
      const varName = `--${cssVarMatch[1]}`;
      const rootStyles = getComputedStyle(document.documentElement);
      const resolvedValue = rootStyles.getPropertyValue(varName).trim();
      return resolvedValue;
    }

    // Fallback to the original method
    const testDiv = document.createElement('div');
    testDiv.style.color = color;
    document.body.appendChild(testDiv);
    const computedColor = getComputedStyle(testDiv).color;
    document.body.removeChild(testDiv);
    return computedColor;
  });
});

const legendItems = computed(() => {
  if (!resolvedColors.value.length && !colors.value.length) {
    return [];
  }
  return props.categories.map((category, i) => ({
    name: category,
    color: resolvedColors.value[i] ?? colors.value[i] ?? '#000000',
    inactive: false,
  }));
});

const isMounted = useMounted();

function handleLegendItemClick(d: BulletLegendItemInterface, i: number) {
  emits('legendItemClick', d, i);
}
</script>

<template>
  <div :class="cn('w-full h-[400px] flex flex-col items-end', $attrs['class'] ?? '')">
    <ChartLegend
      v-if="showLegend"
      v-model:items="legendItems"
      @legend-item-click="handleLegendItemClick"
    />

    <VisXYContainer
      :style="{ height: isMounted ? '100%' : 'auto' }"
      :margin="{ left: 20, right: 20 }"
      :data="data"
    >
      <svg width="0" height="0">
        <defs>
          <linearGradient
            v-for="(color, i) in resolvedColors"
            :id="`${chartRef}-color-${i}`"
            :key="i"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <template v-if="showGradiant">
              <stop offset="5%" :stop-color="color" stop-opacity="0.4" />
              <stop offset="95%" :stop-color="color" stop-opacity="0" />
            </template>
            <template v-else>
              <stop offset="0%" :stop-color="color" />
            </template>
          </linearGradient>
        </defs>
      </svg>

      <ChartCrosshair
        v-if="showTooltip"
        :colors="resolvedColors"
        :items="legendItems"
        :index="index"
        :custom-tooltip="customTooltip"
      />

      <template v-for="(category, i) in categories" :key="category">
        <VisArea
          :x="(_d: Data, i: number) => i"
          :y="(d: Data) => d[category]"
          color="auto"
          :curve-type="curveType"
          :attributes="{
            [Area.selectors.area]: {
              fill: `url(#${chartRef}-color-${i})`,
            },
          }"
          :opacity="legendItems?.find(item => item.name === category)?.inactive ? filterOpacity : 1"
        />
      </template>

      <template v-for="(category, i) in categories" :key="category">
        <VisLine
          :x="(_d: Data, i: number) => i"
          :y="(d: Data) => d[category]"
          :color="resolvedColors[i]"
          :curve-type="curveType"
          :attributes="{
            [Line.selectors.line]: {
              opacity: legendItems?.find(item => item.name === category)?.inactive
                ? filterOpacity
                : 1,
            },
          }"
        />
      </template>

      <VisAxis
        v-if="showXAxis"
        type="x"
        :tick-format="xFormatter ?? ((v: number) => data[v]?.[index])"
        :grid-line="false"
        :tick-line="false"
        tick-text-color="hsl(var(--vis-text-color))"
      />
      <VisAxis
        v-if="showYAxis"
        type="y"
        :tick-line="false"
        :tick-format="yFormatter"
        :domain-line="false"
        :grid-line="showGridLine"
        :attributes="{
          [Axis.selectors.grid]: {
            class: 'text-muted',
          },
        }"
        tick-text-color="hsl(var(--vis-text-color))"
      />

      <slot />
    </VisXYContainer>
  </div>
</template>
