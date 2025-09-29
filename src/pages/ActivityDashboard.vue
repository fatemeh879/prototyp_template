<template>
  <div class="w-full">
    <StandardHeader
      title="Activity Dashboard"
      :breadcrumbs="breadcrumbItems"
      show-stats
      :stats="dashboardStats"
    />

    <div class="p-6 space-y-6">
      <!-- Top-Right Controls -->
      <div class="flex justify-end mb-4">
        <!-- Show Tasks Button (when panel is collapsed) -->
        <Button
          v-if="!rightPanelVisible"
          variant="outline"
          size="sm"
          class="flex items-center gap-1 h-8 px-3"
          @click="toggleRightPanel"
        >
          <Menu class="h-4 w-4" />
          <span class="text-xs">Show Tasks</span>
        </Button>
        <!-- Hide Tasks Button (when panel is visible) -->
        <Button
          v-if="rightPanelVisible"
          variant="outline"
          size="sm"
          class="flex items-center gap-1 h-8 px-3"
          @click="toggleRightPanel"
        >
          <X class="h-4 w-4" />
          <span class="text-xs">Hide Tasks</span>
        </Button>
      </div>

      <!-- Main Content Flex Container -->
      <div class="flex flex-col xl:flex-row gap-6">
        <!-- Right Panel -->
        <div v-if="rightPanelVisible" class="xl:order-2 xl:w-96 xl:flex-shrink-0">
          <!-- Tasks Panel Content -->
          <div class="space-y-6 transition-all duration-300">
            <!-- My Tasks Filter - Full Width -->
            <div class="bg-white rounded-lg border p-4">
              <div class="flex items-center justify-between">
                <label class="text-sm font-medium text-foreground">Show Tasks:</label>
                <div class="flex items-center space-x-2">
                  <span class="text-xs text-muted-foreground">All</span>
                  <Switch
                    :model-value="showMyActivitiesOnly"
                    @update:model-value="(v: boolean) => (showMyActivitiesOnly = v)"
                  />
                  <span class="text-xs text-muted-foreground">My Tasks</span>
                </div>
              </div>
            </div>

            <!-- Task Type Filters -->
            <div class="bg-white rounded-lg border p-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-4">
                  <label
                    v-for="option in taskTypeOptions"
                    :key="option.value"
                    class="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      :checked="selectedTaskTypes.includes(option.value)"
                      class="w-4 h-4 rounded border-gray-300"
                      @change="toggleTaskType(option.value)"
                    />
                    <span :class="['text-xs font-medium px-2 py-1 rounded', option.color]">
                      {{ option.label }}
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Selected Project Info (only show when project is selected) -->
            <div v-if="selectedProject" class="bg-white rounded-lg border p-4">
              <div class="flex items-center justify-between mb-2">
                <h3 class="text-heading-sm font-semibold">{{ selectedProject.projectName }}</h3>
                <div class="flex items-center gap-2">
                  <span
                    :class="getStatusBadgeClass(selectedProject.status)"
                    class="px-2 py-1 rounded-full text-xs font-medium"
                  >
                    {{ selectedProject.status }}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    title="Show all projects"
                    @click="clearProjectSelection"
                  >
                    ✕
                  </Button>
                </div>
              </div>
              <p class="text-caption text-muted-foreground">
                {{ selectedProject.customer?.customerName }}
              </p>
              <p v-if="selectedProject.description" class="text-caption text-muted-foreground mt-1">
                {{ selectedProject.description }}
              </p>
            </div>

            <!-- Today's Tasks -->
            <div class="bg-white rounded-lg border">
              <div class="p-4 border-b flex items-center justify-between">
                <h3 class="text-heading-sm font-semibold">Today's Tasks</h3>
                <span class="text-xs text-muted-foreground">
                  {{ filteredTodayTasks.length }}
                  {{ filteredTodayTasks.length === 1 ? 'task' : 'tasks' }}
                </span>
              </div>
              <div class="p-4">
                <TasksByProject
                  :tasks="filteredTodayTasks"
                  :projects="projects"
                  :loading="loading"
                  @task-click="handleTaskClick"
                  @email-task="handleEmailTask"
                />
              </div>
            </div>

            <!-- This Week's Tasks -->
            <div class="bg-white rounded-lg border">
              <div class="p-4 border-b flex items-center justify-between">
                <h3 class="text-heading-sm font-semibold">This Week's Tasks</h3>
                <span class="text-xs text-muted-foreground">
                  {{ filteredWeekTasks.length }}
                  {{ filteredWeekTasks.length === 1 ? 'task' : 'tasks' }}
                </span>
              </div>
              <div class="p-4">
                <TasksByProject
                  :tasks="filteredWeekTasks"
                  :projects="projects"
                  :loading="loading"
                  @task-click="handleTaskClick"
                  @email-task="handleEmailTask"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Project Kanban Board -->
        <div class="xl:order-1 flex-1 transition-all duration-300 min-w-0 space-y-6">
          <!-- Filters Section -->
          <div class="bg-white rounded-lg border p-4">
            <div class="flex items-center gap-4 flex-wrap">
              <!-- Customer Filter -->
              <div class="flex items-center gap-2">
                <label class="text-sm font-medium text-foreground">Kunder:</label>
                <Select v-model="selectedCustomerId">
                  <SelectTrigger class="w-[200px]">
                    <SelectValue placeholder="Alla kunder" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Alla kunder</SelectItem>
                    <SelectItem
                      v-for="customer in customers"
                      :key="customer.customerId"
                      :value="customer.customerId"
                    >
                      {{ customer.customerName }}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <!-- Date Filter -->
              <div class="flex items-center gap-2">
                <label class="text-sm font-medium text-foreground">Datum:</label>
                <Popover v-model:open="dateFilterOpen">
                  <PopoverTrigger as-child>
                    <Button variant="outline" class="w-[200px] justify-start text-left font-normal">
                      <Calendar class="mr-2 h-4 w-4" />
                      {{ dateFilterLabel }}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent class="w-80" align="start">
                    <div class="space-y-4">
                      <!-- Quick Date Options -->
                      <div class="grid grid-cols-3 gap-2">
                        <Button
                          v-for="option in dateQuickOptions"
                          :key="option.key"
                          variant="outline"
                          size="sm"
                          class="text-xs min-w-[90px] px-2 py-1.5"
                          :class="{
                            'bg-primary text-primary-foreground': selectedDateOption === option.key,
                          }"
                          @click="selectDateOption(option.key)"
                        >
                          {{ option.label }}
                        </Button>
                      </div>

                      <!-- Date Range Inputs -->
                      <div class="grid grid-cols-2 gap-4">
                        <div>
                          <label class="text-xs text-muted-foreground">Från datum</label>
                          <Input v-model="dateRange.from" type="date" class="mt-1" />
                        </div>
                        <div>
                          <label class="text-xs text-muted-foreground">Till datum</label>
                          <Input v-model="dateRange.to" type="date" class="mt-1" />
                        </div>
                      </div>

                      <!-- Clear Button -->
                      <Button variant="outline" size="sm" class="w-full" @click="clearDateFilter">
                        Rensa
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-lg border">
            <div class="p-4 border-b">
              <h2 class="text-heading-sm font-semibold">Project Pipeline</h2>
            </div>
            <div class="p-4">
              <ProjectKanbanBoard
                :projects="filteredProjects"
                :tasks="tasks"
                :selected-project="selectedProject"
                @update:status="handleProjectStatusUpdate"
                @project-click="handleProjectClick"
                @add-project="handleAddProject"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="flex gap-4">
        <Button class="flex items-center gap-2" @click="navigateToNewActivity">
          <Plus class="h-4 w-4" />
          New Activity
        </Button>
        <Button variant="secondary" @click="navigateToActivityList">View All Activities</Button>
      </div>
    </div>

    <!-- Email Composer Modal -->
    <EmailComposerModal
      v-if="selectedTask"
      v-model:open="showEmailModal"
      :task="selectedTask"
      :project="selectedTaskProject"
      :customer="selectedTaskCustomer"
      :mode="emailModalMode"
      @sent="handleEmailSent"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onActivated, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  Activity as ActivityIcon,
  AlertTriangle,
  Calendar,
  Clock,
  Menu,
  Plus,
  X,
} from 'lucide-vue-next';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import ProjectKanbanBoard from '@/components/features/activities/ProjectKanbanBoard.vue';
import TasksByProject from '@/components/features/activities/TasksByProject.vue';
import EmailComposerModal from '@/components/features/email/EmailComposerModal.vue';
import { Switch } from '@/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/ui/popover';
import { Input } from '@/ui/input';
import { Button } from '@/ui/button';
import { useToast } from '@/composables/useToast';
import { useActivityService } from '@/composables/useActivityService';
import { useActivityStatistics } from '@/composables/useActivityStatistics';
import type { Activity, Customer, Project, Task } from '@/types/domain/entities';
import { getUserName } from '@/utils/userMapping';

