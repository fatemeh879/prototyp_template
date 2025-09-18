import type { Meta, StoryObj } from '@storybook/vue3';
import { defineComponent, ref } from 'vue';
import ErrorBoundary from '@/components/common/ErrorBoundary.vue';
import { Button } from '@/ui/button';

const meta: Meta<typeof ErrorBoundary> = {
  title: 'Common/ErrorBoundary',
  component: ErrorBoundary,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'An error boundary component that catches and displays errors in a user-friendly way.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    fallbackComponent: {
      description: 'Type of fallback component to show when an error occurs',
      control: { type: 'text' },
    },
    showDetails: {
      description: 'Whether to show error details (for development)',
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ErrorBoundary>;

// Component that throws an error
const ErrorThrowingComponent = defineComponent({
  name: 'ErrorThrowingComponent',
  props: {
    shouldThrow: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    if (props.shouldThrow) {
      throw new Error('This is a test error thrown by ErrorThrowingComponent');
    }
    return {};
  },
  template: `
    <div class="p-4 bg-green-100 text-green-800 rounded-lg">
      ✅ This component is working fine!
    </div>
  `,
});

export const Default: Story = {
  args: {
    fallbackComponent: 'default',
    showDetails: false,
  },
  render: args => ({
    components: { ErrorBoundary, ErrorThrowingComponent, Button },
    setup() {
      const shouldThrow = ref(false);

      const triggerError = () => {
        shouldThrow.value = true;
      };

      const resetError = () => {
        shouldThrow.value = false;
      };

      return { args, shouldThrow, triggerError, resetError };
    },
    template: `
      <div class="space-y-4">
        <div class="flex gap-2">
          <Button @click="triggerError" variant="destructive">
            Trigger Error
          </Button>
          <Button @click="resetError" variant="outline">
            Reset
          </Button>
        </div>
        
        <ErrorBoundary v-bind="args">
          <ErrorThrowingComponent :shouldThrow="shouldThrow" />
        </ErrorBoundary>
      </div>
    `,
  }),
};

export const WithDetails: Story = {
  args: {
    fallbackComponent: 'default',
    showDetails: true,
  },
  render: Default.render,
};

export const CustomFallback: Story = {
  args: {
    fallbackComponent: 'custom',
    showDetails: false,
  },
  render: Default.render,
};

export const AlwaysError: Story = {
  args: {
    fallbackComponent: 'default',
    showDetails: false,
  },
  render: args => ({
    components: { ErrorBoundary, ErrorThrowingComponent },
    setup() {
      return { args };
    },
    template: `
      <ErrorBoundary v-bind="args">
        <ErrorThrowingComponent :shouldThrow="true" />
      </ErrorBoundary>
    `,
  }),
};

export const NestedErrorBoundaries: Story = {
  args: {
    fallbackComponent: 'default',
    showDetails: false,
  },
  render: args => ({
    components: { ErrorBoundary, ErrorThrowingComponent, Button },
    setup() {
      const outerError = ref(false);
      const innerError = ref(false);

      const triggerOuter = () => {
        outerError.value = true;
      };

      const triggerInner = () => {
        innerError.value = true;
      };

      const reset = () => {
        outerError.value = false;
        innerError.value = false;
      };

      return { args, outerError, innerError, triggerOuter, triggerInner, reset };
    },
    template: `
      <div class="space-y-4">
        <div class="flex gap-2">
          <Button @click="triggerOuter" variant="destructive" size="sm">
            Outer Error
          </Button>
          <Button @click="triggerInner" variant="destructive" size="sm">
            Inner Error
          </Button>
          <Button @click="reset" variant="outline" size="sm">
            Reset All
          </Button>
        </div>
        
        <ErrorBoundary fallbackComponent="default">
          <div class="p-4 border border-blue-200 rounded-lg">
            <h3 class="font-semibold mb-2">Outer Component</h3>
            <ErrorThrowingComponent :shouldThrow="outerError" />
            
            <div class="mt-4 p-3 border border-green-200 rounded">
              <h4 class="font-medium mb-2">Nested Component</h4>
              <ErrorBoundary fallbackComponent="default">
                <ErrorThrowingComponent :shouldThrow="innerError" />
              </ErrorBoundary>
            </div>
          </div>
        </ErrorBoundary>
      </div>
    `,
  }),
};
