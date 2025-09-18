import type { Meta, StoryObj } from '@storybook/vue3';
import NewsRSSWidget from '@/components/features/dashboard/NewsRSSWidget.vue';

const meta: Meta<typeof NewsRSSWidget> = {
  title: 'Features/Analytics/NewsRSSWidget',
  component: NewsRSSWidget,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A news RSS widget displaying the latest articles with refresh functionality and source filtering.',
      },
    },
  },
  argTypes: {},
  args: {},
};

export default meta;
type Story = StoryObj<typeof NewsRSSWidget>;

export const Default: Story = {};

export const InContainer: Story = {
  parameters: {
    layout: 'padded',
  },
  decorators: [
    () => ({
      template: '<div class="w-96"><story /></div>',
    }),
  ],
};