const router = useRouter();
const { success: toastSuccess, error: toastError } = useToast();
const {
  getKanbanData,
  getTaskList: _getTaskList,
  updateActivityStatus: _updateActivityStatus,
  loading: _serviceLoading,
  error: _serviceError,
} = useActivityService();

// State
const activities = ref<Activity[]>([]);
const projects = ref<Project[]>([]);
const tasks = ref<Task[]>([]);
const selectedProject = ref<Project | null>(null);
const loading = ref(true);
const showMyActivitiesOnly = ref(false);

// Task type filters
const selectedTaskTypes = ref<string[]>(['inquiry', 'quote', 'delivery']); // All selected by default

// Filter state
const customers = ref<Customer[]>([]);
const selectedCustomerId = ref<string>('all');
const dateFilterOpen = ref(false);
const selectedDateOption = ref<string>('all');
const dateRange = ref({
  from: '',
  to: '',
});

// Current user (in a real app, this would come from auth context)
const currentUserId = 'USER-001';

// Panel visibility state
const rightPanelVisible = ref(true);

// Email modal state
const showEmailModal = ref(false);
const emailModalMode = ref<'email' | 'calendar'>('email');
const selectedTask = ref<Task | null>(null);

// Task type filter options - colors match Kanban pipeline
const taskTypeOptions = [
  { value: 'inquiry', label: 'Inquiry', color: 'bg-blue-100 text-blue-800' },
  { value: 'quote', label: 'Quote', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'delivery', label: 'Delivery', color: 'bg-orange-100 text-orange-800' },
];

