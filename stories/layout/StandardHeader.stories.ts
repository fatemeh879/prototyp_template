import type { Meta, StoryObj } from '@storybook/vue3';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import type { Stat, UIBreadcrumbItem } from '@/types';

const meta: Meta<typeof StandardHeader> = {
  title: 'Layout/StandardHeader',
  component: StandardHeader,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Standard page header with title, breadcrumbs, and statistics. Used across all pages in the application.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Main page title',
    },
    breadcrumbs: {
      control: 'object',
      description: 'Array of breadcrumb navigation items',
    },
    stats: {
      control: 'object',
      description: 'Array of statistics to display',
    },
    showBackButton: {
      control: 'boolean',
      description: 'Whether to show a back button',
    },
    showStats: {
      control: 'boolean',
      description: 'Whether to show statistics section',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleBreadcrumbs: UIBreadcrumbItem[] = [
  { label: 'Inställningar', to: '/settings' },
  { label: 'Användare', to: '/settings/users' },
  { label: 'Inloggningskonton', to: '/settings/users/login-accounts', isCurrentPage: true },
];

const sampleStats: Stat[] = [
  { label: 'Totalt antal användare', value: '42' },
  { label: 'Aktiva användare', value: '38', color: 'text-green-600' },
  { label: 'Låsta konton', value: '2', color: 'text-orange-600' },
  { label: 'Administratörer', value: '3', variant: 'secondary' },
];

export const Simple: Story = {
  args: {
    title: 'Användarhantering',
  },
};

export const WithBreadcrumbs: Story = {
  args: {
    title: 'Inloggningskonton',
    breadcrumbs: sampleBreadcrumbs,
  },
};

export const WithStats: Story = {
  args: {
    title: 'Inloggningskonton',
    breadcrumbs: sampleBreadcrumbs,
    showStats: true,
    stats: sampleStats,
  },
};

export const WithBackButton: Story = {
  args: {
    title: 'Redigera användare',
    breadcrumbs: [...sampleBreadcrumbs, { label: 'Lars Thomas', isCurrentPage: true }],
    showBackButton: true,
  },
};

export const LongTitle: Story = {
  args: {
    title: 'Hantera användarnas inloggningskonton och behörighetsgrupper',
    breadcrumbs: sampleBreadcrumbs,
    showStats: true,
    stats: sampleStats,
  },
};

export const MinimalBreadcrumbs: Story = {
  args: {
    title: 'Dashboard',
    breadcrumbs: [{ label: 'Dashboard', to: '/dashboard', isCurrentPage: true }],
  },
};

export const ComplexStats: Story = {
  args: {
    title: 'Systemöversikt',
    breadcrumbs: [
      { label: 'Hem', to: '/' },
      { label: 'System', to: '/system' },
      { label: 'Översikt', isCurrentPage: true },
    ],
    showStats: true,
    stats: [
      { label: 'Totalt antal användare', value: '1,234' },
      { label: 'Aktiva sessioner', value: '89', color: 'text-green-600' },
      { label: 'Väntande förfrågningar', value: '5', color: 'text-orange-600' },
      { label: 'Fel senaste timmen', value: '0', color: 'text-green-600' },
      { label: 'Systemstatus', value: 'Online', variant: 'default' },
      { label: 'Underhållsläge', value: 'Inaktivt', variant: 'outline' },
    ],
  },
};

export const NoClickableBreadcrumbs: Story = {
  args: {
    title: 'Läsvy',
    breadcrumbs: [
      { label: 'Inställningar' },
      { label: 'Användare' },
      { label: 'Detaljer', isCurrentPage: true },
    ],
  },
};

export const Interactive: Story = {
  render: args => ({
    components: { StandardHeader },
    setup() {
      return { args };
    },
    data() {
      return {
        currentTitle: 'Dashboard',
        currentStats: [
          { label: 'Besökare idag', value: '127' },
          { label: 'Nya användare', value: '8', color: 'text-green-600' },
        ],
        breadcrumbs: [
          { label: 'Hem', to: '/' },
          { label: 'Dashboard', isCurrentPage: true },
        ] as UIBreadcrumbItem[],
      };
    },
    methods: {
      updateHeader() {
        this.currentTitle = 'Uppdaterad sida';
        this.currentStats = [
          { label: 'Uppdateringar', value: '5' },
          { label: 'Status', value: 'Klar', color: 'text-green-600' },
        ];
        this.breadcrumbs = [
          { label: 'Hem', to: '/' },
          { label: 'System', to: '/system' },
          { label: 'Uppdateringar', isCurrentPage: true },
        ];
      },
    },
    template: `
      <div>
        <StandardHeader 
          :title="currentTitle" 
          :breadcrumbs="breadcrumbs"
          :stats="currentStats"
          show-stats
        />
        
        <div class="mt-6 p-4 bg-muted rounded-lg">
          <button 
            @click="updateHeader"
            class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Update Header
          </button>
          <p class="mt-2 text-sm text-muted-foreground">
            Click to see how the header updates dynamically
          </p>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive example showing how the header updates dynamically',
      },
    },
  },
};
