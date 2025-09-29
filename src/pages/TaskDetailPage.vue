<template>
  <div class="min-h-screen bg-gray-50">
    <ComplexDetailPage
      :loading="loading"
      :readonly="readonly"
      :title="pageTitle"
      :breadcrumbs="breadcrumbs"
      :main-fields="mainFields"
      :sub-tables="subTables"
      :data="taskData"
      :original-data="originalTaskData"
      :has-unsaved-changes="hasUnsavedChanges"
      :show-stats="true"
      :stats="taskStats"
      @save="handleSave"
      @back="handleBack"
      @field-change="handleFieldChange"
    >
      <template #actions>
        <!-- Email Actions for email-type tasks -->
        <div v-if="task && task.taskType === 'email'" class="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            :disabled="!emailService.isAuthenticated()"
            @click="openEmailComposer"
          >
            <Mail class="w-4 h-4 mr-1" />
            Send Email
          </Button>
        </div>

        <!-- Calendar Actions for meeting/call tasks -->
        <div
          v-if="task && (task.taskType === 'meeting' || task.taskType === 'call')"
          class="flex items-center gap-2"
        >
          <Button
            variant="outline"
            size="sm"
            :disabled="!calendarService.isAuthenticated()"
            @click="openCalendarComposer"
          >
            <Calendar class="w-4 h-4 mr-1" />
            {{ task.taskType === 'meeting' ? 'Schedule Meeting' : 'Schedule Call' }}
          </Button>
          <Button
            variant="outline"
            size="sm"
            :disabled="!emailService.isAuthenticated()"
            @click="openEmailComposer"
          >
            <Mail class="w-4 h-4 mr-1" />
            Send Email
          </Button>
        </div>

        <!-- General Email Action for other task types -->
        <div
          v-if="task && !['email', 'meeting', 'call'].includes(task.taskType)"
          class="flex items-center gap-2"
        >
          <Button
            variant="outline"
            size="sm"
            :disabled="!emailService.isAuthenticated()"
            @click="openEmailComposer"
          >
            <Mail class="w-4 h-4 mr-1" />
            Send Email
          </Button>
        </div>
      </template>
    </ComplexDetailPage>

    <!-- Email Composer Modal -->
    <EmailComposerModal
      v-model:open="showEmailModal"
      :task="task!"
      :project="relatedProject"
      :customer="relatedCustomer"
      :mode="emailModalMode"
      @sent="handleEmailSent"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Calendar, CheckSquare, Mail } from 'lucide-vue-next';
import ComplexDetailPage from '@/components/templates/ComplexDetailPage.vue';
import EmailComposerModal from '@/components/features/email/EmailComposerModal.vue';
import { Button } from '@/ui/button';
import type { Customer, Project, Task, TaskPriority } from '@/types/domain/entities';
import { ActivityStatus, ActivityType } from '@/types/domain/enums';
import { useToast } from '@/composables/useToast';
import { getUserName, getUserOptions } from '@/utils/userMapping';
import { emailService } from '@/services/emailService';
import { calendarService } from '@/services/calendarService';

const route = useRoute();
const router = useRouter();
const { success: toastSuccess, error: toastError } = useToast();

// Get taskId and optional projectId from route params
const taskId = route.params.taskId as string;
const projectId = route.params.projectId as string | undefined;

// State
const task = ref<Task | null>(null);
const projects = ref<Project[]>([]);
const customers = ref<Customer[]>([]);
const loading = ref(true);
const readonly = ref(false);
const hasUnsavedChanges = ref(false);

// Email modal state
const showEmailModal = ref(false);
const emailModalMode = ref<'email' | 'calendar'>('email');

// Form data
const taskData = ref<any>({});
const originalTaskData = ref<any>({});

// Page configuration
const pageTitle = computed(() => {
  if (taskId === 'new') {
    return 'Create New Task';
  }
  return task.value ? `Task: ${task.value.taskName}` : 'Task Details';
});

const breadcrumbs = computed(() => [
  { label: 'Dashboard', href: '/activities' },
  {
    label: taskId === 'new' ? 'Create New Task' : 'Task Details',
    href: '#',
  },
]);

// Related data for email composer
const relatedProject = computed(() => {
  if (!task.value?.projectId) return undefined;
  return projects.value.find(p => p.projectId === task.value?.projectId);
});

const relatedCustomer = computed(() => {
  if (!relatedProject.value?.customerId) return undefined;
  return customers.value.find(c => c.customerId === relatedProject.value?.customerId);
});

