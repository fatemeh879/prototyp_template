import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import { Edit, Plus, Trash2, User } from 'lucide-vue-next';
import ListPage from '@/components/templates/ListPage.vue';
import { Button } from '@/ui/button';

const meta: Meta<typeof ListPage> = {
  title: 'Templates/ListPage',
  component: ListPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A complete list page component with header, search, filters, data table, and pagination.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      description: 'Page title',
      control: { type: 'text' },
    },
    description: {
      description: 'Page description',
      control: { type: 'text' },
    },
    showStats: {
      description: 'Whether to show the stats section',
      control: { type: 'boolean' },
    },
    loading: {
      description: 'Whether the page is in loading state',
      control: { type: 'boolean' },
    },
    searchQuery: {
      description: 'Current search query',
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ListPage>;

const sampleBreadcrumbs = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Management', to: '/management' },
  { label: 'Users', isCurrentPage: true },
];

const sampleStats = [
  { label: 'Total', value: 156, color: 'text-blue-600' },
  { label: 'Active', value: 142, color: 'text-green-600' },
  { label: 'Pending', value: 8, color: 'text-orange-600' },
  { label: 'Inactive', value: 6, color: 'text-red-600' },
];

const sampleData = [
  {
    id: 1,
    name: 'John Doe',
    status: 'active',
    email: 'john@example.com',
    department: 'Engineering',
    role: 'Developer',
    created: '2024-01-15',
  },
  {
    id: 2,
    name: 'Jane Smith',
    status: 'active',
    email: 'jane@example.com',
    department: 'Design',
    role: 'Designer',
    created: '2024-01-12',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    status: 'inactive',
    email: 'bob@example.com',
    department: 'Marketing',
    role: 'Manager',
    created: '2024-01-08',
  },
  {
    id: 4,
    name: 'Alice Williams',
    status: 'active',
    email: 'alice@example.com',
    department: 'Sales',
    role: 'Representative',
    created: '2024-01-05',
  },
];

const sampleColumns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'department', label: 'Department', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status', sortable: true, type: 'custom' as const },
  { key: 'created', label: 'Created', sortable: true },
  { key: 'actions', label: 'Actions', type: 'actions' as const, width: '120px' },
];

const sampleAddActions = [
  {
    label: 'Add User',
    icon: Plus,
    onClick: () => console.log('Add user clicked'),
    variant: 'default',
  },
];

const sampleFilters = [
  {
    modelValue: 'all',
    placeholder: 'Status',
    options: [
      { key: 'all', label: 'All Status', value: 'all' },
      { key: 'active', label: 'Active', value: 'active' },
      { key: 'inactive', label: 'Inactive', value: 'inactive' },
    ],
    onChange: (value: string) => console.log('Status filter changed:', value),
  },
  {
    modelValue: 'all',
    placeholder: 'Department',
    options: [
      { key: 'all', label: 'All Departments', value: 'all' },
      { key: 'engineering', label: 'Engineering', value: 'engineering' },
      { key: 'design', label: 'Design', value: 'design' },
      { key: 'marketing', label: 'Marketing', value: 'marketing' },
      { key: 'sales', label: 'Sales', value: 'sales' },
    ],
    onChange: (value: string) => console.log('Department filter changed:', value),
  },
];

export const Default: Story = {
  args: {
    title: 'User Management',
    description: 'Manage users and their permissions',
    breadcrumbs: sampleBreadcrumbs,
    showStats: true,
    stats: sampleStats,
    searchQuery: '',
    searchPlaceholder: 'Search users...',
    addActions: sampleAddActions,
    filters: sampleFilters,
    data: sampleData,
    columns: sampleColumns,
    totalItems: sampleData.length,
    currentPage: 1,
    itemsPerPage: 10,
    loading: false,
  },
  render: args => ({
    components: { ListPage, Button, User, Edit, Trash2 },
    setup() {
      const searchQuery = ref(args.searchQuery);
      const currentFilters = ref({ status: 'all', department: 'all' });

      const handleSearchChange = (query: string) => {
        searchQuery.value = query;
        console.log('Search query changed:', query);
      };

      const handleFilterChange = (payload: { index: number; value: string }) => {
        const filterKey = payload.index === 0 ? 'status' : 'department';
        currentFilters.value[filterKey] = payload.value;
        console.log('Filter changed:', payload);
      };

      const handleRowClick = (row: any) => {
        console.log('Row clicked:', row);
      };

      return {
        args: { ...args, searchQuery: searchQuery.value },
        handleSearchChange,
        handleFilterChange,
        handleRowClick,
      };
    },
    template: `
      <ListPage 
        :title="args.title"
        :description="args.description"
        :breadcrumbs="args.breadcrumbs"
        :showStats="args.showStats"
        :stats="args.stats"
        :searchQuery="args.searchQuery"
        :searchPlaceholder="args.searchPlaceholder"
        :addActions="args.addActions"
        :filters="args.filters"
        :data="args.data"
        :columns="args.columns"
        :totalItems="args.totalItems"
        :currentPage="args.currentPage"
        :itemsPerPage="args.itemsPerPage"
        :loading="args.loading"
        @update:search-query="handleSearchChange"
        @filter-change="handleFilterChange"
        @row-click="handleRowClick"
      >
        <template #cell-status="{ row }">
          <span
            :class="[
              'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
              row.status === 'active'
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800',
            ]"
          >
            {{ row.status === 'active' ? 'Active' : 'Inactive' }}
          </span>
        </template>
        
        <template #row-actions="{ row }">
          <div class="flex items-center gap-0.5">
            <Button
              variant="ghost"
              size="sm"
              title="View user"
              class="h-6 w-6 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              @click="(event) => {
                event.stopPropagation();
                console.log('View user:', row);
              }"
            >
              <User class="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              title="Edit user"
              class="h-6 w-6 p-0 text-gray-600 hover:text-gray-700 hover:bg-gray-50"
              @click="(event) => {
                event.stopPropagation();
                console.log('Edit user:', row);
              }"
            >
              <Edit class="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              title="Delete user"
              class="h-6 w-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
              @click="(event) => {
                event.stopPropagation();
                console.log('Delete user:', row);
              }"
            >
              <Trash2 class="h-3.5 w-3.5" />
            </Button>
          </div>
        </template>
      </ListPage>
    `,
  }),
};

export const Loading: Story = {
  args: {
    ...Default.args,
    loading: true,
    data: [],
  },
  render: Default.render,
};

export const EmptyState: Story = {
  args: {
    ...Default.args,
    data: [],
    totalItems: 0,
  },
  render: Default.render,
};

export const WithoutStats: Story = {
  args: {
    ...Default.args,
    showStats: false,
    stats: [],
  },
  render: Default.render,
};

export const MinimalColumns: Story = {
  args: {
    ...Default.args,
    title: 'Simple User List',
    columns: [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'status', label: 'Status', type: 'custom' as const },
    ],
    filters: [],
    addActions: [],
  },
  render: Default.render,
};

export const LargeDataset: Story = {
  args: {
    ...Default.args,
    totalItems: 1247,
    currentPage: 5,
    itemsPerPage: 25,
    stats: [
      { label: 'Total', value: 1247, color: 'text-blue-600' },
      { label: 'Active', value: 1134, color: 'text-green-600' },
      { label: 'Pending', value: 78, color: 'text-orange-600' },
      { label: 'Inactive', value: 35, color: 'text-red-600' },
    ],
  },
  render: Default.render,
};