// Toggle task type filter
const toggleTaskType = (taskType: string) => {
  const index = selectedTaskTypes.value.indexOf(taskType);
  if (index > -1) {
    selectedTaskTypes.value.splice(index, 1);
  } else {
    selectedTaskTypes.value.push(taskType);
  }
};

// Select all task types (unused - kept for potential future use)
const _selectAllTaskTypes = () => {
  selectedTaskTypes.value = ['inquiry', 'quote', 'delivery'];
};

// Clear all task type filters (unused - kept for potential future use)
const _clearAllTaskTypes = () => {
  selectedTaskTypes.value = [];
};

// Date quick options (Swedish labels to match the image)
const dateQuickOptions = [
  { key: 'today', label: 'Idag' },
  { key: 'yesterday', label: 'Igår' },
  { key: 'tomorrow', label: 'Imorgon' },
  { key: 'this-week', label: 'Denna vecka' },
  { key: 'last-week', label: 'Förra veckan' },
  { key: 'next-week', label: 'Nästa vecka' },
  { key: 'this-month', label: 'Denna månad' },
  { key: 'last-month', label: 'Förra månaden' },
  { key: 'next-month', label: 'Nästa månad' },
  { key: 'all', label: 'Alla datum' },
];

// Date filter label
const dateFilterLabel = computed(() => {
  const option = dateQuickOptions.find(opt => opt.key === selectedDateOption.value);
  if (option && option.key !== 'custom') {
    return option.label;
  }
  if (dateRange.value.from && dateRange.value.to) {
    return `${dateRange.value.from} - ${dateRange.value.to}`;
  }
  if (dateRange.value.from) {
    return `Från ${dateRange.value.from}`;
  }
  return 'Alla datum';
});

