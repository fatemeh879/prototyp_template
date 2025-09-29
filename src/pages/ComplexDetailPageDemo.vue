<template>
  <div>
    <ComplexDetailPage
      :title="pageTitle"
      :data="formData"
      :breadcrumbs="breadcrumbs"
      :show-stats="true"
      :stats="stats"
      :main-fields="mainFields"
      :sidebar-fields="sidebarFields"
      :sub-tables="subTables"
      description-title="Project Description"
      :description-sections="descriptionSections"
      :readonly="readonly"
      :has-unsaved-changes="hasUnsavedChanges"
      :original-data="originalData"
      @save="handleSave"
      @delete="handleDelete"
      @back="handleBack"
      @discard-changes="handleDiscardChanges"
      @field-change="handleFieldChange"
      @add-sub-item="handleAddSubItem"
      @edit-sub-item="handleEditSubItem"
      @delete-sub-item="handleDeleteSubItem"
      @sub-item-click="handleSubItemClick"
      @changes-detected="handleChangesDetected"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Calendar, CheckSquare, FileText, Users } from 'lucide-vue-next';
import ComplexDetailPage from '@/components/templates/ComplexDetailPage.vue';
import { useToast } from '@/composables/useToast';

const router = useRouter();
const { success: toastSuccess, error: toastError } = useToast();

// Page state
const readonly = ref(false);
const hasUnsavedChanges = ref(false);

// Sample data for demonstration
const originalData = ref({
  projectName: 'E-commerce Platform Redesign',
  customerName: 'Acme Corporation',
  projectManager: 'Anna Andersson',
  status: 'in-progress',
  startDate: '2024-01-15',
  endDate: '2024-06-30',
  budget: 150000,
  description:
    'Complete redesign of the existing e-commerce platform with modern UI/UX and improved performance.',
  priority: 'high',
  category: 'web-development',
});

const formData = ref({ ...originalData.value });

// Page configuration
const pageTitle = computed(() => `Project: ${formData.value.projectName}`);

const breadcrumbs = [
  { label: 'Home', to: '/home' },
  { label: 'Development', to: '/page-builder' },
  { label: 'Complex Detail Demo', to: '/page-builder', isCurrentPage: true },
];

const stats = [
  {
    label: 'Total Tasks',
    value: '24',
    change: '+3',
    changeType: 'positive' as const,
    icon: CheckSquare,
  },
  {
    label: 'Completed',
    value: '18',
    change: '+5',
    changeType: 'positive' as const,
    icon: CheckSquare,
  },
  {
    label: 'In Progress',
    value: '4',
    change: '-2',
    changeType: 'negative' as const,
    icon: Users,
  },
  {
    label: 'Days Remaining',
    value: '87',
    change: '-1',
    changeType: 'neutral' as const,
    icon: Calendar,
  },
];

const mainFields = [
  {
    key: 'projectName',
    label: 'Project Name',
    type: 'text' as const,
    required: true,
  },
  {
    key: 'customerName',
    label: 'Customer',
    type: 'text' as const,
    required: true,
  },
  {
    key: 'projectManager',
    label: 'Project Manager',
    type: 'select' as const,
    options: [
      { value: 'anna-andersson', label: 'Anna Andersson' },
      { value: 'erik-eriksson', label: 'Erik Eriksson' },
      { value: 'maria-johansson', label: 'Maria Johansson' },
    ],
  },
  {
    key: 'status',
    label: 'Status',
    type: 'select' as const,
    options: [
      { value: 'planning', label: 'Planning' },
      { value: 'in-progress', label: 'In Progress' },
      { value: 'review', label: 'Review' },
      { value: 'completed', label: 'Completed' },
      { value: 'on-hold', label: 'On Hold' },
    ],
  },
  {
    key: 'startDate',
    label: 'Start Date',
    type: 'date' as const,
  },
  {
    key: 'endDate',
    label: 'End Date',
    type: 'date' as const,
  },
];

