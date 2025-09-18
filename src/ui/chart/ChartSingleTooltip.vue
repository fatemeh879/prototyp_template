<script setup lang="ts">
import { type BulletLegendItemInterface, omit } from '@unovis/ts';
import { VisTooltip } from '@unovis/vue';
import { type Component, createApp } from 'vue';

const props = defineProps<{
  selector: string;
  index: string;
  items?: BulletLegendItemInterface[];
  valueFormatter?: (tick: number, i?: number, ticks?: number[]) => string;
  customTooltip?: Component;
}>();

// Use weakmap to store reference to each datapoint for Tooltip
const wm = new WeakMap();

// Helper function to create tooltip HTML
function createTooltipHtml(
  title: unknown,
  data: Array<{ name?: unknown; value: string; color?: string }>
) {
  if (!props.customTooltip) {
    return `<div>${title}</div>`;
  }
  const componentDiv = document.createElement('div');
  createApp(props.customTooltip, { title, data }).mount(componentDiv);
  return componentDiv.innerHTML;
}

function template(d: Record<string, unknown>, i: number, elements: (HTMLElement | SVGElement)[]) {
  const valueFormatter = props.valueFormatter ?? ((tick: number) => `${tick}`);
  if (props.index in d) {
    if (wm.has(d)) {
      return wm.get(d) as string;
    } else {
      const omittedData = Object.entries(omit(d, [props.index])).map(([key, value]) => {
        const legendReference = props.items?.find(i => i.name === key);
        const color = Array.isArray(legendReference?.color)
          ? legendReference.color[0]
          : legendReference?.color;
        return {
          ...legendReference,
          value: valueFormatter(value as number),
          color,
        };
      });
      const html = createTooltipHtml(d[props.index], omittedData);
      wm.set(d, html);
      return html;
    }
  } else {
    const { data } = d;

    if (wm.has(data as object)) {
      return wm.get(data as object) as string;
    } else {
      const element = elements[i];
      if (!element) return '';
      const style = getComputedStyle(element);
      const omittedData = [
        {
          name: (data as Record<string, unknown>)['name'],
          value: valueFormatter((data as Record<string, unknown>)[props.index] as number),
          color: style.fill,
        },
      ];
      const html = createTooltipHtml(d[props.index], omittedData);
      wm.set(d, html);
      return html;
    }
  }
}
</script>

<template>
  <VisTooltip
    :horizontal-shift="20"
    :vertical-shift="20"
    :triggers="{
      [selector]: template,
    }"
  />
</template>
