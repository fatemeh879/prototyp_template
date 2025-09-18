import type { Meta, StoryObj } from '@storybook/vue3';
import LineChartCard from '@/components/features/dashboard/LineChartCard.vue';

const mockLineData = [
  { week: 'Week 1', performance: 85, target: 80 },
  { week: 'Week 2', performance: 78, target: 82 },
  { week: 'Week 3', performance: 92, target: 85 },
  { week: 'Week 4', performance: 88, target: 87 },
  { week: 'Week 5', performance: 95, target: 90 },
  { week: 'Week 6', performance: 91, target: 92 },
];

const meta: Meta<typeof LineChartCard> = {
  title: 'Features/Analytics/LineChartCard',
  component: LineChartCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A line chart card component for displaying trends over time with customizable legends and colors.',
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
    title: 'Performance vs Target',
    description: 'Weekly performance tracking',
    data: mockLineData,
    categories: ['performance', 'target'],
    colors: ['oklch(var(--chart-1))', 'oklch(var(--chart-5))'],
    legendItems: [
      { color: 'bg-chart-1', label: 'Performance' },
      { color: 'bg-chart-5', label: 'Target' },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof LineChartCard>;

export const Default: Story = {};

export const SingleLine: Story = {
  args: {
    title: 'User Growth',
    description: 'Monthly active users',
    data: [
      { month: 'Jan', users: 1200 },
      { month: 'Feb', users: 1350 },
      { month: 'Mar', users: 1580 },
      { month: 'Apr', users: 1720 },
      { month: 'May', users: 1890 },
      { month: 'Jun', users: 2100 },
    ],
    categories: ['users'],
    legendItems: [{ color: 'bg-chart-2', label: 'Active Users' }],
  },
};

export const TemperatureData: Story = {
  args: {
    title: 'Temperature Trends',
    description: 'Daily temperature highs and lows',
    data: [
      { day: 'Mon', high: 75, low: 62 },
      { day: 'Tue', high: 78, low: 65 },
      { day: 'Wed', high: 72, low: 58 },
      { day: 'Thu', high: 69, low: 55 },
      { day: 'Fri', high: 73, low: 61 },
      { day: 'Sat', high: 76, low: 64 },
      { day: 'Sun', high: 80, low: 68 },
    ],
    categories: ['high', 'low'],
    legendItems: [
      { color: 'bg-red-500', label: 'High' },
      { color: 'bg-blue-500', label: 'Low' },
    ],
  },
};

export const MultipleMetrics: Story = {
  args: {
    title: 'Website Analytics',
    description: 'Visitors, page views, and bounce rate',
    data: [
      { date: '1/1', visitors: 1200, pageViews: 2400, bounceRate: 45 },
      { date: '1/2', visitors: 1350, pageViews: 2700, bounceRate: 42 },
      { date: '1/3', visitors: 1100, pageViews: 2200, bounceRate: 48 },
      { date: '1/4', visitors: 1450, pageViews: 2900, bounceRate: 40 },
      { date: '1/5', visitors: 1600, pageViews: 3200, bounceRate: 38 },
    ],
    categories: ['visitors', 'pageViews', 'bounceRate'],
    legendItems: [
      { color: 'bg-chart-1', label: 'Visitors' },
      { color: 'bg-chart-2', label: 'Page Views' },
      { color: 'bg-chart-3', label: 'Bounce Rate %' },
    ],
  },
};
