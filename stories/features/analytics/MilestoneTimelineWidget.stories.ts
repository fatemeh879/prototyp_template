import type { Meta, StoryObj } from '@storybook/vue3';
import MilestoneTimelineWidget from '@/components/features/dashboard/MilestoneTimelineWidget.vue';

const meta: Meta<typeof MilestoneTimelineWidget> = {
  title: 'Features/Analytics/MilestoneTimelineWidget',
  component: MilestoneTimelineWidget,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A milestone timeline widget displaying project milestones with progress tracking and assignee information.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Widget title',
    },
    showProgress: {
      control: 'boolean',
      description: 'Whether to show progress indicators',
    },
    maxItems: {
      control: 'number',
      description: 'Maximum number of milestones to display',
    },
  },
  args: {
    title: 'Project Timeline',
    showProgress: true,
    maxItems: 6,
  },
};

export default meta;
type Story = StoryObj<typeof MilestoneTimelineWidget>;

export const Default: Story = {};

export const WithoutProgress: Story = {
  args: {
    title: 'Project Deadlines',
    showProgress: false,
    maxItems: 6,
  },
};

export const LimitedItems: Story = {
  args: {
    title: 'Current Milestones',
    showProgress: true,
    maxItems: 3,
  },
};

export const ReleaseTimeline: Story = {
  args: {
    title: 'Release Schedule',
    showProgress: true,
    maxItems: 8,
  },
};

export const Compact: Story = {
  args: {
    title: 'Next Steps',
    showProgress: false,
    maxItems: 4,
  },
};
