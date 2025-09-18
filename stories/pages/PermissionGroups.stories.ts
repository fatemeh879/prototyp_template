import type { Meta, StoryObj } from '@storybook/vue3';
import PermissionGroups from '@/pages/PermissionGroups.vue';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import ViewControls from '@/components/common/ViewControls.vue';
import DataTable from '@/ui/datatable/DataTable.vue';

const meta: Meta<typeof PermissionGroups> = {
  title: 'Pages/PermissionGroups',
  component: PermissionGroups,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Permission groups management page for creating and managing user roles and permissions.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PermissionGroups>;

const mockPermissionGroups = [
  { id: 1, name: 'Administrator' },
  { id: 2, name: 'Moderator' },
  { id: 3, name: 'Användare' },
  { id: 4, name: 'Gäst' },
  { id: 5, name: 'Projektledare' },
];

export const Default: Story = {
  render: () => ({
    components: { PermissionGroups },
    template: `<PermissionGroups />`,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default permission groups page with loaded permission group data.',
      },
    },
  },
};

export const LoadingState: Story = {
  render: () => ({
    components: { StandardHeader, DataTable },
    setup() {
      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', isCurrentPage: true },
      ];

      const stats = [
        { label: 'Totalt antal grupper', value: '0' },
        { label: 'Systemgrupper', value: '0' },
        { label: 'Anpassade grupper', value: '0' },
        { label: 'Totalt antal användare', value: '0' },
      ];

      return { breadcrumbs, stats };
    },
    template: `
      <div class="w-full">
        <StandardHeader
          title="Behörighetsgrupper"
          :breadcrumbs="breadcrumbs"
          description="Hantera användarroller och behörigheter i systemet"
          show-stats
          :stats="stats"
        />
        
        <div class="flex items-center justify-center py-12">
          <div class="text-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
            <p class="text-muted-foreground">Laddar behörighetsgrupper...</p>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the loading state when permission group data is being fetched.',
      },
    },
  },
};

export const ErrorState: Story = {
  render: () => ({
    components: { StandardHeader },
    setup() {
      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', isCurrentPage: true },
      ];

      const stats = [
        { label: 'Totalt antal grupper', value: '0' },
        { label: 'Systemgrupper', value: '0' },
        { label: 'Anpassade grupper', value: '0' },
        { label: 'Totalt antal användare', value: '0' },
      ];

      const reloadPage = () => {
        console.log('Reload page clicked');
      };

      return { breadcrumbs, stats, reloadPage };
    },
    template: `
      <div class="w-full">
        <StandardHeader
          title="Behörighetsgrupper"
          :breadcrumbs="breadcrumbs"
          description="Hantera användarroller och behörigheter i systemet"
          show-stats
          :stats="stats"
        />
        
        <div class="flex items-center justify-center py-12">
          <div class="text-center">
            <p class="text-destructive mb-2">Ett fel uppstod vid laddning av behörighetsgrupper</p>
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
  parameters: {
    docs: {
      description: {
        story: 'Shows the error state when permission group data fails to load.',
      },
    },
  },
};

export const WithData: Story = {
  render: () => ({
    components: { StandardHeader, ViewControls, DataTable },
    setup() {
      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', isCurrentPage: true },
      ];

      const stats = [
        { label: 'Totalt antal grupper', value: '5' },
        { label: 'Systemgrupper', value: '1' },
        { label: 'Anpassade grupper', value: '4' },
        { label: 'Totalt antal användare', value: '6' },
      ];

      const columns = [
        {
          key: 'name',
          label: 'Gruppnamn',
          sortable: true,
        },
      ];

      const actionButtons = [
        {
          label: 'Skapa grupp',
          icon: 'Plus',
          action: () => console.log('Create group clicked'),
          onClick: () => console.log('Create group clicked'),
          class: 'text-xs h-8',
        },
      ];

      const viewGroupDetails = (group: Record<string, unknown>) => {
        console.log('View group details:', group);
      };

      return {
        breadcrumbs,
        stats,
        columns,
        actionButtons,
        viewGroupDetails,
        mockPermissionGroups,
      };
    },
    template: `
      <div class="w-full">
        <StandardHeader
          title="Behörighetsgrupper"
          :breadcrumbs="breadcrumbs"
          description="Hantera användarroller och behörigheter i systemet"
          show-stats
          :stats="stats"
        />
        
        <DataTable
          :data="mockPermissionGroups"
          :columns="columns"
          :search-fields="['name']"
          :on-row-click="viewGroupDetails"
        >
          <template #filters>
            <ViewControls :action-buttons="actionButtons" :show-search="false" />
          </template>
        </DataTable>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the permission groups page with actual data loaded and interactive features.',
      },
    },
  },
};

export const EmptyState: Story = {
  render: () => ({
    components: { StandardHeader, ViewControls, DataTable },
    setup() {
      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', isCurrentPage: true },
      ];

      const stats = [
        { label: 'Totalt antal grupper', value: '0' },
        { label: 'Systemgrupper', value: '0' },
        { label: 'Anpassade grupper', value: '0' },
        { label: 'Totalt antal användare', value: '0' },
      ];

      const columns = [
        {
          key: 'name',
          label: 'Gruppnamn',
          sortable: true,
        },
      ];

      const actionButtons = [
        {
          label: 'Skapa grupp',
          icon: 'Plus',
          action: () => console.log('Create first group clicked'),
          onClick: () => console.log('Create first group clicked'),
          class: 'text-xs h-8',
        },
      ];

      return {
        breadcrumbs,
        stats,
        columns,
        actionButtons,
      };
    },
    template: `
      <div class="w-full">
        <StandardHeader
          title="Behörighetsgrupper"
          :breadcrumbs="breadcrumbs"
          description="Hantera användarroller och behörigheter i systemet"
          show-stats
          :stats="stats"
        />
        
        <DataTable
          :data="[]"
          :columns="columns"
          :search-fields="['name']"
        >
          <template #filters>
            <ViewControls :action-buttons="actionButtons" :show-search="false" />
          </template>
        </DataTable>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows the permission groups page when no groups exist yet, encouraging users to create their first group.',
      },
    },
  },
};

