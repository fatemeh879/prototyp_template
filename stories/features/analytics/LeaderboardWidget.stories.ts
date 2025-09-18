import type { Meta, StoryObj } from '@storybook/vue3';
import LeaderboardWidget from '@/components/features/dashboard/LeaderboardWidget.vue';

const meta: Meta<typeof LeaderboardWidget> = {
  title: 'Features/Analytics/LeaderboardWidget',
  component: LeaderboardWidget,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A leaderboard widget displaying ranked performance data with avatars, trends, and progress indicators.',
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
      options: ['performance', 'sales', 'activity', 'custom'],
      description: 'Type of leaderboard data',
    },
    maxItems: {
      control: 'number',
      description: 'Maximum number of items to display',
    },
    showProgress: {
      control: 'boolean',
      description: 'Whether to show progress indicators',
    },
    showTrends: {
      control: 'boolean',
      description: 'Whether to show trend indicators',
    },
  },
  args: {
    title: 'Top Performers',
    type: 'performance',
    maxItems: 6,
    showProgress: true,
    showTrends: true,
  },
};

export default meta;
type Story = StoryObj<typeof LeaderboardWidget>;

export const Default: Story = {};

export const Sales: Story = {
  args: {
    title: 'Sales Leaders',
    type: 'sales',
    maxItems: 5,
    showProgress: true,
    showTrends: true,
  },
};

export const Activity: Story = {
  args: {
    title: 'Most Active Users',
    type: 'activity',
    maxItems: 8,
    showProgress: false,
    showTrends: true,
  },
};

export const Minimal: Story = {
  args: {
    title: 'Top 3',
    type: 'performance',
    maxItems: 3,
    showProgress: false,
    showTrends: false,
  },
};

export const WithProgress: Story = {
  args: {
    title: 'Goal Achievement',
    type: 'custom',
    maxItems: 6,
    showProgress: true,
    showTrends: false,
  },
};
