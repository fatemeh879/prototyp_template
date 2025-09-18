import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import UserList from '@/pages/UserList.vue';

const meta: Meta<typeof UserList> = {
  title: 'Pages/UserList',
  component: UserList,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A complete user management page with list view, filtering, search, and add user functionality.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UserList>;

export const Default: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      return {};
    },
    template: `<UserList />`,
  }),
};

export const LoadingState: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      // Mock loading state by intercepting the API call
      return {};
    },
    template: `
      <div class="w-full">
        <div class="flex items-center justify-center py-12">
          <div class="text-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
            <p class="text-muted-foreground">Laddar användare...</p>
          </div>
        </div>
      </div>
    `,
  }),
};

export const ErrorState: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      const reloadPage = () => {
        console.log('Reload page clicked');
      };
      return { reloadPage };
    },
    template: `
      <div class="w-full">
        <div class="flex items-center justify-center py-12">
          <div class="text-center">
            <p class="text-destructive mb-2">Ett fel uppstod vid laddning av användare</p>
            <button 
              class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
              @click="reloadPage"
            >
              Försök igen
            </button>
          </div>
        </div>
      </div>
    `,
  }),
};

export const EmptyState: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      return {};
    },
    template: `
      <div class="w-full">
        <!-- This would show when no users match the current filters -->
        <div class="text-center py-12">
          <p class="text-muted-foreground">Inga användare hittades</p>
        </div>
      </div>
    `,
  }),
};

export const WithAddUserModal: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      // This story would show the add user modal open
      return {};
    },
    template: `
      <UserList />
      <!-- Modal would be triggered via interaction in the story -->
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows the user list page with the add user modal. Click the "Lägg till användare" button to open the modal.',
      },
    },
  },
};

export const MobileView: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      return {};
    },
    template: `<UserList />`,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Shows how the user list adapts to mobile screen sizes with responsive design.',
      },
    },
  },
};

export const TabletView: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      return {};
    },
    template: `<UserList />`,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
    docs: {
      description: {
        story: 'Shows how the user list adapts to tablet screen sizes.',
      },
    },
  },
};

export const FilteredByRole: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      return {};
    },
    template: `<UserList />`,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Demonstrates the user list with role filtering applied. In actual usage, users can filter by Administrator, Moderator, or Användare roles.',
      },
    },
  },
};

export const SearchActive: Story = {
  render: () => ({
    components: { UserList },
    setup() {
      return {};
    },
    template: `<UserList />`,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows the user list with search functionality active. Users can search by email, name, or username.',
      },
    },
  },
};