export const MinimalGroups: Story = {
  render: () => ({
    components: { StandardHeader, ViewControls, DataTable },
    setup() {
      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', isCurrentPage: true },
      ];

      const stats = [
        { label: 'Totalt antal grupper', value: '2' },
        { label: 'Systemgrupper', value: '1' },
        { label: 'Anpassade grupper', value: '1' },
        { label: 'Totalt antal användare', value: '3' },
      ];

      const columns = [
        {
          key: 'name',
          label: 'Gruppnamn',
          sortable: true,
        },
      ];

      const actionButtons = [
        {
          label: 'Skapa grupp',
          icon: 'Plus',
          action: () => console.log('Create group clicked'),
          onClick: () => console.log('Create group clicked'),
          class: 'text-xs h-8',
        },
      ];

      const minimalGroups = [
        { id: 1, name: 'Administrator' },
        { id: 2, name: 'Användare' },
      ];

      const viewGroupDetails = (group: Record<string, unknown>) => {
        console.log('View group details:', group);
      };

      return {
        breadcrumbs,
        stats,
        columns,
        actionButtons,
        minimalGroups,
        viewGroupDetails,
      };
    },
    template: `
      <div class="w-full">
        <StandardHeader
          title="Behörighetsgrupper"
          :breadcrumbs="breadcrumbs"
          description="Hantera användarroller och behörigheter i systemet"
          show-stats
          :stats="stats"
        />
        
        <DataTable
          :data="minimalGroups"
          :columns="columns"
          :search-fields="['name']"
          :on-row-click="viewGroupDetails"
        >
          <template #filters>
            <ViewControls :action-buttons="actionButtons" :show-search="false" />
          </template>
        </DataTable>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows a minimal permission groups setup with just basic Administrator and User roles.',
      },
    },
  },
};

export const MobileView: Story = {
  render: () => ({
    components: { PermissionGroups },
    template: `<PermissionGroups />`,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Shows how the permission groups page adapts to mobile screen sizes.',
      },
    },
  },
};
