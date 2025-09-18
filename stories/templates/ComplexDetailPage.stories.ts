import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import ComplexDetailPage from '@/components/templates/ComplexDetailPage.vue';

const meta: Meta<typeof ComplexDetailPage> = {
  title: 'Templates/ComplexDetailPage',
  component: ComplexDetailPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'An advanced detail page component with sub-tables for managing complex relational data.',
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
    readonly: {
      description: 'Whether the form is read-only',
      control: { type: 'boolean' },
    },
    hasUnsavedChanges: {
      description: 'Whether there are unsaved changes',
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ComplexDetailPage>;

const sampleBreadcrumbs = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Projects', to: '/projects' },
  { label: 'Project Details', isCurrentPage: true },
];

const sampleStats = [
  { label: 'Team Members', value: 12, color: 'text-blue-600' },
  { label: 'Tasks', value: 45, color: 'text-green-600' },
  { label: 'Progress', value: '75%', color: 'text-purple-600' },
];

const sampleData = {
  projectName: 'Advanced Demo Project',
  projectDescription:
    'A complex project that demonstrates all features of the ComplexDetailPage component',
  projectManager: 'Anna Svensson',
  department: 'development',
  priority: 'high',
  budget: 250000,
  startDate: '2024-01-01',
  endDate: '2024-12-31',
  status: 'in-progress',
  completionPercentage: 65,
  teamSize: 8,
  lastUpdated: '2024-01-21',
  notes:
    'This project shows how ComplexDetailPage can handle large amounts of data and complex relationships between different objects.',
};

const mainFields = [
  { key: 'projectName', label: 'Project Name', type: 'text' },
  { key: 'projectDescription', label: 'Description', type: 'textarea' },
  { key: 'projectManager', label: 'Project Manager', type: 'text' },
  {
    key: 'department',
    label: 'Department',
    type: 'select',
    options: [
      { value: 'development', label: 'Development' },
      { value: 'design', label: 'Design' },
      { value: 'marketing', label: 'Marketing' },
    ],
  },
  { key: 'budget', label: 'Budget (SEK)', type: 'number' },
  { key: 'teamSize', label: 'Team Size', type: 'number' },
];

const sidebarFields = [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { value: 'planning', label: 'Planning' },
      { value: 'in-progress', label: 'In Progress' },
      { value: 'paused', label: 'Paused' },
      { value: 'completed', label: 'Completed' },
    ],
  },
  {
    key: 'priority',
    label: 'Priority',
    type: 'select',
    options: [
      { value: 'low', label: 'Low' },
      { value: 'medium', label: 'Medium' },
      { value: 'high', label: 'High' },
      { value: 'critical', label: 'Critical' },
    ],
  },
  { key: 'startDate', label: 'Start Date', type: 'date' },
  { key: 'endDate', label: 'End Date', type: 'date' },
  { key: 'completionPercentage', label: 'Completion (%)', type: 'number' },
  { key: 'lastUpdated', label: 'Last Updated', type: 'date' },
];

const subTables = [
  {
    key: 'team',
    title: 'Project Team',
    data: [
      {
        id: 1,
        name: 'Erik Andersson',
        role: 'Developer',
        email: 'erik@example.com',
        active: true,
      },
      {
        id: 2,
        name: 'Maria Johansson',
        role: 'Designer',
        email: 'maria@example.com',
        active: true,
      },
      {
        id: 3,
        name: 'Lars Pettersson',
        role: 'Tester',
        email: 'lars@example.com',
        active: false,
      },
    ],
    columns: [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'role', label: 'Role', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      {
        key: 'active',
        label: 'Active',
        type: 'badge' as const,
        badgeVariant: (value: boolean) => (value ? 'default' : 'secondary'),
      },
      {
        key: 'actions',
        label: 'Actions',
        type: 'actions' as const,
        width: '120px',
        align: 'right' as const,
      },
    ],
    allowAdd: true,
    allowEdit: true,
    allowDelete: true,
  },
  {
    key: 'tasks',
    title: 'Project Tasks',
    data: [
      {
        id: 1,
        title: 'Design UI',
        status: 'completed',
        assignee: 'Maria Johansson',
        dueDate: '2024-01-15',
      },
      {
        id: 2,
        title: 'Implement Backend',
        status: 'in-progress',
        assignee: 'Erik Andersson',
        dueDate: '2024-02-01',
      },
      {
        id: 3,
        title: 'Test Functionality',
        status: 'pending',
        assignee: 'Lars Pettersson',
        dueDate: '2024-02-15',
      },
    ],
    columns: [
      { key: 'title', label: 'Task', sortable: true },
      {
        key: 'status',
        label: 'Status',
        type: 'badge' as const,
        badgeVariant: (value: string) => {
          switch (value) {
            case 'completed':
              return 'default';
            case 'in-progress':
              return 'secondary';
            case 'pending':
              return 'outline';
            default:
              return 'secondary';
          }
        },
      },
      { key: 'assignee', label: 'Assigned To', sortable: true },
      { key: 'dueDate', label: 'Due Date', type: 'date' as const, sortable: true },
      {
        key: 'actions',
        label: 'Actions',
        type: 'actions' as const,
        width: '120px',
        align: 'right' as const,
      },
    ],
    allowAdd: true,
    allowEdit: true,
    allowDelete: true,
  },
];