// Form fields configuration
const mainFields = computed(() => [
  {
    key: 'taskName',
    label: 'Task Name',
    type: 'text' as const,
    required: true,
  },
  {
    key: 'projectId',
    label: 'Project',
    type: 'select' as const,
    options: projects.value.map(project => ({
      value: project.projectId,
      label: `${project.projectName} (${project.customer?.customerName || 'No Customer'})`,
    })),
  },
  {
    key: 'assigneeUserId',
    label: 'Assignee',
    type: 'select' as const,
    options: getUserOptions(),
  },
  {
    key: 'taskType',
    label: 'Task Type',
    type: 'select' as const,
    options: [
      { value: 'EMAIL', label: 'Email' },
      { value: 'CALL', label: 'Call' },
      { value: 'MEETING', label: 'Meeting' },
      { value: 'NOTE', label: 'Note' },
      { value: 'TASK', label: 'Task' },
    ],
  },
  {
    key: 'status',
    label: 'Status',
    type: 'select' as const,
    options: [
      { value: 'pending', label: 'Pending' },
      { value: 'in-progress', label: 'In Progress' },
      { value: 'completed', label: 'Completed' },
      { value: 'cancelled', label: 'Cancelled' },
    ],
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
    key: 'dueDate',
    label: 'Due Date',
    type: 'date' as const,
  },
  {
    key: 'description',
    label: 'Description',
    type: 'textarea' as const,
  },
]);

// Sub-tables configuration (empty for tasks)
const subTables = computed(() => []);

// Task statistics
const taskStats = computed(() => [
  {
    label: 'Task Status',
    value: taskData.value.status
      ? taskData.value.status.replace('-', ' ').toUpperCase()
      : 'PENDING',
    change: '',
    changeType: 'neutral' as const,
    icon: CheckSquare,
  },
  {
    label: 'Priority',
    value: taskData.value.priority ? taskData.value.priority.toUpperCase() : 'MEDIUM',
    change: '',
    changeType: 'neutral' as const,
    icon: CheckSquare,
  },
  {
    label: 'Days Until Due',
    value: taskData.value.dueDate ? calculateDaysUntilDue(taskData.value.dueDate) : 'No due date',
    change: '',
    changeType: 'neutral' as const,
    icon: CheckSquare,
  },
]);

// Helper function to calculate days until due
const calculateDaysUntilDue = (dueDate: string): string => {
  const due = new Date(dueDate);
  const now = new Date();
  const diffTime = due.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return `${Math.abs(diffDays)} days overdue`;
  } else if (diffDays === 0) {
    return 'Due today';
  } else {
    return `${diffDays} days`;
  }
};

// Data loading
const loadTaskData = async () => {
  try {
    loading.value = true;

    // Load projects data for form field options
    const projectsResponse = await fetch('/src/assets/data/projects.json').then(r => r.json());
    const projectsData = (projectsResponse ?? []) as Project[];

    // Also load projects from localStorage (newly created projects)
    const localProjects = JSON.parse(localStorage.getItem('mockProjects') ?? '[]') as Project[];

    // Combine file-based and localStorage projects
    const allProjectsData = [...projectsData, ...localProjects];

    // Load customer data to populate project names
    const customersResponse = await fetch('/src/assets/data/customers.json').then(r => r.json());
    const customersData = customersResponse ?? [];
    customers.value = customersData;

    // Populate customer data in projects
    projects.value = allProjectsData.map(project => ({
      ...project,
      customer: customersData.find((c: any) => c.customerId === project.customerId),
    }));

    // Handle new task creation
    if (taskId === 'new') {
      const initialProjectId = (route.query.projectId as string) || '';

      // Create a new task template
      task.value = {
        taskId: 'new',
        taskName: '',
        description: '',
        taskType: ActivityType.TASK,
        status: 'pending',
        priority: 'medium' as TaskPriority,
        assigneeUserId: 'USER-001', // Default to first user
        projectId: initialProjectId,
        dueDate: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        assignee: {
          userId: 'USER-001',
          name: 'Anna Andersson',
        },
      };

      // Set form data for new task
      taskData.value = {
        taskName: '',
        description: '',
        taskType: 'TASK',
        status: 'pending',
        priority: 'medium',
        assigneeUserId: 'USER-001',
        projectId: initialProjectId,
        dueDate: '',
      };

      originalTaskData.value = { ...taskData.value };
      loading.value = false;
      return;
    }

    // Find the specific task
    const tasksResponse = await fetch('/src/assets/data/tasks.json').then(r => r.json());
    const tasksData = (tasksResponse ?? []) as Task[];

    // Also load tasks from localStorage (newly created and edited tasks)
    const localTasks = JSON.parse(localStorage.getItem('mockTasks') ?? '[]') as Task[];

    // Combine file-based and localStorage tasks, with localStorage taking precedence for duplicates
    const allTasksData = [...tasksData];
    localTasks.forEach(localTask => {
      const existingIndex = allTasksData.findIndex(task => task.taskId === localTask.taskId);
      if (existingIndex !== -1) {
        // Update existing task with localStorage version (edited task)
        allTasksData[existingIndex] = localTask;
        console.log('TaskDetailPage: Using localStorage version of task:', localTask.taskId);
      } else {
        // Add new task from localStorage
        allTasksData.push(localTask);
        console.log('TaskDetailPage: Adding new task from localStorage:', localTask.taskId);
      }
    });

    const foundTask = allTasksData.find((t: Task) => t.taskId === taskId);

    if (!foundTask) {
      toastError('Task not found');
      router.push('/activities');
      return;
    }

    task.value = foundTask;
    console.log('TaskDetailPage: Loaded task data:', task.value);
    console.log(
      'TaskDetailPage: Assignee mapping - ID:',
      task.value.assigneeUserId,
      'Name:',
      getUserName(task.value.assigneeUserId)
    );

    // Set form data for existing task
    taskData.value = {
      taskName: task.value.taskName,
      description: task.value.description || '',
      taskType: task.value.taskType ? task.value.taskType.toUpperCase() : 'TASK', // Convert to uppercase for form
      status: task.value.status,
      priority: task.value.priority,
      assigneeUserId: task.value.assigneeUserId,
      projectId: task.value.projectId,
      dueDate: task.value.dueDate ? new Date(task.value.dueDate).toISOString().split('T')[0] : '',
    };

    console.log('TaskDetailPage: Form data populated:', taskData.value);

    originalTaskData.value = { ...taskData.value };
    loading.value = false;
  } catch (error) {
    console.error('Error loading task data:', error);
    toastError('Failed to load task data');
    loading.value = false;
  }
};

