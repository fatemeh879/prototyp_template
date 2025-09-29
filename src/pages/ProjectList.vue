<template>
  <div>
    <ListPage
      title="Projects"
      :breadcrumbs="breadcrumbItems"
      :data="projectsWithTaskCounts"
      :loading="loading"
      :columns="columns"
      :total-items="totalCount"
      :current-page="currentPage"
      :items-per-page="pageSize"
      :add-actions="addActions"
      search-placeholder="Search projects..."
      :search-query="searchQuery"
      :filters="filterOptions"
      @update:search-query="searchQuery = $event"
      @filter-change="handleFilterChange"
      @create="handleCreate"
      @edit="handleEdit"
      @delete="handleDelete"
      @refresh="loadProjects"
      @update:page="currentPage = $event"
      @update:page-size="pageSize = $event"
      @row-click="handleRowClick"
    >
      <template #custom-cell="{ column, item }">
        <!-- Task Counts Column -->
        <div v-if="column.key === 'taskCounts'" class="flex flex-wrap items-center gap-2">
          <div
            class="flex items-center gap-1 bg-blue-100 text-blue-800 rounded-full px-2 py-1 text-xs font-medium"
          >
            <CheckSquare class="h-3 w-3" />
            {{ item.totalTasks }} total
          </div>
          <div
            v-if="item.todayTasks > 0"
            class="flex items-center gap-1 bg-red-100 text-red-800 rounded-full px-2 py-1 text-xs font-medium"
          >
            <Clock class="h-3 w-3" />
            {{ item.todayTasks }} today
          </div>
          <div
            v-if="item.weekTasks > 0"
            class="flex items-center gap-1 bg-orange-100 text-orange-800 rounded-full px-2 py-1 text-xs font-medium"
          >
            <Calendar class="h-3 w-3" />
            {{ item.weekTasks }} this week
          </div>
        </div>

        <!-- Project Name Column with Description -->
        <div v-else-if="column.key === 'projectName'" class="min-w-0">
          <div class="font-medium text-foreground truncate">{{ item.projectName }}</div>
          <div v-if="item.description" class="text-caption text-muted-foreground truncate mt-1">
            {{ item.description }}
          </div>
        </div>
      </template>

      <template #actions="{ item }">
        <div class="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            title="View project details and tasks"
            @click="handleViewTasks(item.projectId)"
          >
            <Eye class="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            title="Edit project"
            @click="handleEdit(item.projectId)"
          >
            <Edit class="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            title="Delete project"
            @click="handleDelete(item.projectId)"
          >
            <Trash2 class="h-4 w-4" />
          </Button>
        </div>
      </template>
    </ListPage>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Calendar, CheckSquare, Clock, Edit, Eye, Plus, Trash2 } from 'lucide-vue-next';
import ListPage from '@/components/templates/ListPage.vue';
import { Button } from '@/ui/button';
import type { Project, Task } from '@/types/domain/entities';
import type { ActionButton, Filter, TableColumn } from '@/types/ui';
import { useToast } from '@/composables/useToast';

const router = useRouter();
const { success: toastSuccess, error: toastError } = useToast();

// State
const allProjects = ref<Project[]>([]);
const allTasks = ref<Task[]>([]);
const loading = ref(true);
const statusFilter = ref('all');
const customerFilter = ref('all');
const ownerFilter = ref('all');
const currentPage = ref(1);
const pageSize = ref(10);

// Add Actions for ListPage
const addActions = computed<ActionButton[]>(() => [
  {
    label: 'New Project',
    onClick: handleCreate,
    variant: 'default',
    icon: Plus,
  },
]);

// Search state
const searchQuery = ref('');

// Filter configuration for ViewControls
const filterOptions = computed<Filter[]>(() => [
  {
    key: 'status',
    label: 'Status',
    placeholder: 'All Status',
    modelValue: statusFilter.value,
    onChange: (value: string) => {
      statusFilter.value = value;
    },
    options: [
      { value: 'all', label: 'All Status' },
      { value: 'inquiry', label: 'Inquiry' },
      { value: 'quote', label: 'Quote' },
      { value: 'delivery', label: 'Delivery' },
      { value: 'completed', label: 'Completed' },
    ],
  },
  {
    key: 'customer',
    label: 'Customer',
    placeholder: 'All Customers',
    modelValue: customerFilter.value,
    onChange: (value: string) => {
      customerFilter.value = value;
    },
    options: [
      { value: 'all', label: 'All Customers' },
      { value: 'CUST-001', label: 'Acme Corporation' },
      { value: 'CUST-002', label: 'TechCorp Solutions' },
      { value: 'CUST-003', label: 'Nordic Solutions' },
      { value: 'CUST-004', label: 'Green Energy Ltd' },
      { value: 'CUST-005', label: 'Manufacturing Solutions' },
    ],
  },
  {
    key: 'owner',
    label: 'Owner',
    placeholder: 'All Users',
    modelValue: ownerFilter.value,
    onChange: (value: string) => {
      ownerFilter.value = value;
    },
    options: [
      { value: 'all', label: 'All Users' },
      { value: 'USER-001', label: 'Anna Andersson' },
      { value: 'USER-002', label: 'Erik Eriksson' },
      { value: 'USER-003', label: 'Maria Johansson' },
      { value: 'USER-004', label: 'Lars Larsson' },
      { value: 'USER-005', label: 'Sara Nilsson' },
      { value: 'USER-006', label: 'Johan Petersson' },
    ],
  },
]);