export const Default: Story = {
  args: {
    title: 'Complex Project Page',
    description: 'Manage project details, team members, and tasks',
    breadcrumbs: sampleBreadcrumbs,
    showStats: true,
    stats: sampleStats,
    data: sampleData,
    mainFields,
    sidebarFields,
    subTables,
    readonly: false,
    hasUnsavedChanges: false,
  },
  render: args => ({
    components: { ComplexDetailPage },
    setup() {
      const data = ref({ ...args.data });
      const hasUnsavedChanges = ref(args.hasUnsavedChanges);

      const handleFieldChange = (key: string, value: any) => {
        data.value[key] = value;
        hasUnsavedChanges.value = true;
        console.log(`Field ${key} changed to:`, value);
      };

      const handleSave = () => {
        hasUnsavedChanges.value = false;
        console.log('Saving data:', data.value);
      };

      const handleDelete = () => {
        console.log('Delete clicked');
      };

      const handleBack = () => {
        console.log('Back clicked');
      };

      const handleDiscardChanges = () => {
        data.value = { ...args.data };
        hasUnsavedChanges.value = false;
        console.log('Changes discarded');
      };

      const handleAddSubItem = (tableKey: string) => {
        console.log('Add sub item to table:', tableKey);
      };

      const handleEditSubItem = (tableKey: string, item: any) => {
        console.log('Edit sub item from table:', tableKey, item);
      };

      const handleDeleteSubItem = (tableKey: string, item: any) => {
        console.log('Delete sub item from table:', tableKey, item);
      };

      const handleSubItemClick = (tableKey: string, item: any) => {
        console.log('Sub item clicked in table:', tableKey, item);
      };

      return {
        args: { ...args, data: data.value, hasUnsavedChanges: hasUnsavedChanges.value },
        handleFieldChange,
        handleSave,
        handleDelete,
        handleBack,
        handleDiscardChanges,
        handleAddSubItem,
        handleEditSubItem,
        handleDeleteSubItem,
        handleSubItemClick,
      };
    },
    template: `
      <ComplexDetailPage 
        :title="args.title"
        :description="args.description"
        :breadcrumbs="args.breadcrumbs"
        :showStats="args.showStats"
        :stats="args.stats"
        :data="args.data"
        :mainFields="args.mainFields"
        :sidebarFields="args.sidebarFields"
        :subTables="args.subTables"
        :readonly="args.readonly"
        :hasUnsavedChanges="args.hasUnsavedChanges"
        @field-change="handleFieldChange"
        @save="handleSave"
        @delete="handleDelete"
        @back="handleBack"
        @discard-changes="handleDiscardChanges"
        @add-sub-item="handleAddSubItem"
        @edit-sub-item="handleEditSubItem"
        @delete-sub-item="handleDeleteSubItem"
        @sub-item-click="handleSubItemClick"
      />
    `,
  }),
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    title: 'Complex Project (Read Only)',
    readonly: true,
    hasUnsavedChanges: false,
  },
  render: args => ({
    components: { ComplexDetailPage },
    setup() {
      const handleBack = () => {
        console.log('Back clicked');
      };

      const handleSubItemClick = (tableKey: string, item: any) => {
        console.log('Sub item clicked in table:', tableKey, item);
      };

      return { args, handleBack, handleSubItemClick };
    },
    template: `
      <ComplexDetailPage 
        :title="args.title"
        :description="args.description"
        :breadcrumbs="args.breadcrumbs"
        :showStats="args.showStats"
        :stats="args.stats"
        :data="args.data"
        :mainFields="args.mainFields"
        :sidebarFields="args.sidebarFields"
        :subTables="args.subTables"
        :readonly="args.readonly"
        :hasUnsavedChanges="args.hasUnsavedChanges"
        @back="handleBack"
        @sub-item-click="handleSubItemClick"
      />
    `,
  }),
};

export const WithUnsavedChanges: Story = {
  args: {
    ...Default.args,
    hasUnsavedChanges: true,
  },
  render: Default.render,
};

export const SingleSubTable: Story = {
  args: {
    ...Default.args,
    title: 'Project with Team Only',
    subTables: [subTables[0]], // Only the team table
  },
  render: Default.render,
};
