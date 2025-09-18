import type { Meta, StoryObj } from '@storybook/vue3';
import { Activity, DollarSign, TrendingUp, Users } from 'lucide-vue-next';
import MetricCard from '@/components/features/dashboard/MetricCard.vue';

const meta: Meta<typeof MetricCard> = {
  title: 'Features/Analytics/MetricCard',
  component: MetricCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A metric display card showing key performance indicators with trend information and change indicators.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The title of the metric',
    },
    value: {
      control: 'text',
      description: 'The main metric value to display',
    },
    change: {
      control: 'text',
      description: 'The change percentage or amount',
    },
    changeType: {
      control: 'select',
      options: ['positive', 'negative'],
      description: 'Whether the change is positive or negative',
    },
    description: {
      control: 'text',
      description: 'Description of the metric trend',
    },
    detail: {
      control: 'text',
      description: 'Additional detail about the metric',
    },
    icon: {
      control: false,
      description: 'Icon component to display',
    },
  },
  args: {
    title: 'Total Revenue',
    value: '$1,250.00',
    change: '+12.5%',
    changeType: 'positive',
    description: 'Trending up this month',
    detail: 'Visitors for the last 6 months',
    icon: DollarSign,
  },
};

export default meta;
type Story = StoryObj<typeof MetricCard>;

export const Default: Story = {};

export const Positive: Story = {
  args: {
    title: 'Active Accounts',
    value: '45,678',
    change: '+12.5%',
    changeType: 'positive',
    description: 'Strong user retention',
    detail: 'Engagement exceeds targets',
    icon: Activity,
  },
};

export const Negative: Story = {
  args: {
    title: 'New Customers',
    value: '1,234',
    change: '-20%',
    changeType: 'negative',
    description: 'Down 20% this period',
    detail: 'Acquisition needs attention',
    icon: Users,
  },
};

export const Growth: Story = {
  args: {
    title: 'Growth Rate',
    value: '4.5%',
    change: '+4.5%',
    changeType: 'positive',
    description: 'Steady performance increase',
    detail: 'Meets growth projections',
    icon: TrendingUp,
  },
};
