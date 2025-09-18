import type { Meta, StoryObj } from '@storybook/vue3';
import GaugeChartWidget from '@/components/features/dashboard/GaugeChartWidget.vue';

const meta: Meta<typeof GaugeChartWidget> = {
  title: 'Features/Analytics/GaugeChartWidget',
  component: GaugeChartWidget,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A gauge chart widget displaying system performance metrics with thresholds and status indicators.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Widget title',
    },
    layout: {
      control: 'select',
      options: ['grid', 'list'],
      description: 'Layout style for the gauges',
    },
  },
  args: {
    title: 'Performance Gauges',
    layout: 'grid',
  },
};

export default meta;
type Story = StoryObj<typeof GaugeChartWidget>;

export const Default: Story = {};

export const ListLayout: Story = {
  args: {
    title: 'System Metrics',
    layout: 'list',
  },
};

export const ServerMetrics: Story = {
  args: {
    title: 'Server Performance',
    layout: 'grid',
  },
};

export const DatabaseMetrics: Story = {
  args: {
    title: 'Database Health',
    layout: 'list',
  },
};