// Breadcrumb
const breadcrumbItems = [
  { label: 'Home', to: '/home' },
  { label: 'Projects', to: '/activities', isCurrentPage: true },
];

// Table columns
const columns: TableColumn[] = [
  {
    key: 'projectName',
    label: 'Project',
    sortable: true,
    type: 'custom',
  },
  {
    key: 'customer.customerName',
    label: 'Customer',
    sortable: true,
    class: 'hidden sm:table-cell',
  },
  {
    key: 'taskCounts',
    label: 'Tasks',
    sortable: false,
    type: 'custom',
    class: 'hidden md:table-cell',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    class: 'hidden md:table-cell',
    type: 'badge',
  },
  {
    key: 'startDate',
    label: 'Start Date',
    sortable: true,
    type: 'date',
    class: 'hidden lg:table-cell',
  },
  {
    key: 'estimatedEndDate',
    label: 'Due Date',
    sortable: true,
    type: 'date',
    class: 'hidden lg:table-cell',
  },
  {
    key: 'owner.name',
    label: 'Owner',
    sortable: true,
    class: 'hidden lg:table-cell',
  },
];

// Helper functions for date calculations
const getTodayRange = () => {
  const today = new Date();
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const endOfDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    23,
    59,
    59,
    999
  );
  return { start: startOfDay, end: endOfDay };
};

const getWeekRange = () => {
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return { start: startOfWeek, end: endOfWeek };
};

// Calculate task counts for each project
const projectsWithTaskCounts = computed(() => {
  const { start: todayStart, end: todayEnd } = getTodayRange();
  const { start: weekStart, end: weekEnd } = getWeekRange();

  return filteredProjects.value.map(project => {
    const projectTasks = allTasks.value.filter(task => task.projectId === project.projectId);

    const todayTasks = projectTasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate >= todayStart && taskDate <= todayEnd;
    }).length;

    const weekTasks = projectTasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate >= weekStart && taskDate <= weekEnd;
    }).length;

    return {
      ...project,
      totalTasks: projectTasks.length,
      todayTasks,
      weekTasks,
    };
  });
});

// Client-side filtering for search and filters
const filteredProjects = computed(() => {
  let filtered = allProjects.value;

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      project =>
        project.projectName.toLowerCase().includes(query) ||
        project.customer?.customerName?.toLowerCase().includes(query) ||
        project.description?.toLowerCase().includes(query)
    );
  }

  // Apply status filter
  if (statusFilter.value !== 'all') {
    filtered = filtered.filter(project => project.status === statusFilter.value);
  }

  // Apply customer filter
  if (customerFilter.value !== 'all') {
    filtered = filtered.filter(project => project.customerId === customerFilter.value);
  }

  // Apply owner filter
  if (ownerFilter.value !== 'all') {
    filtered = filtered.filter(project => project.ownerUserId === ownerFilter.value);
  }

  return filtered;
});

// Paginated data
const projects = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return projectsWithTaskCounts.value.slice(start, end);
});

const totalCount = computed(() => projectsWithTaskCounts.value.length);

// Event handlers
const handleFilterChange = ({ filter, value }: { filter: Filter; value: string }) => {
  if (filter.onChange) {
    filter.onChange(value);
  }
};

const handleCreate = () => {
  router.push('/activities/PROJ-003');
};

const handleEdit = (projectId: string) => {
  router.push(`/activities/${projectId}/edit`);
};

const handleDelete = async (projectId: string) => {
  if (confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
    try {
      // In a real app, this would call an API
      console.log('Delete project:', projectId);
      toastSuccess('Project deleted successfully');
      await loadProjects();
    } catch (error) {
      console.error('Error deleting project:', error);
      toastError('Failed to delete project');
    }
  }
};

const handleRowClick = (project: Project) => {
  router.push(`/activities/${project.projectId}`);
};

const handleViewTasks = (projectId: string) => {
  router.push(`/activities/${projectId}`);
};

// Load projects and tasks data
const loadProjects = async () => {
  try {
    loading.value = true;

    // Load projects, tasks, and customers data
    const [projectsResponse, tasksResponse, customersResponse] = await Promise.all([
      fetch('/src/assets/data/projects.json').then(r => r.json()),
      fetch('/src/assets/data/tasks.json').then(r => r.json()),
      fetch('/src/assets/data/customers.json').then(r => r.json()),
    ]);

    const projectsData = (projectsResponse ?? []) as Project[];
    const customersData = (customersResponse ?? []) as {
      customerId: string;
      customerName: string;
    }[];
    const tasksData = (tasksResponse ?? []) as Task[];

    // Populate customer data in projects
    allProjects.value = projectsData.map(project => ({
      ...project,
      customer: customersData.find(c => c.customerId === project.customerId),
      owner: {
        name:
          project.ownerUserId === 'USER-001'
            ? 'Anna Andersson'
            : project.ownerUserId === 'USER-002'
              ? 'Johan Petersson'
              : project.ownerUserId === 'USER-003'
                ? 'Maria Johansson'
                : project.ownerUserId === 'USER-004'
                  ? 'Lars Larsson'
                  : project.ownerUserId === 'USER-005'
                    ? 'Sara Nilsson'
                    : project.ownerUserId === 'USER-006'
                      ? 'Erik Eriksson'
                      : 'Unknown User',
      },
    }));

    allTasks.value = tasksData;
  } catch (error: unknown) {
    console.error('Error loading projects:', error);
    toastError('Failed to load projects');
  } finally {
    loading.value = false;
  }
};

// Lifecycle
onMounted(() => {
  loadProjects();
});
</script>
