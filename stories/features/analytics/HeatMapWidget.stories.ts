import type { Meta, StoryObj } from '@storybook/vue3';
import HeatMapWidget from '@/components/features/dashboard/HeatMapWidget.vue';

const meta: Meta<typeof HeatMapWidget> = {
  title: 'Features/Analytics/HeatMapWidget',
  component: HeatMapWidget,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A heat map widget displaying activity patterns across days and hours with different visualization types.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Widget title',
    },
    type: {
      control: 'select',
      options: ['activity', 'performance', 'usage'],
      description: 'Type of heat map visualization',
    },
  },
  args: {
    title: 'Activity Heat Map',
    type: 'activity',
  },
};

export default meta;
type Story = StoryObj<typeof HeatMapWidget>;

export const Default: Story = {};

export const Performance: Story = {
  args: {
    title: 'Performance Heat Map',
    type: 'performance',
  },
};

export const Usage: Story = {
  args: {
    title: 'Usage Heat Map',
    type: 'usage',
  },
};

export const CustomTitle: Story = {
  args: {
    title: 'Server Activity Monitor',
    type: 'activity',
  },
};