const sidebarFields = [
  {
    key: 'budget',
    label: 'Budget (SEK)',
    type: 'number' as const,
  },
  {
    key: 'priority',
    label: 'Priority',
    type: 'select' as const,
    options: [
      { value: 'low', label: 'Low' },
      { value: 'medium', label: 'Medium' },
      { value: 'high', label: 'High' },
      { value: 'urgent', label: 'Urgent' },
    ],
  },
  {
    key: 'category',
    label: 'Category',
    type: 'select' as const,
    options: [
      { value: 'web-development', label: 'Web Development' },
      { value: 'mobile-app', label: 'Mobile App' },
      { value: 'api-development', label: 'API Development' },
      { value: 'ui-ux-design', label: 'UI/UX Design' },
    ],
  },
  {
    key: 'description',
    label: 'Description',
    type: 'textarea' as const,
  },
];

const subTables = [
  {
    key: 'tasks',
    title: 'Project Tasks',
    icon: CheckSquare,
    allowAdd: true,
    allowEdit: true,
    allowDelete: true,
    columns: [
      { key: 'name', label: 'Task Name', sortable: true },
      { key: 'assignee', label: 'Assignee', sortable: true, class: 'hidden sm:table-cell' },
      { key: 'status', label: 'Status', sortable: true, class: 'hidden md:table-cell' },
      { key: 'dueDate', label: 'Due Date', sortable: true, class: 'hidden lg:table-cell' },
      { key: 'priority', label: 'Priority', sortable: true, class: 'hidden lg:table-cell' },
    ],
    data: [
      {
        id: '1',
        name: 'Design System Setup',
        assignee: 'Anna Andersson',
        status: 'Completed',
        dueDate: '2024-02-15',
        priority: 'High',
      },
      {
        id: '2',
        name: 'User Authentication Flow',
        assignee: 'Erik Eriksson',
        status: 'In Progress',
        dueDate: '2024-03-01',
        priority: 'High',
      },
      {
        id: '3',
        name: 'Product Catalog Implementation',
        assignee: 'Maria Johansson',
        status: 'In Progress',
        dueDate: '2024-03-15',
        priority: 'Medium',
      },
      {
        id: '4',
        name: 'Shopping Cart Functionality',
        assignee: 'Lars Larsson',
        status: 'Pending',
        dueDate: '2024-04-01',
        priority: 'Medium',
      },
      {
        id: '5',
        name: 'Payment Integration',
        assignee: 'Sara Nilsson',
        status: 'Pending',
        dueDate: '2024-04-15',
        priority: 'High',
      },
    ],
  },
  {
    key: 'team',
    title: 'Team Members',
    icon: Users,
    allowAdd: true,
    allowEdit: true,
    allowDelete: true,
    columns: [
      { key: 'name', label: 'Name', sortable: true },
      { key: 'role', label: 'Role', sortable: true, class: 'hidden sm:table-cell' },
      { key: 'email', label: 'Email', sortable: true, class: 'hidden md:table-cell' },
      { key: 'joinDate', label: 'Join Date', sortable: true, class: 'hidden lg:table-cell' },
    ],
    data: [
      {
        id: '1',
        name: 'Anna Andersson',
        role: 'Project Manager',
        email: 'anna.andersson@company.com',
        joinDate: '2024-01-15',
      },
      {
        id: '2',
        name: 'Erik Eriksson',
        role: 'Frontend Developer',
        email: 'erik.eriksson@company.com',
        joinDate: '2024-01-20',
      },
      {
        id: '3',
        name: 'Maria Johansson',
        role: 'Backend Developer',
        email: 'maria.johansson@company.com',
        joinDate: '2024-01-22',
      },
      {
        id: '4',
        name: 'Lars Larsson',
        role: 'UI/UX Designer',
        email: 'lars.larsson@company.com',
        joinDate: '2024-02-01',
      },
    ],
  },
  {
    key: 'milestones',
    title: 'Project Milestones',
    icon: Calendar,
    allowAdd: true,
    allowEdit: true,
    allowDelete: true,
    columns: [
      { key: 'name', label: 'Milestone', sortable: true },
      { key: 'status', label: 'Status', sortable: true, class: 'hidden sm:table-cell' },
      { key: 'targetDate', label: 'Target Date', sortable: true, class: 'hidden md:table-cell' },
      { key: 'completedDate', label: 'Completed', sortable: true, class: 'hidden lg:table-cell' },
    ],
    data: [
      {
        id: '1',
        name: 'Project Kickoff',
        status: 'Completed',
        targetDate: '2024-01-15',
        completedDate: '2024-01-15',
      },
      {
        id: '2',
        name: 'Design Phase Complete',
        status: 'Completed',
        targetDate: '2024-02-28',
        completedDate: '2024-02-25',
      },
      {
        id: '3',
        name: 'Development Phase 1',
        status: 'In Progress',
        targetDate: '2024-04-15',
        completedDate: '-',
      },
      {
        id: '4',
        name: 'Beta Testing',
        status: 'Pending',
        targetDate: '2024-05-30',
        completedDate: '-',
      },
      {
        id: '5',
        name: 'Production Launch',
        status: 'Pending',
        targetDate: '2024-06-30',
        completedDate: '-',
      },
    ],
  },
];

