<template>
  <div class="project-detail">
    <StandardHeader :title="project?.projectName || 'Project'" :breadcrumbs="breadcrumbs" />

    <div v-if="loading" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>

    <div v-else-if="!project" class="text-center py-12">
      <p class="text-muted-foreground">Project not found</p>
      <Button class="mt-4" @click="router.push('/activities')">Back to Projects</Button>
    </div>

    <div v-else class="space-y-6 p-6">
      <!-- Project Header -->
      <div class="bg-white rounded-lg border p-6">
        <div class="flex items-start justify-between mb-4">
          <div class="flex-1 min-w-0">
            <h1 class="text-heading-lg font-bold text-foreground mb-2">
              {{ project.projectName }}
            </h1>
            <p class="text-body text-muted-foreground">{{ project.customer?.customerName }}</p>
            <p v-if="project.description" class="text-caption text-muted-foreground mt-2">
              {{ project.description }}
            </p>
          </div>
          <div class="flex items-center gap-2 ml-4">
            <span
              :class="getStatusBadgeClass(project.status)"
              class="px-3 py-1 rounded-full text-sm font-medium"
            >
              {{ project.status }}
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div v-if="project.startDate">
            <label class="text-form-label font-medium text-foreground">Start Date</label>
            <p class="text-caption text-muted-foreground">{{ formatDate(project.startDate) }}</p>
          </div>
          <div v-if="project.estimatedEndDate">
            <label class="text-form-label font-medium text-foreground">Due Date</label>
            <p class="text-caption text-muted-foreground">
              {{ formatDate(project.estimatedEndDate) }}
            </p>
          </div>
          <div>
            <label class="text-form-label font-medium text-foreground">Owner</label>
            <p class="text-caption text-muted-foreground">
              {{ project.owner?.name || 'Unassigned' }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <Button @click="handleEditProject">
            <Edit class="h-4 w-4 mr-2" />
            Edit Project
          </Button>
          <Button variant="outline" @click="handleAddTask">
            <Plus class="h-4 w-4 mr-2" />
            Add Task
          </Button>
          <Button variant="outline" @click="toggleView">
            <LayoutGrid v-if="viewMode === 'list'" class="h-4 w-4 mr-2" />
            <List v-else class="h-4 w-4 mr-2" />
            {{ viewMode === 'kanban' ? 'List View' : 'Kanban View' }}
          </Button>
        </div>
      </div>

      <!-- Project Statistics -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-lg border p-4">
          <div class="flex items-center gap-2">
            <CheckSquare class="h-5 w-5 text-blue-600" />
            <span class="text-form-label font-medium">Total Tasks</span>
          </div>
          <p class="text-heading-sm font-bold text-blue-600 mt-2">{{ projectTasks.length }}</p>
        </div>
        <div class="bg-white rounded-lg border p-4">
          <div class="flex items-center gap-2">
            <Clock class="h-5 w-5 text-red-600" />
            <span class="text-form-label font-medium">Due Today</span>
          </div>
          <p class="text-heading-sm font-bold text-red-600 mt-2">{{ todayTasksCount }}</p>
        </div>
        <div class="bg-white rounded-lg border p-4">
          <div class="flex items-center gap-2">
            <Calendar class="h-5 w-5 text-orange-600" />
            <span class="text-form-label font-medium">This Week</span>
          </div>
          <p class="text-heading-sm font-bold text-orange-600 mt-2">{{ weekTasksCount }}</p>
        </div>
        <div class="bg-white rounded-lg border p-4">
          <div class="flex items-center gap-2">
            <AlertTriangle class="h-5 w-5 text-destructive" />
            <span class="text-form-label font-medium">Overdue</span>
          </div>
          <p class="text-heading-sm font-bold text-destructive mt-2">{{ overdueTasksCount }}</p>
        </div>
      </div>

      <!-- Task Filters -->
      <div class="bg-white rounded-lg border p-4">
        <div class="flex items-center gap-4 flex-wrap">
          <div class="flex items-center gap-2">
            <label class="text-form-label font-medium">Status:</label>
            <Select v-model="taskStatusFilter">
              <SelectTrigger class="w-[150px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="inquiry">Inquiry</SelectItem>
                <SelectItem value="quote">Quote</SelectItem>
                <SelectItem value="delivery">Delivery</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div class="flex items-center gap-2">
            <label class="text-form-label font-medium">Assignee:</label>
            <Select v-model="taskAssigneeFilter">
              <SelectTrigger class="w-[150px]">
                <SelectValue placeholder="All Users" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="USER-001">Anna Andersson</SelectItem>
                <SelectItem value="USER-002">Johan Petersson</SelectItem>
                <SelectItem value="USER-003">Maria Johansson</SelectItem>
                <SelectItem value="USER-004">Lars Larsson</SelectItem>
                <SelectItem value="USER-005">Sara Nilsson</SelectItem>
                <SelectItem value="USER-006">Erik Eriksson</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <!-- Tasks Section -->
      <div class="bg-white rounded-lg border">
        <div class="p-4 border-b">
          <h2 class="text-heading-sm font-semibold">Tasks ({{ filteredTasks.length }})</h2>
        </div>
        <div class="p-4">
          <!-- Kanban View -->
          <div v-if="viewMode === 'kanban'" class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div
              v-for="status in taskStatuses"
              :key="status.key"
              class="bg-gray-50 rounded-lg border"
            >
              <div :class="['p-3 border-b font-medium text-sm', status.headerClass]">
                {{ status.label }} ({{ getTasksByStatus(status.key).length }})
              </div>
              <div class="p-2 space-y-2 min-h-[200px]">
                <div
                  v-for="task in getTasksByStatus(status.key)"
                  :key="task.taskId"
                  class="bg-white border rounded p-3 cursor-pointer hover:shadow-md transition-shadow"
                  @click="handleTaskClick(task)"
                >
                  <div class="flex items-start gap-2 mb-2">
                    <component
                      :is="getTaskTypeIcon(task.taskType)"
                      class="h-4 w-4 text-muted-foreground mt-0.5"
                    />
                    <div class="flex-1 min-w-0">
                      <h4 class="text-form-label font-medium truncate">{{ task.taskName }}</h4>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 text-xs text-muted-foreground">
                    <User class="h-3 w-3" />
                    {{ task.assignee?.name || 'Unassigned' }}
                    <span v-if="task.dueDate">| {{ formatRelativeDate(task.dueDate) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- List View -->
          <div v-else class="space-y-2">
            <div
              v-for="task in filteredTasks"
              :key="task.taskId"
              class="flex items-center gap-4 p-3 border rounded hover:bg-accent/50 cursor-pointer transition-colors"
              @click="handleTaskClick(task)"
            >
              <component
                :is="getTaskTypeIcon(task.taskType)"
                class="h-4 w-4 text-muted-foreground"
              />
              <div class="flex-1 min-w-0">
                <h4 class="text-form-label font-medium truncate">{{ task.taskName }}</h4>
                <p v-if="task.description" class="text-caption text-muted-foreground truncate">
                  {{ task.description }}
                </p>
              </div>
              <div class="flex items-center gap-2">
                <span
                  :class="getPriorityBadgeClass(task.priority)"
                  class="px-2 py-1 rounded-full text-xs font-medium"
                >
                  {{ task.priority }}
                </span>
                <span
                  :class="getStatusBadgeClass(task.status)"
                  class="px-2 py-1 rounded-full text-xs font-medium"
                >
                  {{ task.status }}
                </span>
              </div>
              <div class="text-caption text-muted-foreground">
                {{ task.assignee?.name || 'Unassigned' }}
              </div>
              <div v-if="task.dueDate" class="text-caption text-muted-foreground">
                {{ formatRelativeDate(task.dueDate) }}
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="filteredTasks.length === 0" class="text-center py-8">
            <CheckSquare class="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p class="text-muted-foreground mb-4">No tasks found for this project</p>
            <Button @click="handleAddTask">Add First Task</Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  AlertTriangle,
  Calendar,
  CheckSquare,
  Clock,
  Edit,
  FileText,
  LayoutGrid,
  List,
  Mail,
  Phone,
  Plus,
  User,
  Users,
} from 'lucide-vue-next';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Button } from '@/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import type { Project, Task, TaskPriority } from '@/types/domain/entities';
import { ActivityType } from '@/types/domain/enums';
import { useToast } from '@/composables/useToast';

const route = useRoute();
const router = useRouter();
const { success: toastSuccess, error: toastError } = useToast();

const projectId = route.params.projectId as string;

// State
const project = ref<Project | null>(null);
const projectTasks = ref<Task[]>([]);
const loading = ref(true);
const viewMode = ref<'kanban' | 'list'>('kanban');
const taskStatusFilter = ref('all');
const taskAssigneeFilter = ref('all');

// Task statuses for Kanban columns
const taskStatuses = [
  { key: 'inquiry', label: 'To Do', headerClass: 'bg-blue-50 text-blue-800' },
  { key: 'quote', label: 'In Progress', headerClass: 'bg-yellow-50 text-yellow-800' },
  { key: 'delivery', label: 'Review', headerClass: 'bg-orange-50 text-orange-800' },
  { key: 'completed', label: 'Done', headerClass: 'bg-green-50 text-green-800' },
];

// Breadcrumbs
const breadcrumbs = computed(() => [
  { label: 'Home', to: '/home' },
  { label: 'Projects', to: '/activities' },
  {
    label: project.value?.projectName || 'Project',
    to: `/activities/${projectId}`,
    isCurrentPage: true,
  },
]);

// Task statistics
const todayTasksCount = computed(() => {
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

  return projectTasks.value.filter(task => {
    if (!task.dueDate) return false;
    const taskDate = new Date(task.dueDate);
    return taskDate >= startOfDay && taskDate <= endOfDay;
  }).length;
});

const weekTasksCount = computed(() => {
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return projectTasks.value.filter(task => {
    if (!task.dueDate) return false;
    const taskDate = new Date(task.dueDate);
    return taskDate >= startOfWeek && taskDate <= endOfWeek;
  }).length;
});

const overdueTasksCount = computed(() => {
  const now = new Date();
  return projectTasks.value.filter(task => {
    if (!task.dueDate) return false;
    return new Date(task.dueDate) < now && task.status !== 'completed';
  }).length;
});

// Filtered tasks
const filteredTasks = computed(() => {
  let filtered = projectTasks.value;

  if (taskStatusFilter.value !== 'all') {
    filtered = filtered.filter(task => task.status === taskStatusFilter.value);
  }

  if (taskAssigneeFilter.value !== 'all') {
    filtered = filtered.filter(task => task.assigneeUserId === taskAssigneeFilter.value);
  }

  return filtered;
});

// Get tasks by status for Kanban view
const getTasksByStatus = (status: string) => {
  return filteredTasks.value.filter(task => task.status === status);
};

// Helper functions
const getTaskTypeIcon = (taskType: ActivityType) => {
  switch (taskType) {
    case ActivityType.EMAIL:
      return Mail;
    case ActivityType.CALL:
      return Phone;
    case ActivityType.MEETING:
      return Users;
    case ActivityType.NOTE:
      return FileText;
    case ActivityType.TASK:
      return CheckSquare;
    default:
      return CheckSquare;
  }
};

const getPriorityBadgeClass = (priority: TaskPriority) => {
  switch (priority) {
    case 'urgent':
      return 'bg-red-100 text-red-800';
    case 'high':
      return 'bg-orange-100 text-orange-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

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

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('sv-SE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const formatRelativeDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Tomorrow';
  if (diffInDays === -1) return 'Yesterday';
  if (diffInDays > 0) return `In ${diffInDays} days`;
  return `${Math.abs(diffInDays)} days ago`;
};

// Event handlers
const toggleView = () => {
  viewMode.value = viewMode.value === 'kanban' ? 'list' : 'kanban';
};

const handleEditProject = () => {
  router.push(`/activities/${projectId}/edit`);
};

const handleAddTask = () => {
  router.push(`/activities/${projectId}/tasks/new`);
};

const handleTaskClick = (task: Task) => {
  router.push(`/activities/${projectId}/tasks/${task.taskId}/edit`);
};

// Load project data
const loadProjectData = async () => {
  try {
    loading.value = true;

    const [projectsResponse, tasksResponse, customersResponse] = await Promise.all([
      fetch('/src/assets/data/projects.json').then(r => r.json()),
      fetch('/src/assets/data/tasks.json').then(r => r.json()),
      fetch('/src/assets/data/customers.json').then(r => r.json()),
    ]);

    const projectsData = projectsResponse ?? [];
    const tasksData = tasksResponse ?? [];
    const customersData = customersResponse ?? [];

    // Also load projects from localStorage (newly created projects)
    const localProjects = JSON.parse(localStorage.getItem('mockProjects') || '[]');

    // Combine file-based and localStorage projects, with localStorage taking precedence for duplicates
    const allProjectsData = [...projectsData];
    localProjects.forEach(localProject => {
      const existingIndex = allProjectsData.findIndex(
        project => project.projectId === localProject.projectId
      );
      if (existingIndex !== -1) {
        allProjectsData[existingIndex] = localProject;
      } else {
        allProjectsData.push(localProject);
      }
    });

    // Find the specific project (now searching in both JSON and localStorage)
    const foundProject = allProjectsData.find((p: Project) => p.projectId === projectId);
    if (!foundProject) {
      console.log('Project not found. Looking for:', projectId);
      console.log(
        'Available projects:',
        allProjectsData.map(p => p.projectId)
      );
      toastError('Project not found');
      return;
    }

    // Populate project with customer data
    project.value = {
      ...foundProject,
      customer: customersData.find((c: any) => c.customerId === foundProject.customerId),
      owner: {
        name:
          foundProject.ownerUserId === 'USER-001'
            ? 'Anna Andersson'
            : foundProject.ownerUserId === 'USER-002'
              ? 'Johan Petersson'
              : foundProject.ownerUserId === 'USER-003'
                ? 'Maria Johansson'
                : foundProject.ownerUserId === 'USER-004'
                  ? 'Lars Larsson'
                  : foundProject.ownerUserId === 'USER-005'
                    ? 'Sara Nilsson'
                    : foundProject.ownerUserId === 'USER-006'
                      ? 'Erik Eriksson'
                      : 'Unknown User',
      },
    };

    // Get tasks for this project
    projectTasks.value = tasksData
      .filter((task: Task) => task.projectId === projectId)
      .map((task: Task) => ({
        ...task,
        assignee: {
          name:
            task.assigneeUserId === 'USER-001'
              ? 'Anna Andersson'
              : task.assigneeUserId === 'USER-002'
                ? 'Johan Petersson'
                : task.assigneeUserId === 'USER-003'
                  ? 'Maria Johansson'
                  : task.assigneeUserId === 'USER-004'
                    ? 'Lars Larsson'
                    : task.assigneeUserId === 'USER-005'
                      ? 'Sara Nilsson'
                      : task.assigneeUserId === 'USER-006'
                        ? 'Erik Eriksson'
                        : 'Unknown User',
        },
      }));
  } catch (error: unknown) {
    console.error('Error loading project data:', error);
    toastError('Failed to load project data');
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadProjectData();
});
</script>
