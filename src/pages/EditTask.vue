<template>
  <div>
    <StandardHeader :title="`Edit Task: ${task?.taskName || ''}`" :breadcrumbs="breadcrumbs" />

    <div v-if="loading" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>

    <div v-else-if="!task || !project" class="text-center py-12">
      <p class="text-muted-foreground">Task or project not found</p>
      <Button class="mt-4" @click="router.push('/activities')">Back to Projects</Button>
    </div>

    <div v-else class="p-6 max-w-2xl mx-auto">
      <form class="space-y-6" @submit.prevent="handleSubmit">
        <div class="bg-white rounded-lg border p-6">
          <h2 class="text-heading-sm font-semibold mb-4">Task Details</h2>

          <!-- Task Name -->
          <div class="space-y-2">
            <label for="taskName" class="text-form-label font-medium text-foreground">
              Task Name
              <span class="text-destructive">*</span>
            </label>
            <Input
              id="taskName"
              v-model="form.taskName"
              placeholder="Enter task name"
              :class="{ 'border-destructive': errors.taskName }"
              required
            />
            <p v-if="errors.taskName" class="text-caption text-destructive">
              {{ errors.taskName }}
            </p>
          </div>

          <!-- Description -->
          <div class="space-y-2">
            <label for="description" class="text-form-label font-medium text-foreground">
              Description
            </label>
            <Textarea
              id="description"
              v-model="form.description"
              placeholder="Enter task description (optional)"
              rows="3"
            />
          </div>

          <!-- Task Type -->
          <div class="space-y-2">
            <label for="taskType" class="text-form-label font-medium text-foreground">
              Task Type
              <span class="text-destructive">*</span>
            </label>
            <Select v-model="form.taskType" required>
              <SelectTrigger :class="{ 'border-destructive': errors.taskType }">
                <SelectValue placeholder="Select task type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="call">Call</SelectItem>
                <SelectItem value="meeting">Meeting</SelectItem>
                <SelectItem value="note">Note</SelectItem>
                <SelectItem value="task">Task</SelectItem>
              </SelectContent>
            </Select>
            <p v-if="errors.taskType" class="text-caption text-destructive">
              {{ errors.taskType }}
            </p>
          </div>

          <!-- Priority -->
          <div class="space-y-2">
            <label for="priority" class="text-form-label font-medium text-foreground">
              Priority
              <span class="text-destructive">*</span>
            </label>
            <Select v-model="form.priority" required>
              <SelectTrigger :class="{ 'border-destructive': errors.priority }">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
            <p v-if="errors.priority" class="text-caption text-destructive">
              {{ errors.priority }}
            </p>
          </div>

          <!-- Assignee -->
          <div class="space-y-2">
            <label for="assigneeUserId" class="text-form-label font-medium text-foreground">
              Assignee
              <span class="text-destructive">*</span>
            </label>
            <Select v-model="form.assigneeUserId" required>
              <SelectTrigger :class="{ 'border-destructive': errors.assigneeUserId }">
                <SelectValue placeholder="Select assignee" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="user in users" :key="user.userId" :value="user.userId">
                  {{ user.name }}
                </SelectItem>
              </SelectContent>
            </Select>
            <p v-if="errors.assigneeUserId" class="text-caption text-destructive">
              {{ errors.assigneeUserId }}
            </p>
          </div>

          <!-- Due Date -->
          <div class="space-y-2">
            <label for="dueDate" class="text-form-label font-medium text-foreground">
              Due Date
            </label>
            <Input id="dueDate" v-model="form.dueDate" type="datetime-local" />
          </div>

          <!-- Status -->
          <div class="space-y-2">
            <label for="status" class="text-form-label font-medium text-foreground">Status</label>
            <Select v-model="form.status">
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inquiry">To Do</SelectItem>
                <SelectItem value="quote">In Progress</SelectItem>
                <SelectItem value="delivery">Review</SelectItem>
                <SelectItem value="completed">Done</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <!-- Completion Date (auto-filled when status is completed) -->
          <div v-if="form.status === 'completed'" class="space-y-2">
            <label for="completedDate" class="text-form-label font-medium text-foreground">
              Completed Date
            </label>
            <Input id="completedDate" v-model="form.completedDate" type="datetime-local" readonly />
          </div>
        </div>

        <!-- Actions -->
        <div class="flex justify-between">
          <Button
            type="button"
            variant="destructive"
            :disabled="isSubmitting"
            @click="handleDelete"
          >
            Delete Task
          </Button>
          <div class="flex gap-3">
            <Button type="button" variant="outline" @click="handleCancel">Cancel</Button>
            <Button type="submit" :disabled="isSubmitting">
              <div
                v-if="isSubmitting"
                class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
              ></div>
              {{ isSubmitting ? 'Saving...' : 'Save Changes' }}
            </Button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import type { Project, Task } from '@/types/domain/entities';
import { useToast } from '@/composables/useToast';

const route = useRoute();
const router = useRouter();
const { success: toastSuccess, error: toastError } = useToast();

const projectId = route.params.projectId as string;
const taskId = route.params.taskId as string;

// State
const project = ref<Project | null>(null);
const task = ref<Task | null>(null);
const loading = ref(true);
const isSubmitting = ref(false);
const errors = reactive<Record<string, string>>({});

// Form data
const form = reactive({
  taskName: '',
  description: '',
  taskType: 'task',
  priority: 'medium',
  status: 'inquiry',
  assigneeUserId: '',
  dueDate: '',
  completedDate: '',
});

