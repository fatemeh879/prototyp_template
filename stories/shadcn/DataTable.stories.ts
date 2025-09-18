import type { Meta, StoryObj } from '@storybook/vue3';
import { Edit, Trash2, User } from 'lucide-vue-next';
import DataTable from '@/ui/datatable/DataTable.vue';
import { Button } from '@/ui/button';

const meta: Meta<typeof DataTable> = {
  title: 'Shadcn/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A flexible data table component with sorting, searching, and custom row actions.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    columns: {
      description: 'Array of column definitions',
      control: { type: 'object' },
    },
    data: {
      description: 'Array of row data',
      control: { type: 'object' },
    },
    searchFields: {
      description: 'Array of field names to include in search',
      control: { type: 'object' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof DataTable>;

const sampleColumns = [
  { key: 'name', label: 'Namn', sortable: true },
  { key: 'email', label: 'E-post', sortable: true },
  { key: 'phone', label: 'Telefon', sortable: true, class: 'hidden sm:table-cell' },
  {
    key: 'department',
    label: 'Avdelning',
    sortable: true,
    class: 'hidden md:table-cell',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    type: 'badge' as const,
    class: 'hidden lg:table-cell',
    badgeVariant: (value: unknown) => (value === 'active' ? 'default' : 'secondary'),
  },
  {
    key: 'lastLogin',
    label: 'Senast inloggad',
    sortable: true,
    class: 'hidden xl:table-cell',
    format: (value: string) => (value ? new Date(value).toLocaleDateString('sv-SE') : '-'),
  },
  { key: 'actions', label: 'Åtgärder', type: 'actions', width: '120px', align: 'right' },
];

const sampleData = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '070-123 45 67',
    department: 'IT',
    status: 'active',
    lastLogin: '2024-01-20T10:30:00Z',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '070-234 56 78',
    department: 'HR',
    status: 'active',
    lastLogin: '2024-01-19T14:15:00Z',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    phone: '070-345 67 89',
    department: 'Sales',
    status: 'inactive',
    lastLogin: '2024-01-10T09:00:00Z',
  },
  {
    id: 4,
    name: 'Alice Williams',
    email: 'alice@example.com',
    phone: '070-456 78 90',
    department: 'Marketing',
    status: 'active',
    lastLogin: '2024-01-21T16:45:00Z',
  },
  {
    id: 5,
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    phone: '070-567 89 01',
    department: 'Finance',
    status: 'active',
    lastLogin: '2024-01-18T11:20:00Z',
  },
];

export const Default: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    searchFields: ['name', 'email', 'phone', 'department'],
  },
  render: args => ({
    components: { DataTable, Button, User, Edit, Trash2 },
    setup() {
      const handleRowClick = (row: any) => {
        console.log('Row clicked:', row);
      };

      return { args, handleRowClick };
    },
    template: `
      <DataTable 
        :columns="args.columns"
        :data="args.data"
        :searchFields="args.searchFields"
        @row-click="handleRowClick"
      >
        <template #row-actions="{ row }">
          <div class="flex items-center gap-0.5">
            <Button
              variant="ghost"
              size="sm"
              title="Visa användare"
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
              title="Redigera"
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
              title="Radera"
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
      </DataTable>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { DataTable },
    setup() {
      const simpleData = sampleData.slice(0, 3);
      const simpleColumns = [
        { key: 'name', label: 'Name', sortable: true },
        { key: 'email', label: 'Email', sortable: true },
        {
          key: 'status',
          label: 'Status',
          sortable: true,
          type: 'badge',
          badgeVariant: (value: unknown) => (value === 'active' ? 'outline' : 'secondary'),
        },
      ];
      const emptyColumns = [
        { key: 'name', label: 'Name', sortable: true },
        { key: 'email', label: 'Email', sortable: true },
      ];

      return {
        simpleData,
        simpleColumns,
        emptyColumns,
      };
    },
    template: `
      <div class="space-y-8">
        <div>
          <h4 class="text-sm font-medium mb-3">Simple Table (no actions)</h4>
          <DataTable 
            :columns="simpleColumns"
            :data="simpleData"
            :searchFields="['name', 'email']"
          />
        </div>
        <div>
          <h4 class="text-sm font-medium mb-3">Empty State</h4>
          <DataTable 
            :columns="emptyColumns"
            :data="[]"
            :searchFields="['name', 'email']"
          />
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Different table configurations and states.',
      },
    },
  },
};
