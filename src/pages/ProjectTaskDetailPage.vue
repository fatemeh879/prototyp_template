<template>
  <div v-bind="$attrs">
    <div v-if="loading" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>

    <div v-else-if="!project" class="text-center py-12">
      <p class="text-muted-foreground">Project not found</p>
      <Button class="mt-4" @click="router.push('/activities')">Back to Projects</Button>
    </div>

    <ComplexDetailPage
      v-else
      :title="pageTitle"
      :data="projectData"
      :breadcrumbs="breadcrumbs"
      :show-stats="true"
      :stats="projectStats"
      :main-fields="mainFields"
      :sidebar-fields="sidebarFields"
      :sub-tables="subTables"
      description-title="Project Description"
      :description-sections="descriptionSections"
      :readonly="readonly"
      :has-unsaved-changes="hasUnsavedChanges"
      :original-data="originalProjectData"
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
    >
      <!-- Email/Calendar Action Buttons -->
      <template #actions>
        <div class="flex gap-2">
          <Button
            v-if="selectedTask && ['email', 'call', 'meeting'].includes(selectedTask.taskType)"
            variant="outline"
            size="sm"
            @click="openEmailComposer"
          >
            <Mail class="w-4 h-4 mr-2" />
            Send Email
          </Button>
        </div>
      </template>
    </ComplexDetailPage>

    <!-- Task Dialog -->
    <Dialog v-model:open="showTaskDialog">
      <DialogContent class="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {{ taskDialogMode === 'create' ? 'Add New Task' : 'Edit Task' }}
          </DialogTitle>
        </DialogHeader>

        <TaskForm
          :initial-data="editingTask"
          :mode="taskDialogMode"
          @save="handleSaveTask"
          @cancel="handleCancelTask"
        />
      </DialogContent>
    </Dialog>

    <!-- Email Composer Modal -->
    <EmailComposerModal
      :open="showEmailModal"
      :task="selectedTask"
      :project="project"
      :customer="relatedCustomer"
      :mode="emailModalMode"
      @update:open="showEmailModal = $event"
      @email-sent="handleEmailSent"
    />
  </div>
</template>

<script setup lang="ts">
// Disable automatic attribute inheritance since we have multiple root elements
defineOptions({
  inheritAttrs: false,
});
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  AlertTriangle,
  Calendar,
  CheckSquare,
  Clock,
  FileText,
  Mail,
  Phone,
  User,
  Users,
} from 'lucide-vue-next';
import ComplexDetailPage from '@/components/templates/ComplexDetailPage.vue';
import { Button } from '@/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/ui/dialog';
import TaskForm from '@/components/forms/TaskForm.vue';
import type { Project, Task, TaskPriority } from '@/types/domain/entities';
import { ActivityStatus, ActivityType } from '@/types/domain/enums';
import { useToast } from '@/composables/useToast';
import EmailComposerModal from '@/components/features/email/EmailComposerModal.vue';
import { calendarService } from '@/services/calendarService';

const route = useRoute();
const router = useRouter();
const { success: toastSuccess, error: toastError } = useToast();

const projectId = route.params.projectId as string;

// State
const project = ref<Project | null>(null);
const projectTasks = ref<Task[]>([]);
const unsavedTasks = ref<Task[]>([]); // Tasks added before project is saved
const customers = ref<any[]>([]);
const loading = ref(true);
const readonly = ref(false);
const hasUnsavedChanges = ref(false);
const showTaskDialog = ref(false);
const taskDialogMode = ref<'create' | 'edit'>('create');
const editingTask = ref<Task | null>(null);

// Email and Calendar state
const selectedTask = ref<Task | null>(null);
const showEmailModal = ref(false);
const emailModalMode = ref<'email' | 'calendar'>('email');

// Project data for the form
const projectData = ref<Record<string, unknown>>({});
const originalProjectData = ref<Record<string, unknown>>({});

// Computed properties
const pageTitle = computed(() => {
  if (projectId === 'new') {
    return 'Create New Project';
  }
  return `Project: ${project.value?.projectName || 'Loading...'}`;
});

const relatedCustomer = computed(() => {
  if (!project.value?.customerId) return null;
  return customers.value.find(c => c.customerId === project.value?.customerId) || null;
});

