import type { Meta, StoryObj } from '@storybook/vue3';
import { Settings } from 'lucide-vue-next';
import DataTableCard from '@/components/features/dashboard/DataTableCard.vue';
import type { TableColumn } from '@/types';

// Mock data and columns
const mockTableData = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'User',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'User',
    status: 'Inactive',
  },
];

const mockColumns: TableColumn<any>[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    width: '25%',
  },
  {
    key: 'email',
    label: 'Email',
    sortable: true,
    width: '30%',
  },
  {
    key: 'role',
    label: 'Role',
    sortable: true,
    width: '20%',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    type: 'badge',
    width: '15%',
    badgeVariant: (value: unknown) => {
      switch (value as string) {
        case 'Active':
          return 'default';
        case 'Inactive':
          return 'secondary';
        default:
          return 'outline';
      }
    },
  },
  {
    key: 'actions',
    label: '',
    sortable: false,
    type: 'actions',
    align: 'right',
    width: '10%',
  },
];

const mockRowActions = [
  {
    label: 'Edit',
    icon: Settings,
    onClick: (item: any) => console.log('Edit', item),
    variant: 'ghost' as const,
  },
];

const meta: Meta<typeof DataTableCard> = {
  title: 'Features/Analytics/DataTableCard',
  component: DataTableCard,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A data table card with tabs, allowing users to switch between different datasets and manage table content.',
      },
    },
  },
  argTypes: {
    tabs: {
      control: 'object',
      description: 'Array of tab data with associated table data and columns',
    },
    rowActions: {
      control: 'object',
      description: 'Array of actions available for each row',
    },
    showRowSelection: {
      control: 'boolean',
      description: 'Whether to show row selection checkboxes',
    },
  },
  args: {
    tabs: [
      {
        value: 'users',
        label: 'Users',
        count: 3,
        data: mockTableData,
        columns: mockColumns,
      },
      {
        value: 'admins',
        label: 'Admins',
        count: 1,
        data: mockTableData.filter(user => user.role === 'Admin'),
        columns: mockColumns,
      },
    ],
    rowActions: mockRowActions,
    showRowSelection: false,
  },
};

export default meta;
type Story = StoryObj<typeof DataTableCard>;

export const Default: Story = {};

export const WithRowSelection: Story = {
  args: {
    showRowSelection: true,
  },
};

export const MultipleTabs: Story = {
  args: {
    tabs: [
      {
        value: 'active',
        label: 'Active Users',
        count: 2,
        data: mockTableData.filter(user => user.status === 'Active'),
        columns: mockColumns,
      },
      {
        value: 'inactive',
        label: 'Inactive Users',
        count: 1,
        data: mockTableData.filter(user => user.status === 'Inactive'),
        columns: mockColumns,
      },
      {
        value: 'all',
        label: 'All Users',
        count: 3,
        data: mockTableData,
        columns: mockColumns,
      },
    ],
    showRowSelection: true,
  },
};

export const EmptyData: Story = {
  args: {
    tabs: [
      {
        value: 'empty',
        label: 'Empty Tab',
        count: 0,
        data: [],
        columns: mockColumns,
      },
    ],
  },
};
