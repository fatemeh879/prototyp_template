import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import UserDetail from '@/pages/UserDetail.vue';
import DetailPage from '@/components/templates/DetailPage.vue';

const meta: Meta<typeof UserDetail> = {
  title: 'Pages/UserDetail',
  component: UserDetail,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'User detail page for viewing and editing user information with form validation and change tracking.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UserDetail>;

const mockUserData = {
  name: 'Erik Andersson',
  email: 'erik.andersson@example.com',
  password: '',
  permissionGroup: 'Administrator',
};

export const Default: Story = {
  render: () => ({
    components: { UserDetail },
    template: `<UserDetail />`,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default user detail page with loaded user data.',
      },
    },
  },
};

export const LoadingState: Story = {
  render: () => ({
    components: { DetailPage },
    template: `
      <div class="w-full">
        <div class="flex items-center justify-center py-12">
          <div class="text-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
            <p class="text-muted-foreground">Laddar användarinformation...</p>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the loading state when user data is being fetched.',
      },
    },
  },
};

export const ErrorState: Story = {
  render: () => ({
    components: { DetailPage },
    setup() {
      const refreshUser = () => {
        console.log('Refresh user clicked');
      };
      return { refreshUser };
    },
    template: `
      <div class="w-full">
        <div class="flex items-center justify-center py-12">
          <div class="text-center">
            <p class="text-destructive mb-2">Ett fel uppstod vid laddning av användarinformation</p>
            <button 
              class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
              @click="refreshUser"
            >
              Försök igen
            </button>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the error state when user data fails to load.',
      },
    },
  },
};

export const NotFoundState: Story = {
  render: () => ({
    components: { DetailPage },
    setup() {
      const goBack = () => {
        console.log('Go back to users list');
      };
      return { goBack };
    },
    template: `
      <div class="w-full">
        <div class="flex items-center justify-center h-64">
          <div class="text-center">
            <h3 class="text-lg font-semibold text-muted-foreground">Användare hittades inte</h3>
            <p class="text-sm text-muted-foreground mt-2">Den begärda användaren kunde inte hittas.</p>
            <button 
              class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 mt-4"
              @click="goBack"
            >
              Tillbaka till användare
            </button>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the not found state when the requested user does not exist.',
      },
    },
  },
};

export const WithUnsavedChanges: Story = {
  render: () => ({
    components: { DetailPage },
    setup() {
      const data = ref({
        name: 'Erik Andersson (Modified)',
        email: 'erik.andersson.new@example.com',
        password: 'newpassword123',
        permissionGroup: 'Administrator',
      });

      const originalData = ref({
        name: 'Erik Andersson',
        email: 'erik.andersson@example.com',
        password: '',
        permissionGroup: 'Administrator',
      });

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Inloggningskonton', to: '/settings/login-accounts' },
        { label: 'Användardetaljer', isCurrentPage: true },
      ];

      const handleFieldChange = (key: string, value: unknown) => {
        data.value[key] = value;
        console.log(`Field ${key} changed to:`, value);
      };

      const handleSave = () => {
        console.log('Save changes:', data.value);
      };

      const handleDiscard = () => {
        data.value = { ...originalData.value };
        console.log('Changes discarded');
      };

      const handleBack = () => {
        console.log('Back clicked');
      };

      return {
        data,
        originalData,
        breadcrumbs,
        handleFieldChange,
        handleSave,
        handleDiscard,
        handleBack,
      };
    },
    template: `
      <DetailPage
        title="Erik Andersson"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :main-fields="[
          { key: 'name', label: 'Namn', type: 'text', value: data.name },
          { key: 'email', label: 'E-post', type: 'text', value: data.email },
          { key: 'password', label: 'Lösenord', type: 'password', value: data.password },
          { key: 'permissionGroup', label: 'Behörighetsgrupp', type: 'text', value: data.permissionGroup, readonly: true },
        ]"
        :description-sections="[]"
        :show-stats="false"
        :has-unsaved-changes="true"
        :original-data="originalData"
        @field-change="handleFieldChange"
        @save="handleSave"
        @discard-changes="handleDiscard"
        @back="handleBack"
      />
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows the user detail page with unsaved changes, displaying save and discard buttons.',
      },
    },
  },
};

export const MyAccount: Story = {
  render: () => ({
    components: { DetailPage },
    setup() {
      const data = ref({
        name: 'Maria Svensson',
        email: 'maria.svensson@company.com',
        password: '',
        permissionGroup: 'Moderator',
      });

      const originalData = ref({ ...data.value });

      const breadcrumbs = [
        { label: 'Start', to: '/home' },
        { label: 'Mitt konto', to: '/settings/my-account', isCurrentPage: true },
      ];

      const handleFieldChange = (key: string, value: unknown) => {
        data.value[key] = value;
        console.log(`Field ${key} changed to:`, value);
      };

      const handleSave = () => {
        console.log('Save my account changes:', data.value);
      };

      const handleDiscard = () => {
        data.value = { ...originalData.value };
        console.log('My account changes discarded');
      };

      const handleBack = () => {
        console.log('Back to home');
      };

      return {
        data,
        originalData,
        breadcrumbs,
        handleFieldChange,
        handleSave,
        handleDiscard,
        handleBack,
      };
    },
    template: `
      <DetailPage
        title="Maria Svensson"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :main-fields="[
          { key: 'name', label: 'Namn', type: 'text', value: data.name },
          { key: 'email', label: 'E-post', type: 'text', value: data.email },
          { key: 'password', label: 'Lösenord', type: 'password', value: data.password },
          { key: 'permissionGroup', label: 'Behörighetsgrupp', type: 'text', value: data.permissionGroup, readonly: true },
        ]"
        :description-sections="[]"
        :show-stats="false"
        :has-unsaved-changes="false"
        :original-data="originalData"
        @field-change="handleFieldChange"
        @save="handleSave"
        @discard-changes="handleDiscard"
        @back="handleBack"
      />
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the "My Account" view where users can edit their own profile information.',
      },
    },
  },
};

export const ReadOnlyMode: Story = {
  render: () => ({
    components: { DetailPage },
    setup() {
      const data = ref({
        name: 'Lars Pettersson',
        email: 'lars.pettersson@example.com',
        password: '',
        permissionGroup: 'Användare',
      });

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Inloggningskonton', to: '/settings/login-accounts' },
        { label: 'Användardetaljer', isCurrentPage: true },
      ];

      const handleBack = () => {
        console.log('Back clicked');
      };

      return {
        data,
        breadcrumbs,
        handleBack,
      };
    },
    template: `
      <DetailPage
        title="Lars Pettersson"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :main-fields="[
          { key: 'name', label: 'Namn', type: 'text', value: data.name, readonly: true },
          { key: 'email', label: 'E-post', type: 'text', value: data.email, readonly: true },
          { key: 'permissionGroup', label: 'Behörighetsgrupp', type: 'text', value: data.permissionGroup, readonly: true },
        ]"
        :description-sections="[]"
        :show-stats="false"
        :has-unsaved-changes="false"
        readonly
        @back="handleBack"
      />
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the user detail page in read-only mode where no editing is allowed.',
      },
    },
  },
};

export const MobileView: Story = {
  render: () => ({
    components: { UserDetail },
    template: `<UserDetail />`,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Shows how the user detail page adapts to mobile screen sizes.',
      },
    },
  },
};