const breadcrumbs = computed(() => [
  { label: 'Home', to: '/home' },
  { label: 'Projects', to: '/activities' },
  {
    label: projectId === 'new' ? 'Create New Project' : project.value?.projectName || 'Project',
    to: `/activities/${projectId}`,
    isCurrentPage: true,
  },
]);

// Project statistics
const projectStats = computed(() => [
  {
    label: 'Total Tasks',
    value: allTasks.value.length.toString(),
    change: unsavedTasks.value.length > 0 ? `+${unsavedTasks.value.length} unsaved` : '+0',
    changeType: unsavedTasks.value.length > 0 ? ('positive' as const) : ('neutral' as const),
    icon: CheckSquare,
  },
  {
    label: 'Due Today',
    value: todayTasksCount.value.toString(),
    change: todayTasksCount.value > 0 ? `+${todayTasksCount.value}` : '0',
    changeType: todayTasksCount.value > 0 ? ('negative' as const) : ('neutral' as const),
    icon: Clock,
  },
  {
    label: 'This Week',
    value: weekTasksCount.value.toString(),
    change: weekTasksCount.value > 0 ? `+${weekTasksCount.value}` : '0',
    changeType: weekTasksCount.value > 0 ? ('positive' as const) : ('neutral' as const),
    icon: Calendar,
  },
  {
    label: 'Overdue',
    value: overdueTasksCount.value.toString(),
    change: overdueTasksCount.value > 0 ? `+${overdueTasksCount.value}` : '0',
    changeType: overdueTasksCount.value > 0 ? ('negative' as const) : ('positive' as const),
    icon: AlertTriangle,
  },
]);

// Task count calculations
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

  return allTasks.value.filter(task => {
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

  return allTasks.value.filter(task => {
    if (!task.dueDate) return false;
    const taskDate = new Date(task.dueDate);
    return taskDate >= startOfWeek && taskDate <= endOfWeek;
  }).length;
});

const overdueTasksCount = computed(() => {
  const now = new Date();
  return allTasks.value.filter(task => {
    if (!task.dueDate || task.status === 'completed') return false;
    return new Date(task.dueDate) < now;
  }).length;
});

// Form fields configuration
const mainFields = computed(() => [
  {
    key: 'projectName',
    label: 'Project Name',
    type: 'text' as const,
    required: true,
  },
  {
    key: 'customerId',
    label: 'Customer',
    type: 'select' as const,
    options: customers.value.map(customer => ({
      value: customer.customerId,
      label: customer.customerName,
    })),
  },
  {
    key: 'ownerName',
    label: 'Project Owner',
    type: 'text' as const,
    readonly: true,
  },
  {
    key: 'status',
    label: 'Status',
    type: 'select' as const,
    readonly: projectId === 'new' && route.query.status, // Readonly when creating from specific column
    options: [
      { value: 'inquiry', label: 'Inquiry' },
      { value: 'quote', label: 'Quote' },
      { value: 'delivery', label: 'Delivery' },
      { value: 'completed', label: 'Completed' },
    ],
  },
]);

const sidebarFields = computed(() => [
  {
    key: 'startDate',
    label: 'Start Date',
    type: 'date' as const,
  },
  {
    key: 'estimatedEndDate',
    label: 'End Date',
    type: 'date' as const,
  },
  {
    key: 'description',
    label: 'Description',
    type: 'textarea' as const,
  },
]);

// Combined tasks (saved + unsaved)
const allTasks = computed(() => {
  if (projectId === 'new') {
    // For new projects, only show unsaved tasks
    return unsavedTasks.value;
  }
  // For existing projects, combine saved and unsaved tasks
  return [...projectTasks.value, ...unsavedTasks.value];
});