// Toggle changes are automatically handled by computed properties

// Statistics
const {
  statistics,
  todayActivities,
  weekActivities: _weekActivities,
  overdueActivities: _overdueActivities,
  getProductivityTrend: _getProductivityTrend,
} = useActivityStatistics(activities);

// Breadcrumb
const breadcrumbItems = [
  { label: 'Home', to: '/home' },
  { label: 'Activity Dashboard', to: '/activities/dashboard', isCurrentPage: true },
];

// Enhanced computed properties are now handled by the statistics composable

// Format statistics for StandardHeader
const dashboardStats = computed(() => [
  {
    label: "Today's Activities",
    value: statistics.value.todayCount.toString(),
    change: `${todayActivities.value.length} scheduled`,
    changeType: 'neutral' as const,
    icon: Calendar,
  },
  {
    label: 'This Week',
    value: statistics.value.weekCount.toString(),
    change: `Week Progress: ${new Date().getDay()}/7`,
    changeType: 'positive' as const,
    icon: Clock,
  },
  {
    label: 'In Progress',
    value: statistics.value.inProgressCount.toString(),
    change: `${statistics.value.statusDistribution.inquiry + statistics.value.statusDistribution.quote + statistics.value.statusDistribution.delivery} active`,
    changeType: 'neutral' as const,
    icon: ActivityIcon,
  },
  {
    label: 'Overdue',
    value: statistics.value.overdueCount.toString(),
    change: statistics.value.overdueCount > 0 ? 'Needs attention' : 'All caught up!',
    changeType: statistics.value.overdueCount > 0 ? ('negative' as const) : ('positive' as const),
    icon: AlertTriangle,
  },
]);

// Apply all filters to activities (legacy - kept for potential future use)
const _applyFilters = (activityList: Activity[]) => {
  let filtered = activityList;

  // Apply customer filter
  if (selectedCustomerId.value !== 'all') {
    filtered = filtered.filter(activity => activity.customerId === selectedCustomerId.value);
  }

  // Apply date range filter
  if (dateRange.value.from || dateRange.value.to) {
    filtered = filtered.filter(activity => {
      // Use followUpDate for filtering if available, otherwise use date
      const activityDate = activity.followUpDate ?? activity.date;
      const dateOnly = activityDate.split('T')[0];

      const matchesFrom = !dateRange.value.from || dateOnly >= dateRange.value.from;
      const matchesTo = !dateRange.value.to || dateOnly <= dateRange.value.to;

      return matchesFrom && matchesTo;
    });
  }

  // Apply "My Activities" toggle
  if (showMyActivitiesOnly.value) {
    filtered = filtered.filter(activity => activity.ownerUserId === currentUserId);
  }

  return filtered;
};

// Apply filters to projects
const filteredProjects = computed((): Project[] => {
  return applyProjectFilters(projects.value);
});

// Helper function to filter tasks by date range
const filterTasksByDateRange = (taskList: Task[], startDate: Date, endDate: Date): Task[] => {
  return taskList.filter(task => {
    if (!task.dueDate) return false;
    const taskDate = new Date(task.dueDate);
    return taskDate >= startDate && taskDate <= endDate;
  });
};

// Get today's date range (start and end of today)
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

// Get this week's date range (start of week to end of week)
const getWeekRange = () => {
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay()); // Start of week (Sunday)
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6); // End of week (Saturday)
  endOfWeek.setHours(23, 59, 59, 999);

  return { start: startOfWeek, end: endOfWeek };
};

