import type { Meta, StoryObj } from '@storybook/vue3';
import WeatherTimeWidget from '@/components/features/dashboard/WeatherTimeWidget.vue';

const meta: Meta<typeof WeatherTimeWidget> = {
  title: 'Features/Analytics/WeatherTimeWidget',
  component: WeatherTimeWidget,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A widget displaying weather information and local times for multiple office locations with live time updates.',
      },
    },
  },
  argTypes: {},
  args: {},
};

export default meta;
type Story = StoryObj<typeof WeatherTimeWidget>;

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
