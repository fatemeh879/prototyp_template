import type { Meta, StoryObj } from '@storybook/vue3';
import BarChartCard from '@/components/features/dashboard/BarChartCard.vue';

const mockBarData = [
  { month: 'Jan', sales: 45, revenue: 89 },
  { month: 'Feb', sales: 52, revenue: 96 },
  { month: 'Mar', sales: 48, revenue: 88 },
  { month: 'Apr', sales: 61, revenue: 105 },
  { month: 'May', sales: 55, revenue: 98 },
  { month: 'Jun', sales: 67, revenue: 112 },
];

const meta: Meta<typeof BarChartCard> = {
  title: 'Features/Analytics/BarChartCard',
  component: BarChartCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A bar chart card component for displaying comparative data with customizable legends and colors.',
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
    categories: {
      control: 'object',
      description: 'Array of category keys to display',
    },
    colors: {
      control: 'object',
      description: 'Array of colors for the chart categories',
    },
    legendItems: {
      control: 'object',
      description: 'Legend items with colors and labels',
    },
  },
  args: {
    title: 'Monthly Sales & Revenue',
    description: 'Comparison of sales volume and revenue',
    data: mockBarData,
    categories: ['sales', 'revenue'],
    colors: ['oklch(var(--chart-3))', 'oklch(var(--chart-4))'],
    legendItems: [
      { color: 'bg-chart-3', label: 'Sales' },
      { color: 'bg-chart-4', label: 'Revenue' },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof BarChartCard>;

export const Default: Story = {};

export const SingleCategory: Story = {
  args: {
    title: 'Monthly Sales',
    description: 'Sales performance over time',
    categories: ['sales'],
    legendItems: [{ color: 'bg-chart-1', label: 'Sales' }],
  },
};

export const QuarterlyData: Story = {
  args: {
    title: 'Quarterly Performance',
    description: 'Performance metrics by quarter',
    data: [
      { quarter: 'Q1', performance: 78, target: 85 },
      { quarter: 'Q2', performance: 92, target: 90 },
      { quarter: 'Q3', performance: 88, target: 95 },
      { quarter: 'Q4', performance: 96, target: 100 },
    ],
    categories: ['performance', 'target'],
    legendItems: [
      { color: 'bg-chart-1', label: 'Performance' },
      { color: 'bg-chart-2', label: 'Target' },
    ],
  },
};

export const ThreeCategories: Story = {
  args: {
    title: 'Product Metrics',
    description: 'Views, clicks, and conversions',
    data: [
      { product: 'Product A', views: 1200, clicks: 240, conversions: 36 },
      { product: 'Product B', views: 980, clicks: 196, conversions: 29 },
      { product: 'Product C', views: 1450, clicks: 290, conversions: 44 },
      { product: 'Product D', views: 760, clicks: 152, conversions: 23 },
    ],
    categories: ['views', 'clicks', 'conversions'],
    legendItems: [
      { color: 'bg-chart-1', label: 'Views' },
      { color: 'bg-chart-2', label: 'Clicks' },
      { color: 'bg-chart-3', label: 'Conversions' },
    ],
  },
};
