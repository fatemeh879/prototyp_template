<script setup lang="ts" generic="T extends Record<string, unknown>">
import type { BaseChartProps } from '.';
import { Donut } from '@unovis/ts';
import { VisDonut, VisSingleContainer } from '@unovis/vue';
import { useMounted } from '@vueuse/core';
import { type Component, computed, ref } from 'vue';
import { cn } from '@/lib/utils';
import { ChartSingleTooltip, defaultColors } from '@/ui/chart';

const props = withDefaults(
  defineProps<
    Pick<
      BaseChartProps<T>,
      'data' | 'colors' | 'index' | 'margin' | 'showLegend' | 'showTooltip' | 'filterOpacity'
    > & {
      /**
       * Sets the name of the key containing the quantitative chart values.
       */
      category: KeyOfT;
      /**
       * Change the type of the chart
       * @default "donut"
       */
      type?: 'donut' | 'pie';
      /**
       * Function to sort the segment
       */
      sortFunction?: (a: T, b: T) => number | undefined;
      /**
       * Controls the formatting for the label.
       */
      valueFormatter?: (tick: number, i?: number, ticks?: number[]) => string;
      /**
       * Render custom tooltip component.
       */
      customTooltip?: Component;
    }
  >(),
  {
    margin: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
    sortFunction: () => undefined,
    type: 'donut',
    filterOpacity: 0.2,
    showTooltip: true,
    showLegend: true,
  }
);

type KeyOfT = Extract<keyof T, string>;
type Data = (typeof props.data)[number];

const valueFormatter = props.valueFormatter ?? ((tick: number) => `${tick}`);
const category = computed(() => props.category);
const index = computed(() => props.index);

const isMounted = useMounted();
const activeSegmentKey = ref<string>();
const colors = computed(() =>
  props.colors?.length
    ? props.colors
    : defaultColors(props.data.filter(d => d[props.category]).filter(Boolean).length)
);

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

const legendItems = computed(() =>
  props.data.map((item, i) => ({
    name: String(item[props.index]),
    color: resolvedColors.value[i] ?? colors.value[i] ?? '#000000',
    inactive: false,
  }))
);

const totalValue = computed(() =>
  props.data.reduce((prev: number, curr: Data) => {
    return prev + (curr[props.category] as number);
  }, 0)
);
</script>

<template>
  <div :class="cn('w-full h-48 flex flex-col items-end', $attrs['class'] ?? '')">
    <VisSingleContainer
      :style="{ height: isMounted ? '100%' : 'auto' }"
      :margin="{ left: 20, right: 20 }"
      :data="data"
    >
      <ChartSingleTooltip
        :selector="Donut.selectors.segment"
        :index="category"
        :items="legendItems"
        :value-formatter="valueFormatter"
        :custom-tooltip="customTooltip"
      />

      <VisDonut
        :value="(d: Data) => d[category]"
        :sort-function="sortFunction"
        :color="resolvedColors"
        :arc-width="type === 'donut' ? 20 : 0"
        :show-background="false"
        :central-label="type === 'donut' ? valueFormatter(totalValue) : ''"
        :events="{
          [Donut.selectors.segment]: {
            click: (d: Data, _ev: PointerEvent, i: number, elements: HTMLElement[]) => {
              if ((d?.['data'] as Data)?.[index] === activeSegmentKey) {
                activeSegmentKey = undefined;
                elements.forEach(el => (el.style.opacity = '1'));
              } else {
                activeSegmentKey = (d?.['data'] as Data)?.[index] as string;
                elements.forEach(el => (el.style.opacity = `${filterOpacity}`));
                if (elements[i]) {
                  elements[i].style.opacity = '1';
                }
              }
            },
          },
        }"
      />

      <slot />
    </VisSingleContainer>
  </div>
</template>