// Save functionality
const handleSave = async () => {
  try {
    console.log('Saving task changes:', taskData.value);

    if (taskId === 'new') {
      // Generate a new task ID
      const newTaskId = `TASK-${Date.now().toString().slice(-6)}`;

      // Create new task object
      const newTask: Task = {
        taskId: newTaskId,
        taskName: taskData.value.taskName,
        description: taskData.value.description || '',
        taskType: taskData.value.taskType.toLowerCase() as ActivityType,
        status: taskData.value.status,
        priority: taskData.value.priority as TaskPriority,
        assigneeUserId: taskData.value.assigneeUserId,
        projectId: taskData.value.projectId,
        dueDate: taskData.value.dueDate || null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        assignee: {
          userId: taskData.value.assigneeUserId,
          name: getUserName(taskData.value.assigneeUserId),
        },
      };

      // In a real app, this would be an API call to create the task
      console.log('Creating new task:', newTask);

      // For demo purposes, we store it in localStorage
      const existingTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
      existingTasks.push(newTask);
      localStorage.setItem('mockTasks', JSON.stringify(existingTasks));

      toastSuccess('Task created successfully');

      // Reset unsaved changes flag and navigate back
      hasUnsavedChanges.value = false;

      // Navigate back to dashboard
      router.go(-1);
    } else {
      // Update existing task
      const updatedTask: Task = {
        ...task.value!,
        taskName: taskData.value.taskName,
        description: taskData.value.description || '',
        taskType: taskData.value.taskType.toLowerCase() as ActivityType,
        status: taskData.value.status,
        priority: taskData.value.priority as TaskPriority,
        assigneeUserId: taskData.value.assigneeUserId,
        projectId: taskData.value.projectId,
        dueDate: taskData.value.dueDate || null,
        updatedAt: new Date().toISOString(),
        assignee: {
          userId: taskData.value.assigneeUserId,
          name: getUserName(taskData.value.assigneeUserId),
        },
      };

      // Update in localStorage
      const existingTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
      const taskIndex = existingTasks.findIndex((t: Task) => t.taskId === taskId);

      if (taskIndex !== -1) {
        // Update existing task in localStorage
        existingTasks[taskIndex] = updatedTask;
      } else {
        // Add task to localStorage if not found (originally from JSON file)
        existingTasks.push(updatedTask);
      }
      localStorage.setItem('mockTasks', JSON.stringify(existingTasks));
      console.log('Updated task in localStorage:', updatedTask);

      toastSuccess('Task updated successfully');
      originalTaskData.value = { ...taskData.value };
      hasUnsavedChanges.value = false;

      // Navigate back to dashboard to see the changes
      router.go(-1);
    }
  } catch (error) {
    console.error('Error saving task:', error);
    toastError(taskId === 'new' ? 'Failed to create task' : 'Failed to save task changes');
  }
};

// Back navigation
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

// Field change handler
const handleFieldChange = (key: string, value: unknown) => {
  taskData.value[key] = value;

  // Check if there are changes compared to original data
  const hasChanges = Object.keys(taskData.value).some(
    key => taskData.value[key] !== originalTaskData.value[key]
  );
  hasUnsavedChanges.value = hasChanges;
};

// Email and calendar methods
const openEmailComposer = () => {
  emailModalMode.value = 'email';
  showEmailModal.value = true;
};

const openCalendarComposer = () => {
  emailModalMode.value = 'calendar';
  showEmailModal.value = true;
};

const handleEmailSent = (success: boolean) => {
  if (success) {
    // Optionally update task status or add a note
    toastSuccess('Email sent successfully!');
  }
};

// Lifecycle
onMounted(() => {
  loadTaskData();
});
</script>