// Apply filters to get base task list (project + my tasks filter + task type filter)
const getBaseFilteredTasks = computed((): Task[] => {
  console.log(
    'Dashboard: getBaseFilteredTasks computed triggered, total tasks:',
    tasks.value.length
  );
  let filtered = tasks.value;

  // Apply project filter if a project is selected
  if (selectedProject.value) {
    filtered = filtered.filter(task => task.projectId === selectedProject.value?.projectId);
  }

  // Apply "My Tasks" toggle
  if (showMyActivitiesOnly.value) {
    filtered = filtered.filter(task => task.assigneeUserId === currentUserId);
  }

  // Apply task type filter (based on project status since tasks belong to projects in different pipeline stages)
  if (selectedTaskTypes.value.length > 0) {
    filtered = filtered.filter(task => {
      // Find the project for this task to get its status
      const project = projects.value.find(p => p.projectId === task.projectId);
      if (!project) return false;
      const projectStatus = project.status?.toLowerCase() ?? 'inquiry';
      return selectedTaskTypes.value.includes(projectStatus);
    });
  }

  return filtered;
});

// Today's tasks (filtered by project selection and my tasks toggle)
const filteredTodayTasks = computed((): Task[] => {
  const { start, end } = getTodayRange();
  const filtered = filterTasksByDateRange(getBaseFilteredTasks.value, start, end);
  console.log('Dashboard: filteredTodayTasks computed:', filtered.length, 'today tasks');
  return filtered;
});

// This week's tasks (filtered by project selection and my tasks toggle)
const filteredWeekTasks = computed((): Task[] => {
  const { start, end } = getWeekRange();
  const filtered = filterTasksByDateRange(getBaseFilteredTasks.value, start, end);
  console.log('Dashboard: filteredWeekTasks computed:', filtered.length, 'week tasks');
  return filtered;
});

// Related data for email composer
const selectedTaskProject = computed(() => {
  if (!selectedTask.value?.projectId) return undefined;
  return projects.value.find(p => p.projectId === selectedTask.value?.projectId);
});

const selectedTaskCustomer = computed(() => {
  if (!selectedTaskProject.value?.customerId) return undefined;
  return customers.value.find(c => c.customerId === selectedTaskProject.value?.customerId);
});

// Apply filters specifically for projects
const applyProjectFilters = (projectList: Project[]): Project[] => {
  let filtered = projectList;

  // Apply customer filter
  if (selectedCustomerId.value !== 'all') {
    filtered = filtered.filter(project => project.customerId === selectedCustomerId.value);
  }

  // Apply date range filter (using estimatedEndDate for projects)
  if (dateRange.value.from || dateRange.value.to) {
    filtered = filtered.filter(project => {
      if (!project.estimatedEndDate) return true; // Include projects without end dates

      const projectDate = project.estimatedEndDate;
      const dateOnly = projectDate.split('T')[0];

      const matchesFrom = !dateRange.value.from || dateOnly >= dateRange.value.from;
      const matchesTo = !dateRange.value.to || dateOnly <= dateRange.value.to;

      return matchesFrom && matchesTo;
    });
  }

  return filtered;
};

// Filter methods
const selectDateOption = (option: string) => {
  selectedDateOption.value = option;
  const today = new Date();

  switch (option) {
    case 'today':
      dateRange.value.from = today.toISOString().split('T')[0];
      dateRange.value.to = today.toISOString().split('T')[0];
      break;
    case 'yesterday': {
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      dateRange.value.from = yesterday.toISOString().split('T')[0];
      dateRange.value.to = yesterday.toISOString().split('T')[0];
      break;
    }
    case 'tomorrow': {
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      dateRange.value.from = tomorrow.toISOString().split('T')[0];
      dateRange.value.to = tomorrow.toISOString().split('T')[0];
      break;
    }
    case 'this-week': {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      dateRange.value.from = weekStart.toISOString().split('T')[0];
      dateRange.value.to = weekEnd.toISOString().split('T')[0];
      break;
    }
    case 'last-week': {
      const lastWeekStart = new Date(today);
      lastWeekStart.setDate(today.getDate() - today.getDay() - 7);
      const lastWeekEnd = new Date(lastWeekStart);
      lastWeekEnd.setDate(lastWeekStart.getDate() + 6);
      dateRange.value.from = lastWeekStart.toISOString().split('T')[0];
      dateRange.value.to = lastWeekEnd.toISOString().split('T')[0];
      break;
    }
    case 'next-week': {
      const nextWeekStart = new Date(today);
      nextWeekStart.setDate(today.getDate() - today.getDay() + 7);
      const nextWeekEnd = new Date(nextWeekStart);
      nextWeekEnd.setDate(nextWeekStart.getDate() + 6);
      dateRange.value.from = nextWeekStart.toISOString().split('T')[0];
      dateRange.value.to = nextWeekEnd.toISOString().split('T')[0];
      break;
    }
    case 'this-month': {
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
      const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      dateRange.value.from = monthStart.toISOString().split('T')[0];
      dateRange.value.to = monthEnd.toISOString().split('T')[0];
      break;
    }
    case 'last-month': {
      const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
      dateRange.value.from = lastMonthStart.toISOString().split('T')[0];
      dateRange.value.to = lastMonthEnd.toISOString().split('T')[0];
      break;
    }
    case 'next-month': {
      const nextMonthStart = new Date(today.getFullYear(), today.getMonth() + 1, 1);
      const nextMonthEnd = new Date(today.getFullYear(), today.getMonth() + 2, 0);
      dateRange.value.from = nextMonthStart.toISOString().split('T')[0];
      dateRange.value.to = nextMonthEnd.toISOString().split('T')[0];
      break;
    }
    case 'all':
    default:
      dateRange.value.from = '';
      dateRange.value.to = '';
      break;
  }
  dateFilterOpen.value = false;
};

