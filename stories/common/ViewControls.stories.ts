import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import { Download, Plus, Settings, Upload } from 'lucide-vue-next';
import ViewControls from '@/components/common/ViewControls.vue';

const meta: Meta<typeof ViewControls> = {
  title: 'Common/ViewControls',
  component: ViewControls,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A comprehensive controls component with add actions, filters, search, and additional actions.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    addActions: {
      description: 'Array of primary action buttons',
      control: { type: 'object' },
    },
    additionalActions: {
      description: 'Array of secondary action buttons',
      control: { type: 'object' },
    },
    filters: {
      description: 'Array of filter dropdown configurations',
      control: { type: 'object' },
    },
    searchQuery: {
      description: 'Current search query value',
      control: { type: 'text' },
    },
    searchPlaceholder: {
      description: 'Placeholder text for search input',
      control: { type: 'text' },
    },
    showSearch: {
      description: 'Whether to show the search input',
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ViewControls>;

const sampleAddActions = [
  {
    label: 'Lägg till komponent',
    icon: Plus,
    onClick: () => console.log('Add component clicked'),
    variant: 'default',
  },
  {
    label: 'Importera',
    icon: Upload,
    onClick: () => console.log('Import clicked'),
    variant: 'default',
    class: 'bg-primary hover:bg-primary/90 text-primary-foreground',
  },
];

const sampleAdditionalActions = [
  {
    label: 'Exportera',
    icon: Download,
    onClick: () => console.log('Export clicked'),
    variant: 'outline',
  },
  {
    label: 'Inställningar',
    icon: Settings,
    onClick: () => console.log('Settings clicked'),
    variant: 'outline',
  },
];

const sampleFilters = [
  {
    modelValue: 'all',
    placeholder: 'Status',
    options: [
      { key: 'all', label: 'Alla status', value: 'all' },
      { key: 'active', label: 'Aktiva', value: 'active' },
      { key: 'inactive', label: 'Inaktiva', value: 'inactive' },
    ],
    onChange: (value: string) => console.log('Status filter changed:', value),
  },
  {
    modelValue: 'all',
    placeholder: 'Typ',
    options: [
      { key: 'all', label: 'Alla typer', value: 'all' },
      { key: 'component', label: 'Komponenter', value: 'component' },
      { key: 'page', label: 'Sidor', value: 'page' },
      { key: 'layout', label: 'Layout', value: 'layout' },
    ],
    onChange: (value: string) => console.log('Type filter changed:', value),
  },
];

export const Default: Story = {
  args: {
    addActions: sampleAddActions,
    additionalActions: sampleAdditionalActions,
    filters: sampleFilters,
    searchQuery: '',
    searchPlaceholder: 'Sök komponenter...',
    showSearch: true,
  },
  render: args => ({
    components: { ViewControls },
    setup() {
      const searchQuery = ref(args.searchQuery || '');

      const handleSearchChange = (query: string) => {
        searchQuery.value = query;
        console.log('Search query changed:', query);
      };

      const handleFilterChange = (payload: { index: number; value: string; filter: any }) => {
        console.log('Filter changed:', payload);
      };

      return {
        args: { ...args, searchQuery: searchQuery.value },
        handleSearchChange,
        handleFilterChange,
      };
    },
    template: `
      <ViewControls 
        :addActions="args.addActions"
        :additionalActions="args.additionalActions"
        :filters="args.filters"
        :searchQuery="args.searchQuery"
        :searchPlaceholder="args.searchPlaceholder"
        :showSearch="args.showSearch"
        @update:search-query="handleSearchChange"
        @filter-change="handleFilterChange"
      />
    `,
  }),
};

export const Configurations: Story = {
  render: () => ({
    components: { ViewControls, Plus, Download },
    template: `
      <div class="space-y-8">
        <div>
          <h4 class="text-sm font-medium mb-3">Minimal (add action only)</h4>
          <ViewControls 
            :addActions="[{
              label: 'Add Item',
              icon: Plus,
              onClick: () => console.log('Add clicked'),
              variant: 'default'
            }]"
          />
        </div>
        
        <div>
          <h4 class="text-sm font-medium mb-3">Search only</h4>
          <ViewControls 
            :showSearch="true"
            searchPlaceholder="Search users..."
          />
        </div>
        
        <div>
          <h4 class="text-sm font-medium mb-3">With filters</h4>
          <ViewControls 
            :filters="[{
              modelValue: 'all',
              placeholder: 'Status',
              options: [
                { key: 'all', label: 'All', value: 'all' },
                { key: 'active', label: 'Active', value: 'active' },
                { key: 'inactive', label: 'Inactive', value: 'inactive' }
              ],
              onChange: (value) => console.log('Filter:', value)
            }]"
          />
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Different ViewControls configurations for various use cases.',
      },
    },
  },
};