// Data
const users = ref<{ userId: string; name: string }[]>([
  { userId: 'USER-001', name: 'Anna Andersson' },
  { userId: 'USER-002', name: 'Johan Petersson' },
  { userId: 'USER-003', name: 'Maria Johansson' },
  { userId: 'USER-004', name: 'Lars Larsson' },
  { userId: 'USER-005', name: 'Sara Nilsson' },
  { userId: 'USER-006', name: 'Erik Eriksson' },
]);

// Breadcrumbs
const breadcrumbs = computed(() => [
  { label: 'Home', to: '/home' },
  { label: 'Projects', to: '/activities' },
  { label: project.value?.projectName || 'Project', to: `/activities/${projectId}` },
  {
    label: task.value?.taskName || 'Task',
    to: `/activities/${projectId}/tasks/${taskId}/edit`,
    isCurrentPage: true,
  },
]);

// Watch for status changes to auto-fill completion date
watch(
  () => form.status,
  (newStatus, oldStatus) => {
    if (newStatus === 'completed' && oldStatus !== 'completed') {
      form.completedDate = new Date().toISOString().slice(0, 16);
    } else if (newStatus !== 'completed') {
      form.completedDate = '';
    }
  }
);

// Validation
const validateForm = (): boolean => {
  // Clear previous errors
  Object.keys(errors).forEach(key => delete errors[key]);

  let isValid = true;

  if (!form.taskName.trim()) {
    errors.taskName = 'Task name is required';
    isValid = false;
  } else if (form.taskName.trim().length < 3) {
    errors.taskName = 'Task name must be at least 3 characters';
    isValid = false;
  }

  if (!form.taskType) {
    errors.taskType = 'Please select a task type';
    isValid = false;
  }

  if (!form.priority) {
    errors.priority = 'Please select a priority';
    isValid = false;
  }

  if (!form.assigneeUserId) {
    errors.assigneeUserId = 'Please select an assignee';
    isValid = false;
  }

  return isValid;
};

// Event handlers
const handleSubmit = async () => {
  if (!validateForm()) {
    return;
  }

  try {
    isSubmitting.value = true;

    const updatedTask = {
      ...task.value,
      taskName: form.taskName.trim(),
      description: form.description.trim() || null,
      taskType: form.taskType,
      priority: form.priority,
      status: form.status,
      assigneeUserId: form.assigneeUserId,
      dueDate: form.dueDate || null,
      completedDate:
        form.status === 'completed' ? form.completedDate || new Date().toISOString() : null,
      updatedAt: new Date().toISOString(),
    };

    // In a real app, this would be an API call
    console.log('Updating task:', updatedTask);

    // For demo purposes, update the task in localStorage
    const existingTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
    const taskIndex = existingTasks.findIndex((t: any) => t.taskId === task.value?.taskId);
    if (taskIndex !== -1) {
      existingTasks[taskIndex] = updatedTask;
      localStorage.setItem('mockTasks', JSON.stringify(existingTasks));
    }

    toastSuccess('Task updated successfully');
    router.push(`/activities/${projectId}`);
  } catch (error) {
    console.error('Error updating task:', error);
    toastError('Failed to update task');
  } finally {
    isSubmitting.value = false;
  }
};

const handleCancel = () => {
  router.push(`/activities/${projectId}`);
};

const handleDelete = async () => {
  if (confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
    try {
      isSubmitting.value = true;

      // In a real app, this would be an API call
      console.log('Deleting task:', taskId);

      toastSuccess('Task deleted successfully');
      router.push(`/activities/${projectId}`);
    } catch (error) {
      console.error('Error deleting task:', error);
      toastError('Failed to delete task');
    } finally {
      isSubmitting.value = false;
    }
  }
};

// Load task data
const loadTaskData = async () => {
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

    // Find the specific project
    const foundProject = projectsData.find((p: Project) => p.projectId === projectId);
    if (!foundProject) {
      toastError('Project not found');
      return;
    }

    project.value = {
      ...foundProject,
      customer: customersData.find((c: any) => c.customerId === foundProject.customerId),
    };

    // Find the specific task - check localStorage first, then JSON data
    const localStorageTasks = JSON.parse(localStorage.getItem('mockTasks') || '[]');
    let foundTask = localStorageTasks.find(
      (t: Task) => t.taskId === taskId && t.projectId === projectId
    );

    // If not in localStorage, check JSON data
    if (!foundTask) {
      foundTask = tasksData.find((t: Task) => t.taskId === taskId && t.projectId === projectId);
    }

    if (!foundTask) {
      toastError('Task not found');
      return;
    }

    console.log(
      'Loading task:',
      foundTask.taskId,
      'from',
      foundTask.createdAt ? 'localStorage' : 'JSON'
    );
    task.value = foundTask;

    // Populate form with task data
    form.taskName = task.value.taskName;
    form.description = task.value.description || '';
    form.taskType = task.value.taskType;
    form.priority = task.value.priority;
    form.status = task.value.status;
    form.assigneeUserId = task.value.assigneeUserId;
    form.dueDate = task.value.dueDate
      ? new Date(task.value.dueDate).toISOString().slice(0, 16)
      : '';
    form.completedDate = task.value.completedDate
      ? new Date(task.value.completedDate).toISOString().slice(0, 16)
      : '';
  } catch (error: unknown) {
    console.error('Error loading task data:', error);
    toastError('Failed to load task data');
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadTaskData();
});
</script>