const clearDateFilter = () => {
  selectedDateOption.value = 'all';
  dateRange.value.from = '';
  dateRange.value.to = '';
  dateFilterOpen.value = false;
};

// Helper function for status badge styling
const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case 'inquiry':
      return 'bg-blue-100 text-blue-800';
    case 'quote':
      return 'bg-yellow-100 text-yellow-800';
    case 'delivery':
      return 'bg-orange-100 text-orange-800';
    case 'completed':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

// Methods
const loadData = async () => {
  try {
    loading.value = true;

    // Load projects, tasks, and customers data
    const [projectsResponse, tasksResponse, customersResponse, activitiesResponse] =
      await Promise.all([
        fetch('/src/assets/data/projects.json').then(r => r.json()),
        fetch('/src/assets/data/tasks.json').then(r => r.json()),
        fetch('/src/assets/data/customers.json').then(r => r.json()),
        getKanbanData(), // Keep for statistics
      ]);

    // Load projects with populated customer data
    const projectsData = (projectsResponse ?? []) as Project[];

    // Also load projects from localStorage (newly created and updated projects)
    const localProjects = JSON.parse(localStorage.getItem('mockProjects') ?? '[]') as Project[];

    // Combine file-based and localStorage projects, with localStorage taking precedence for duplicates
    const allProjectsData = [...projectsData];
    // Add or update projects from localStorage
    localProjects.forEach(localProject => {
      const existingIndex = allProjectsData.findIndex(
        project => project.projectId === localProject.projectId
      );
      if (existingIndex !== -1) {
        // Update existing project with localStorage version
        allProjectsData[existingIndex] = localProject;
      } else {
        // Add new project from localStorage
        allProjectsData.push(localProject);
      }
    });

    const customersData = (customersResponse ?? []) as {
      customerId: string;
      customerName: string;
    }[];
    const tasksData = (tasksResponse ?? []) as Task[];

    // Also load tasks from localStorage (newly created and edited tasks)
    const localTasks = JSON.parse(localStorage.getItem('mockTasks') ?? '[]') as Task[];

    // Combine file-based and localStorage tasks, with localStorage taking precedence for duplicates
    const allTasksData = [...tasksData];
    // Add or update tasks from localStorage
    localTasks.forEach(localTask => {
      const existingIndex = allTasksData.findIndex(task => task.taskId === localTask.taskId);
      if (existingIndex !== -1) {
        // Update existing task with localStorage version
        console.log(
          'Dashboard: Updating task from localStorage:',
          localTask.taskId,
          localTask.taskName,
          localTask.taskType
        );
        allTasksData[existingIndex] = localTask;
      } else {
        // Add new task from localStorage
        console.log(
          'Dashboard: Adding new task from localStorage:',
          localTask.taskId,
          localTask.taskName,
          localTask.taskType
        );
        allTasksData.push(localTask);
      }
    });

    // Populate customer data in projects
    projects.value = allProjectsData.map(project => ({
      ...project,
      customer: customersData.find(c => c.customerId === project.customerId),
    }));

    // Populate assignee data in tasks
    const processedTasks = allTasksData.map(task => ({
      ...task,
      assignee: {
        // Use centralized user mapping
        name: getUserName(task.assigneeUserId),
      },
    }));

    // Force reactivity by creating a new array reference
    tasks.value = [...processedTasks];
    console.log('Dashboard: Tasks loaded and updated:', tasks.value.length, 'total tasks');

    // Load activities for statistics (keep existing logic)
    if (activitiesResponse.success && activitiesResponse.data) {
      activities.value = [
        ...activitiesResponse.data.inquiry,
        ...activitiesResponse.data.quote,
        ...activitiesResponse.data.delivery,
        ...activitiesResponse.data.completed,
      ];
    }

    // Load customers for the filter
    customers.value = customersData;
  } catch (error: unknown) {
    console.error('Error loading data:', error);
    toastError('Failed to load dashboard data');
  } finally {
    loading.value = false;
  }
};