// Sub-tables configuration - focused on tasks
const subTables = computed(() => [
  {
    key: 'tasks',
    title: 'Project Tasks',
    icon: CheckSquare,
    allowAdd: true,
    allowEdit: true,
    allowDelete: true,
    columns: [
      { key: 'taskName', label: 'Task Name', sortable: true },
      { key: 'taskType', label: 'Type', sortable: true, class: 'hidden sm:table-cell' },
      { key: 'assigneeName', label: 'Assignee', sortable: true, class: 'hidden sm:table-cell' },
      { key: 'status', label: 'Status', sortable: true, class: 'hidden md:table-cell' },
      { key: 'priority', label: 'Priority', sortable: true, class: 'hidden md:table-cell' },
      { key: 'dueDate', label: 'Due Date', sortable: true, class: 'hidden lg:table-cell' },
    ],
    data: allTasks.value.map((task, index) => ({
      ...task,
      // Add a unique key to help with reactivity
      _reactiveKey: `${task.taskId}-${index}-${allTasks.value.length}`,
      assigneeName: task.assignee?.name || 'Unassigned',
      dueDate: task.dueDate ? formatDate(task.dueDate) : '-',
      taskType: getTaskTypeLabel(task.taskType),
      // Mark unsaved tasks visually
      _isUnsaved: unsavedTasks.value.some(ut => ut.taskId === task.taskId),
    })),
  },
]);

// Description sections
const descriptionSections = computed(() => [
  {
    title: 'Project Overview',
    paragraphs: [project.value?.description || 'No description available for this project.'],
  },
]);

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

