import type { Meta, StoryObj } from '@storybook/vue3';
import DonutChartCard from '@/components/features/dashboard/DonutChartCard.vue';

const mockDonutData = [
  { device: 'Desktop', visitors: 45 },
  { device: 'Mobile', visitors: 35 },
  { device: 'Tablet', visitors: 20 },
];

const meta: Meta<typeof DonutChartCard> = {
  title: 'Features/Analytics/DonutChartCard',
  component: DonutChartCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A donut chart card component for displaying proportional data with percentage labels and customizable legends.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Chart title',
    },
    description: {
      control: 'text',
      description: 'Chart description',
    },
    data: {
      control: 'object',
      description: 'Chart data array',
    },
    index: {
      control: 'text',
      description: 'Key for the category labels',
    },
    category: {
      control: 'text',
      description: 'Key for the values',
    },
    colors: {
      control: 'object',
      description: 'Array of colors for the chart segments',
    },
    legendItems: {
      control: 'object',
      description: 'Legend items with colors, labels, and optional percentages',
    },
  },
  args: {
    title: 'Device Distribution',
    description: 'Traffic by device type',
    data: mockDonutData,
    index: 'device',
    category: 'visitors',
    colors: ['oklch(var(--chart-1))', 'oklch(var(--chart-2))', 'oklch(var(--chart-3))'],
    legendItems: [
      { color: 'bg-chart-1', label: 'Desktop', percentage: '45%' },
      { color: 'bg-chart-2', label: 'Mobile', percentage: '35%' },
      { color: 'bg-chart-3', label: 'Tablet', percentage: '20%' },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof DonutChartCard>;

export const Default: Story = {};

export const WithoutPercentages: Story = {
  args: {
    title: 'User Types',
    description: 'Distribution of user roles',
    data: [
      { role: 'Admin', count: 5 },
      { role: 'Editor', count: 12 },
      { role: 'Viewer', count: 28 },
    ],
    index: 'role',
    category: 'count',
    legendItems: [
      { color: 'bg-chart-1', label: 'Admin' },
      { color: 'bg-chart-2', label: 'Editor' },
      { color: 'bg-chart-3', label: 'Viewer' },
    ],
  },
};

export const BrowserShare: Story = {
  args: {
    title: 'Browser Usage',
    description: 'Visitor browser preferences',
    data: [
      { browser: 'Chrome', usage: 58 },
      { browser: 'Firefox', usage: 22 },
      { browser: 'Safari', usage: 12 },
      { browser: 'Edge', usage: 6 },
      { browser: 'Other', usage: 2 },
    ],
    index: 'browser',
    category: 'usage',
    legendItems: [
      { color: 'bg-chart-1', label: 'Chrome', percentage: '58%' },
      { color: 'bg-chart-2', label: 'Firefox', percentage: '22%' },
      { color: 'bg-chart-3', label: 'Safari', percentage: '12%' },
      { color: 'bg-chart-4', label: 'Edge', percentage: '6%' },
      { color: 'bg-chart-5', label: 'Other', percentage: '2%' },
    ],
  },
};

export const SalesChannels: Story = {
  args: {
    title: 'Sales Channels',
    description: 'Revenue by sales channel',
    data: [
      { channel: 'Online', revenue: 125000 },
      { channel: 'Retail', revenue: 89000 },
      { channel: 'Partner', revenue: 67000 },
      { channel: 'Direct', revenue: 43000 },
    ],
    index: 'channel',
    category: 'revenue',
    legendItems: [
      { color: 'bg-green-500', label: 'Online', percentage: '38.5%' },
      { color: 'bg-blue-500', label: 'Retail', percentage: '27.4%' },
      { color: 'bg-purple-500', label: 'Partner', percentage: '20.6%' },
      { color: 'bg-orange-500', label: 'Direct', percentage: '13.2%' },
    ],
  },
};
