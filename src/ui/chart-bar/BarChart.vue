<script setup lang="ts" generic="T extends Record<string, unknown>">
import type { BaseChartProps } from '.';
import { Axis, type BulletLegendItemInterface, GroupedBar, StackedBar } from '@unovis/ts';
import { VisAxis, VisGroupedBar, VisStackedBar, VisXYContainer } from '@unovis/vue';
import { useMounted } from '@vueuse/core';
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
       * Change the type of the chart
       * @default "grouped"
       */
      type?: 'stacked' | 'grouped';
      /**
       * Rounded bar corners
       * @default 0
       */
      roundedCorners?: number;
    }
  >(),
  {
    type: 'grouped',
    margin: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
    filterOpacity: 0.2,
    roundedCorners: 0,
    showXAxis: true,
    showYAxis: true,
    showTooltip: true,
    showLegend: true,
    showGridLine: true,
  }
);
const emits = defineEmits<{
  legendItemClick: [d: BulletLegendItemInterface, i: number];
}>();

type Data = (typeof props.data)[number];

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

const VisBarComponent = computed(() => (props.type === 'grouped' ? VisGroupedBar : VisStackedBar));
const selectorsBar = computed(() =>
  props.type === 'grouped' ? GroupedBar.selectors.bar : StackedBar.selectors.bar
);
</script>

<template>
  <div :class="cn('w-full h-[400px] flex flex-col items-end', $attrs['class'] ?? '')">
    <ChartLegend
      v-if="showLegend"
      v-model:items="legendItems"
      @legend-item-click="handleLegendItemClick"
    />

    <VisXYContainer :data="data" :style="{ height: isMounted ? '100%' : 'auto' }" :margin="margin">
      <ChartCrosshair
        v-if="showTooltip"
        :colors="resolvedColors"
        :items="legendItems"
        :custom-tooltip="customTooltip"
        :index="index"
      />

      <VisBarComponent
        :x="(_d: Data, i: number) => i"
        :y="categories.map(category => (d: Data) => d[category])"
        :color="resolvedColors"
        :rounded-corners="roundedCorners"
        :bar-padding="0.05"
        :attributes="{
          [selectorsBar]: {
            opacity: (_d: Data, i: number) => {
              const pos = i % categories.length;
              return legendItems?.find((_item, idx: number) => idx === pos)?.inactive
                ? filterOpacity
                : 1;
            },
          },
        }"
      />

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
