import type { Meta, StoryObj } from '@storybook/vue3';
import PasswordChangeDialog from '@/components/features/users/PasswordChangeDialog.vue';
import type { User } from '@/types/entities';

const meta: Meta<typeof PasswordChangeDialog> = {
  title: 'Features/User/PasswordChangeDialog',
  component: PasswordChangeDialog,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A dialog component for changing user passwords with validation and show/hide password functionality.',
      },
    },
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Whether the dialog is open',
    },
    user: {
      control: 'object',
      description: 'User object containing user information',
    },
  },
  args: {
    onSave: (userId: string, newPassword: string) =>
      console.log('Password save:', { userId, newPassword }),
    'onUpdate:open': (open: boolean) => console.log('Dialog open changed:', open),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleUser: User = {
  id: 1,
  name: 'Lars Thomas',
  email: 'lars.thomas@example.com',
  password: 'hidden',
  permissionID: 1,
  permissionGroup: {
    id: 1,
    name: 'Administrator',
    administreraInloggningskonton: true,
    hanteraAnvandare: true,
    laddaUppOchRedigera: true,
    visaOchLaddaNer: true,
    lasaPubliceradeNyheter: true,
    publiceranyheter: true,
    administreraKategorier: true,
    redigeraVerksamheter: true,
    skapaVerksamheter: true,
  },
};

export const Closed: Story = {
  args: {
    open: false,
    user: sampleUser,
  },
};

export const Open: Story = {
  args: {
    open: true,
    user: sampleUser,
  },
};

export const WithDifferentUser: Story = {
  args: {
    open: true,
    user: {
      ...sampleUser,
      id: 2,
      name: 'Anna Andersson',
      email: 'anna.andersson@example.com',
    },
  },
};

export const NoUser: Story = {
  args: {
    open: true,
    user: null,
  },
};

export const Interactive: Story = {
  render: args => ({
    components: { PasswordChangeDialog },
    setup() {
      return { args };
    },
    data() {
      return {
        isOpen: false,
        currentUser: sampleUser,
      };
    },
    methods: {
      openDialog() {
        this.isOpen = true;
      },
      closeDialog() {
        this.isOpen = false;
      },
      handleSave(userId: string, newPassword: string) {
        console.log('Saving password for user:', userId, 'New password:', newPassword);
        this.isOpen = false;
      },
    },
    template: `
      <div>
        <button 
          @click="openDialog"
          class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Change Password
        </button>
        
        <PasswordChangeDialog
          v-model:open="isOpen"
          :user="currentUser"
          @save="handleSave"
        />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example with a button to open the dialog',
      },
    },
  },
};
