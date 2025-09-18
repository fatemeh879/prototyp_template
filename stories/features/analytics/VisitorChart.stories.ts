import type { Meta, StoryObj } from '@storybook/vue3';
import VisitorChart from '@/components/features/dashboard/VisitorChart.vue';

const meta: Meta<typeof VisitorChart> = {
  title: 'Features/Analytics/VisitorChart',
  component: VisitorChart,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'An interactive area chart displaying visitor data over time with period selection controls.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The chart title',
    },
    description: {
      control: 'text',
      description: 'Chart description text',
    },
  },
  args: {
    title: 'Total Visitors',
    description: 'Total for the last 3 months',
  },
};

export default meta;
type Story = StoryObj<typeof VisitorChart>;

export const Default: Story = {};

export const CustomTitle: Story = {
  args: {
    title: 'Website Traffic',
    description: 'Visitor analytics for the current period',
  },
};

export const Minimal: Story = {
  args: {
    title: 'Visitors',
    description: '',
  },
};