const handleProjectStatusUpdate = async (projectId: string, newStatus: string) => {
  try {
    // Update project status locally
    const project = projects.value.find(p => p.projectId === projectId);
    if (project) {
      project.status = newStatus as Project['status'];
      toastSuccess('Project status updated');
    }

    // In a real app, you would call an API here:
    // const response = await updateProjectStatus(projectId, newStatus);
  } catch (error: unknown) {
    console.error('Error updating project status:', error);
    toastError('Failed to update project status');
  }
};

const navigateToNewActivity = () => {
  router.push('/activities/PROJ-003');
};

// Project and task event handlers
const handleProjectClick = (project: Project) => {
  // Select project to show its tasks in the right panel
  selectedProject.value = project;
  console.log('Project selected:', project);
};

const clearProjectSelection = () => {
  selectedProject.value = null;
};

const handleAddProject = (status: string) => {
  // Navigate to project detail page for creating a new project with the status pre-selected
  router.push({
    name: 'project-detail',
    params: { projectId: 'new' },
    query: { status },
  });
};

const toggleRightPanel = () => {
  rightPanelVisible.value = !rightPanelVisible.value;
};

// Handle window resize to auto-expand panel on larger screens
const handleResize = () => {
  const isLargeScreen = window.innerWidth >= 1024; // lg breakpoint
  if (isLargeScreen && !rightPanelVisible.value) {
    rightPanelVisible.value = true; // Auto-expand on large screens
  }
};

const handleTaskClick = (task: Task) => {
  // Navigate to task details page
  console.log('Dashboard: Task clicked:', task.taskId, task.taskName);
  console.log('Dashboard: Navigating to /tasks/', task.taskId);
  router.push(`/tasks/${task.taskId}`);
};

// Email and calendar methods
const handleEmailTask = (task: Task) => {
  selectedTask.value = task;
  emailModalMode.value = 'email';
  showEmailModal.value = true;
};

const handleEmailSent = (success: boolean) => {
  if (success) {
    toastSuccess('Email sent successfully!');
  }
  // Optionally refresh data or update task status
};

const navigateToActivityList = () => {
  router.push('/activities');
};

// Lifecycle
onMounted(() => {
  loadData();
});

// Reload data when component is activated (when navigating back to this page)
onActivated(() => {
  console.log('Dashboard activated, reloading data...');
  loadData();
});

// Also listen for window focus events (when returning from another tab/window)
onMounted(() => {
  const handleFocus = () => {
    console.log('Dashboard refocused, reloading data...');
    loadData();
  };

  window.addEventListener('focus', handleFocus);
  window.addEventListener('resize', handleResize);

  // Cleanup listeners
  onUnmounted(() => {
    window.removeEventListener('focus', handleFocus);
    window.removeEventListener('resize', handleResize);
  });
});
</script>