const descriptionSections = [
  {
    title: 'Project Overview',
    paragraphs: [
      "This project involves a complete redesign and modernization of Acme Corporation's existing e-commerce platform. The current system is outdated and requires significant improvements in both user experience and performance.",
      'The new platform will feature a modern, responsive design, improved navigation, enhanced product search capabilities, and a streamlined checkout process.',
    ],
  },
  {
    title: 'Technical Requirements',
    paragraphs: [
      'The platform will be built using modern web technologies including Vue.js 3, TypeScript, and Tailwind CSS for the frontend, with a Node.js backend and PostgreSQL database.',
      'The system must support high traffic loads, mobile responsiveness, and integration with existing payment and inventory management systems.',
    ],
  },
  {
    title: 'Success Metrics',
    paragraphs: [
      'Success will be measured by improved conversion rates, reduced bounce rates, faster page load times, and positive user feedback.',
      'Target metrics include 25% increase in conversion rate, 40% reduction in page load time, and 90%+ user satisfaction score.',
    ],
  },
];

// Event handlers
const handleSave = () => {
  console.log('Save clicked', formData.value);
  toastSuccess('Changes saved successfully!');
  originalData.value = { ...formData.value };
  hasUnsavedChanges.value = false;
};

const handleDelete = () => {
  if (confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
    console.log('Delete clicked');
    toastSuccess('Project deleted successfully!');
    router.push('/activities');
  }
};

const handleBack = () => {
  console.log('Back clicked');
  if (hasUnsavedChanges.value) {
    if (confirm('You have unsaved changes. Are you sure you want to go back?')) {
      router.go(-1);
    }
  } else {
    router.go(-1);
  }
};

const handleDiscardChanges = () => {
  console.log('Discard changes clicked');
  formData.value = { ...originalData.value };
  hasUnsavedChanges.value = false;
  toastSuccess('Changes discarded');
};

const handleFieldChange = (key: string, value: unknown) => {
  console.log('Field changed:', key, value);
  (formData.value as any)[key] = value;
};

const handleAddSubItem = (tableKey: string) => {
  console.log('Add sub item clicked for table:', tableKey);
  toastSuccess(`Add new item to ${tableKey} table`);
};

const handleEditSubItem = (tableKey: string, item: Record<string, unknown>) => {
  console.log('Edit sub item clicked:', tableKey, item);
  toastSuccess(`Edit item in ${tableKey} table`);
};

const handleDeleteSubItem = (tableKey: string, item: Record<string, unknown>) => {
  console.log('Delete sub item clicked:', tableKey, item);
  if (confirm('Are you sure you want to delete this item?')) {
    toastSuccess(`Deleted item from ${tableKey} table`);
  }
};

const handleSubItemClick = (tableKey: string, item: Record<string, unknown>) => {
  console.log('Sub item clicked:', tableKey, item);
  toastSuccess(`Clicked item in ${tableKey} table: ${item.name || item.id}`);
};

const handleChangesDetected = (hasChanges: boolean) => {
  console.log('Changes detected:', hasChanges);
  hasUnsavedChanges.value = hasChanges;
};

// Toggle readonly mode for demonstration
const toggleReadonly = () => {
  readonly.value = !readonly.value;
  toastSuccess(`Readonly mode ${readonly.value ? 'enabled' : 'disabled'}`);
};

// Expose toggle function for console debugging
(window as any).toggleReadonly = toggleReadonly;
</script>
