import type { Meta, StoryObj } from '@storybook/vue3';
import Toast from '@/components/common/Toast.vue';
import type { ToastData } from '@/types';
import { TOAST_DURATION } from '@/constants/ui';

const meta: Meta<typeof Toast> = {
  title: 'Common/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A flexible toast notification component with different types, actions, and duration controls.',
      },
    },
  },
  argTypes: {
    toast: {
      description: 'Toast configuration object',
    },
    paused: {
      control: 'boolean',
      description: 'Whether the toast progress is paused',
    },
  },
  args: {
    onClose: (id: string) => console.log('toast-closed', id),
    onMouseenter: () => console.log('mouse-entered'),
    onMouseleave: () => console.log('mouse-left'),
    onClick: () => console.log('toast-clicked'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const baseToast: ToastData = {
  id: '1',
  title: 'Notification',
  description: 'This is a sample notification message.',
  type: 'info',
  duration: TOAST_DURATION.DEFAULT,
  closable: true,
  persistent: false,
  timestamp: Date.now(),
  read: false,
};

export const Default: Story = {
  args: {
    toast: {
      ...baseToast,
      title: 'Success!',
      description: 'Your operation completed successfully.',
      type: 'success',
    },
  },
};

export const Types: Story = {
  render: () => ({
    components: { Toast },
    data() {
      return {
        toasts: [
          {
            id: 'success-demo',
            title: 'Success',
            description: 'Operation completed successfully',
            type: 'success',
            duration: 0,
            closable: true,
            persistent: true,
          },
          {
            id: 'error-demo',
            title: 'Error',
            description: 'Something went wrong',
            type: 'error',
            duration: 0,
            closable: true,
            persistent: true,
          },
          {
            id: 'warning-demo',
            title: 'Warning',
            description: 'This action cannot be undone',
            type: 'warning',
            duration: 0,
            closable: true,
            persistent: true,
          },
          {
            id: 'info-demo',
            title: 'Info',
            description: 'Useful information for you',
            type: 'info',
            duration: 0,
            closable: true,
            persistent: true,
          },
        ] as ToastData[],
      };
    },
    template: `
      <div class="space-y-4">
        <Toast
          v-for="toast in toasts"
          :key="toast.id"
          :toast="toast"
          @close="() => {}"
        />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'All toast types displayed together for comparison',
      },
    },
  },
};

export const WithActions: Story = {
  args: {
    toast: {
      ...baseToast,
      title: 'Delete Item',
      description: 'Are you sure you want to delete this item?',
      type: 'error',
      actions: [
        {
          label: 'Delete',
          action: () => console.log('delete-clicked'),
          style: 'destructive',
        },
        {
          label: 'Cancel',
          action: () => console.log('cancel-clicked'),
          style: 'secondary',
        },
      ],
    },
  },
};

export const Variants: Story = {
  render: () => ({
    components: { Toast },
    data() {
      return {
        toasts: [
          {
            id: 'title-only',
            title: 'Simple notification',
            type: 'success',
            duration: 0,
            persistent: true,
          },
          {
            id: 'persistent',
            title: 'Persistent Toast',
            description: 'This toast will not auto-dismiss',
            type: 'info',
            persistent: true,
            duration: 0,
          },
          {
            id: 'no-close',
            title: 'No Close Button',
            description: 'This toast cannot be manually closed',
            type: 'info',
            closable: false,
            persistent: true,
            duration: 0,
          },
        ] as ToastData[],
      };
    },
    template: `
      <div class="space-y-4">
        <Toast
          v-for="toast in toasts"
          :key="toast.id"
          :toast="toast"
          @close="() => {}"
        />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Different toast configurations and behaviors.',
      },
    },
  },
};