const getTaskTypeLabel = (taskType: ActivityType | string) => {
  // Handle both enum values and string values
  const typeString = typeof taskType === 'string' ? taskType.toLowerCase() : taskType;

  switch (typeString) {
    case ActivityType.EMAIL:
    case 'email':
      return 'Email';
    case ActivityType.CALL:
    case 'call':
      return 'Call';
    case ActivityType.MEETING:
    case 'meeting':
      return 'Meeting';
    case ActivityType.NOTE:
    case 'note':
      return 'Note';
    case ActivityType.TASK:
    case 'task':
      return 'Task';
    default:
      return 'Task';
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
const handleSave = async () => {
  try {
    console.log('Saving project changes:', projectData.value);

    if (projectId === 'new') {
      // Generate a new project ID
      const newProjectId = `PROJ-${Date.now().toString().slice(-6)}`;

      // Create new project object
      const newProject = {
        ...projectData.value,
        projectId: newProjectId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // In a real app, this would be an API call to create the project
      console.log('Creating new project:', newProject);

      // For demo purposes, we could store it in localStorage
      const existingProjects = JSON.parse(localStorage.getItem('mockProjects') || '[]');
      existingProjects.push(newProject);
      localStorage.setItem('mockProjects', JSON.stringify(existingProjects));

      // Save unsaved tasks with the new project ID
      if (unsavedTasks.value.length > 0) {
        const tasksToSave = unsavedTasks.value.map(task => ({
          ...task,
          projectId: newProjectId, // Update with actual project ID
        }));

        const existingTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
        existingTasks.push(...tasksToSave);
        localStorage.setItem('mockTasks', JSON.stringify(existingTasks));
      }

      toastSuccess(
        `Project created successfully${unsavedTasks.value.length > 0 ? ` with ${unsavedTasks.value.length} tasks` : ''}`
      );

      // Reset unsaved changes flag and clear unsaved tasks after successful save
      hasUnsavedChanges.value = false;
      unsavedTasks.value = [];

      // Replace current URL with the new project's detail page (preserves browser history)
      router.replace(`/activities/${newProjectId}`);
    } else {
      // Update existing project
      const updatedProject = {
        ...project.value,
        ...projectData.value,
        updatedAt: new Date().toISOString(),
      };

      // Update in localStorage (for projects created via the app)
      const existingProjects = JSON.parse(localStorage.getItem('mockProjects') || '[]');
      const projectIndex = existingProjects.findIndex((p: any) => p.projectId === projectId);

      if (projectIndex !== -1) {
        existingProjects[projectIndex] = updatedProject;
        localStorage.setItem('mockProjects', JSON.stringify(existingProjects));
        console.log('Updated project in localStorage:', updatedProject);
      } else {
        // If not in localStorage, it might be from the JSON file, so add it to localStorage for override
        existingProjects.push(updatedProject);
        localStorage.setItem('mockProjects', JSON.stringify(existingProjects));
        console.log('Added updated project to localStorage:', updatedProject);
      }

      toastSuccess('Project updated successfully');
      originalProjectData.value = { ...projectData.value };
      hasUnsavedChanges.value = false;

      // Navigate back to dashboard to see the changes
      router.go(-1);
    }
  } catch (error) {
    console.error('Error saving project:', error);
    toastError(projectId === 'new' ? 'Failed to create project' : 'Failed to save project changes');
  }
};

const handleDelete = async () => {
  if (
    confirm(
      'Are you sure you want to delete this project? This action cannot be undone and will delete all associated tasks.'
    )
  ) {
    try {
      console.log('Deleting project:', projectId);

      // In a real app, this would be an API call
      // await deleteProject(projectId);

      toastSuccess('Project deleted successfully');
      router.push('/activities');
    } catch (error) {
      console.error('Error deleting project:', error);
      toastError('Failed to delete project');
    }
  }
};

const handleBack = () => {
  if (hasUnsavedChanges.value) {
    if (confirm('You have unsaved changes. Are you sure you want to go back?')) {
      // Use browser history to go back to previous page
      router.go(-1);
    }
  } else {
    // Use browser history to go back to previous page
    router.go(-1);
  }
};

const handleDiscardChanges = () => {
  projectData.value = { ...originalProjectData.value };
  hasUnsavedChanges.value = false;
  toastSuccess('Changes discarded');
};

const handleFieldChange = (key: string, value: unknown) => {
  console.log('Field changed:', key, value);
  (projectData.value as any)[key] = value;
};

const handleAddSubItem = (tableKey: string) => {
  if (tableKey === 'tasks') {
    // Open task dialog for both new and existing projects
    taskDialogMode.value = 'create';
    editingTask.value = null;
    showTaskDialog.value = true;
  }
};

const handleEditSubItem = (tableKey: string, item: Record<string, unknown>) => {
  if (tableKey === 'tasks') {
    router.push(`/activities/${projectId}/tasks/${item.taskId}/edit`);
  }
};

const handleDeleteSubItem = async (tableKey: string, item: Record<string, unknown>) => {
  if (tableKey === 'tasks') {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        console.log('Deleting task:', item.taskId);

        // In a real app, this would be an API call
        // await deleteTask(item.taskId);

        // For demo purposes, remove from localStorage
        const existingTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
        const filteredTasks = existingTasks.filter((t: any) => t.taskId !== item.taskId);
        localStorage.setItem('mockTasks', JSON.stringify(filteredTasks));

        toastSuccess('Task deleted successfully');
        await loadProjectData(); // Reload to update the list
      } catch (error) {
        console.error('Error deleting task:', error);
        toastError('Failed to delete task');
      }
    }
  }
};

const handleSubItemClick = (tableKey: string, item: Record<string, unknown>) => {
  if (tableKey === 'tasks') {
    // Set selected task for email/calendar actions
    const task = allTasks.value.find(t => t.taskId === item.taskId);
    if (task) {
      selectedTask.value = task;
    }
    router.push(`/activities/${projectId}/tasks/${item.taskId}/edit`);
  }
};

// Email and Calendar functions
const openEmailComposer = () => {
  if (selectedTask.value) {
    emailModalMode.value = 'email';
    showEmailModal.value = true;
  }
};

const handleEmailSent = () => {
  showEmailModal.value = false;
  // Could add success notification here
};

const handleChangesDetected = (hasChanges: boolean) => {
  hasUnsavedChanges.value = hasChanges;
};

// Task dialog functions
const handleSaveTask = async (taskData: any) => {
  const newTask: Task = {
    taskId: `TASK-${Date.now()}`,
    taskName: taskData.taskName,
    description: taskData.description || '',
    taskType: taskData.taskType,
    status: taskData.status || 'pending',
    priority: taskData.priority || 'medium',
    assigneeUserId: taskData.assigneeUserId || 'USER-001',
    projectId: projectId === 'new' ? 'TEMP-PROJECT' : projectId,
    dueDate: taskData.dueDate || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    assignee: {
      name:
        taskData.assigneeUserId === 'USER-001'
          ? 'Anna Andersson'
          : taskData.assigneeUserId === 'USER-002'
            ? 'Johan Petersson'
            : taskData.assigneeUserId === 'USER-003'
              ? 'Maria Johansson'
              : taskData.assigneeUserId === 'USER-004'
                ? 'Lars Larsson'
                : taskData.assigneeUserId === 'USER-005'
                  ? 'Sara Nilsson'
                  : taskData.assigneeUserId === 'USER-006'
                    ? 'Erik Eriksson'
                    : 'Unknown User',
    },
  };

  if (taskDialogMode.value === 'create') {
    if (projectId === 'new') {
      // For new projects, store in unsavedTasks until project is saved
      unsavedTasks.value.push(newTask);
      hasUnsavedChanges.value = true;
    } else {
      // For existing projects, save task immediately to localStorage
      const existingTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
      const taskWithProjectId = { ...newTask, projectId };
      existingTasks.push(taskWithProjectId);
      localStorage.setItem('mockTasks', JSON.stringify(existingTasks));
      console.log('Saved new task to localStorage:', taskWithProjectId);

      // Also add to local tasks array for immediate display
      projectTasks.value.push(taskWithProjectId);
    }
    toastSuccess('Task added successfully');

    // Create calendar reminder if task has due date
    if (newTask.dueDate) {
      try {
        const calendarResult = await calendarService.createTaskReminder(
          newTask,
          project.value || undefined,
          relatedCustomer.value || undefined
        );

        if (calendarResult.success) {
          toastSuccess('Calendar reminder created in Outlook!');
        } else {
          console.warn('Failed to create calendar reminder:', calendarResult.error);
          // Don't show error to user as the task was saved successfully
        }
      } catch (error) {
        console.warn('Calendar service error:', error);
        // Don't show error to user as the task was saved successfully
      }
    }
  } else if (editingTask.value) {
    // Handle edit mode
    const updatedTask = { ...newTask, taskId: editingTask.value.taskId };

    if (projectId === 'new') {
      // For new projects, update in unsavedTasks
      const index = unsavedTasks.value.findIndex(t => t.taskId === editingTask.value?.taskId);
      if (index !== -1) {
        unsavedTasks.value[index] = updatedTask;
      }
      hasUnsavedChanges.value = true;
    } else {
      // For existing projects, update in localStorage and local tasks
      const existingTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
      const taskIndex = existingTasks.findIndex((t: any) => t.taskId === editingTask.value?.taskId);

      if (taskIndex !== -1) {
        existingTasks[taskIndex] = { ...updatedTask, projectId };
        localStorage.setItem('mockTasks', JSON.stringify(existingTasks));
        console.log('Updated task in localStorage:', updatedTask);
      }

      // Also update in local tasks array for immediate display
      const localIndex = projectTasks.value.findIndex(t => t.taskId === editingTask.value?.taskId);
      if (localIndex !== -1) {
        projectTasks.value[localIndex] = { ...updatedTask, projectId };
      }
    }
    toastSuccess('Task updated successfully');

    // Create/update calendar reminder if task has due date
    if (updatedTask.dueDate) {
      try {
        const calendarResult = await calendarService.createTaskReminder(
          updatedTask,
          project.value || undefined,
          relatedCustomer.value || undefined
        );

        if (calendarResult.success) {
          toastSuccess('Calendar reminder updated in Outlook!');
        } else {
          console.warn('Failed to update calendar reminder:', calendarResult.error);
          // Don't show error to user as the task was updated successfully
        }
      } catch (error) {
        console.warn('Calendar service error:', error);
        // Don't show error to user as the task was updated successfully
      }
    }
  }

  showTaskDialog.value = false;
};

const handleCancelTask = () => {
  showTaskDialog.value = false;
  editingTask.value = null;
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

    // Store customers data for form field options
    customers.value = customersData;
    console.log('Loaded customers:', customers.value.length, customers.value);

    // Handle new project creation
    if (projectId === 'new') {
      const initialStatus = (route.query.status as string) || 'inquiry';

      // Map lowercase status from URL to uppercase enum values
      const statusMapping: Record<string, ActivityStatus> = {
        inquiry: ActivityStatus.INQUIRY,
        quote: ActivityStatus.QUOTE,
        delivery: ActivityStatus.DELIVERY,
        completed: ActivityStatus.COMPLETED,
      };

      console.log('Initial status from URL:', initialStatus);
      console.log('Mapped status:', statusMapping[initialStatus.toLowerCase()]);

      // Create a new project template
      project.value = {
        projectId: 'new',
        projectName: '',
        customerId: '',
        description: '',
        status: statusMapping[initialStatus.toLowerCase()] || ActivityStatus.INQUIRY,
        ownerUserId: 'USER-001', // Default to first user
        startDate: new Date().toISOString().split('T')[0],
        estimatedEndDate: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        customer: null,
        owner: { name: 'Anna Andersson' },
        quote: null,
      };

      projectTasks.value = [];
      readonly.value = false; // Enable editing for new projects

      // Set up project data for the form (new project)
      projectData.value = {
        projectName: '',
        customerId: '',
        status: project.value.status,
        ownerName: project.value.owner?.name || 'Anna Andersson',
        startDate: project.value.startDate || '',
        estimatedEndDate: project.value.estimatedEndDate || '',
        description: project.value.description || '',
      };

      originalProjectData.value = { ...projectData.value };
      loading.value = false;
      return;
    }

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

    // Get tasks for this project from JSON file
    const allTasks = tasksData.filter((task: Task) => task.projectId === projectId);

    // Also load tasks from localStorage (newly created/updated tasks)
    const localStorageTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
    const projectLocalTasks = localStorageTasks.filter(
      (task: Task) => task.projectId === projectId
    );

    // Merge tasks: localStorage tasks override JSON tasks with same ID
    const taskMap = new Map();

    // First add JSON tasks
    allTasks.forEach(task => taskMap.set(task.taskId, task));

    // Then add/override with localStorage tasks
    projectLocalTasks.forEach((task: Task) => taskMap.set(task.taskId, task));

    // Convert back to array and add assignee names
    projectTasks.value = Array.from(taskMap.values()).map((task: Task) => ({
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

    console.log(`Loaded ${projectTasks.value.length} tasks for project ${projectId}:`, {
      jsonTasks: allTasks.length,
      localStorageTasks: projectLocalTasks.length,
      totalTasks: projectTasks.value.length,
    });

    // Set up project data for the form
    projectData.value = {
      projectName: project.value.projectName,
      customerId: project.value.customerId || '',
      status: project.value.status,
      ownerName: project.value.owner?.name || 'Unknown Owner',
      startDate: project.value.startDate || '',
      estimatedEndDate: project.value.estimatedEndDate || '',
      description: project.value.description || '',
    };

    originalProjectData.value = { ...projectData.value };
  } catch (error: unknown) {
    console.error('Error loading project data:', error);
    toastError('Failed to load project data');
  } finally {
    loading.value = false;
  }
};

// Watch for route changes to reload data when returning from task creation/editing
watch(
  () => route.fullPath,
  (newPath, oldPath) => {
    // Only reload if we're returning to the project detail page from a sub-route
    if (
      newPath === `/activities/${projectId}` &&
      oldPath?.includes(`/activities/${projectId}/tasks`)
    ) {
      console.log('Returning from task page, reloading data...');
      loadProjectData();
    }
  }
);

// Also reload data when the component becomes visible again (browser navigation)
let isVisible = true;

const handleVisibilityChange = () => {
  if (!document.hidden && !isVisible) {
    console.log('Page became visible, reloading data...');
    loadProjectData();
  }
  isVisible = !document.hidden;
};

onMounted(() => {
  loadProjectData();

  // Check if we should automatically open the add task dialog
  if (route.query.addTask === 'true') {
    // Wait for the project data to load first
    setTimeout(() => {
      taskDialogMode.value = 'create';
      editingTask.value = null;
      showTaskDialog.value = true;

      // Remove the query parameter from the URL without triggering a navigation
      router.replace({
        name: route.name!,
        params: route.params,
        query: { ...route.query, addTask: undefined },
      });
    }, 100);
  }

  // Listen for visibility changes to reload data when user returns to tab
  document.addEventListener('visibilitychange', handleVisibilityChange);
});

// Cleanup event listener
onUnmounted(() => {
  document.removeEventListener('visibilitychange', handleVisibilityChange);
});

// Expose refresh function for debugging
const refreshData = () => {
  console.log('Manual refresh triggered');
  loadProjectData();
};

// Make refresh function available in console for debugging
if (typeof window !== 'undefined') {
  (window as any).refreshProjectData = refreshData;

  // Also provide a function to clear localStorage tasks for testing
  (window as any).clearMockTasks = () => {
    localStorage.removeItem('mockTasks');
    console.log('Mock tasks cleared from localStorage');
    refreshData();
  };

  // Function to view current mock tasks
  (window as any).viewMockTasks = () => {
    const tasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
    console.log('Current mock tasks in localStorage:', tasks);
    return tasks;
  };
}
</script>
