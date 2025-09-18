import { type Component, createApp } from 'vue';
import { ChartTooltip } from '../index';

/**
 * Utility for rendering Vue components as HTML strings for chart tooltips
 */
export class TooltipRenderer {
  private static cache = new WeakMap<object, string>();

  /**
   * Renders a tooltip component to HTML string with caching
   */
  static renderTooltip(
    cacheKey: object,
    tooltipComponent: Component | undefined,
    props: Record<string, unknown>
  ): string {
    // Check cache first
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey) as string;
    }

    // Create and render component
    const componentDiv = document.createElement('div');
    const TooltipComponent: Component = tooltipComponent ?? (ChartTooltip as Component);
    const app = createApp(TooltipComponent, props);
    app.mount(componentDiv);

    const html = componentDiv.innerHTML;

    // Cache the result
    this.cache.set(cacheKey, html);

    // Clean up the app instance
    app.unmount();

    return html;
  }
}
