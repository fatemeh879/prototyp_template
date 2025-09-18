import type { Meta, StoryObj } from '@storybook/vue3-vite';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const meta: Meta<typeof LoadingSpinner> = {
  title: 'Common/LoadingSpinner',
  component: LoadingSpinner,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A customizable loading spinner component with different sizes, variants, and full-screen overlay option.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the spinner',
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'muted'],
      description: 'Color variant of the spinner',
    },
    text: {
      control: 'text',
      description: 'Optional text to display below the spinner',
    },
    fullScreen: {
      control: 'boolean',
      description: 'Whether to show as full-screen overlay',
    },
    message: {
      control: 'text',
      description: 'Loading message (currently not used in template)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const Sizes: Story = {
  render: () => ({
    components: { LoadingSpinner },
    template: `
      <div class="flex gap-8 items-center">
        <div class="flex flex-col items-center gap-2">
          <LoadingSpinner size="sm" />
          <span class="text-sm text-muted-foreground">Small</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <LoadingSpinner size="md" />
          <span class="text-sm text-muted-foreground">Medium</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <LoadingSpinner size="lg" />
          <span class="text-sm text-muted-foreground">Large</span>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'All available sizes displayed together',
      },
    },
  },
};

export const Variants: Story = {
  render: () => ({
    components: { LoadingSpinner },
    template: `
      <div class="flex gap-8 items-center">
        <div class="flex flex-col items-center gap-2">
          <LoadingSpinner variant="primary" />
          <span class="text-sm text-muted-foreground">Primary</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <LoadingSpinner variant="secondary" />
          <span class="text-sm text-muted-foreground">Secondary</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <LoadingSpinner variant="muted" />
          <span class="text-sm text-muted-foreground">Muted</span>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'All available variants displayed together',
      },
    },
  },
};

export const WithText: Story = {
  render: () => ({
    components: { LoadingSpinner },
    template: `
      <div class="space-y-6">
        <LoadingSpinner text="Loading data..." />
        <LoadingSpinner variant="secondary" text="Processing..." />
        <LoadingSpinner size="lg" text="Please wait..." />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Spinners with text labels for different contexts.',
      },
    },
  },
};

// Note: FullScreen story would cover the entire viewport
export const FullScreen: Story = {
  args: {
    fullScreen: true,
    text: 'Loading application...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Full-screen overlay spinner (covers entire viewport)',
      },
    },
  },
};
