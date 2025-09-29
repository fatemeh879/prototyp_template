<template>
  <div class="task-list space-y-2">
    <div v-if="loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
      <p class="text-caption text-muted-foreground mt-2">Loading tasks...</p>
    </div>

    <div v-else-if="tasks.length === 0" class="text-center py-8">
      <div class="text-muted-foreground">
        <Calendar class="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p class="text-caption">
          {{
            selectedProject ? 'No tasks found for this project' : 'Select a project to view tasks'
          }}
        </p>
      </div>
    </div>

    <div v-else class="space-y-2">
      <div
        v-for="task in tasks"
        :key="task.taskId"
        class="task-item p-3 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
        @click="$emit('task-click', task)"
      >
        <!-- Task Header -->
        <div class="flex items-start gap-2 mb-2">
          <component
            :is="getTaskTypeIcon(task.taskType)"
            class="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0"
          />
          <div class="flex-1 min-w-0">
            <h4 class="text-form-label font-medium truncate">{{ task.taskName }}</h4>
          </div>
          <div class="flex items-center gap-2">
            <!-- Priority Badge -->
            <span
              :class="getPriorityBadgeClass(task.priority)"
              class="px-2 py-1 rounded-full text-xs font-medium"
            >
              {{ task.priority }}
            </span>
            <!-- Status Badge -->
            <span
              :class="getStatusBadgeClass(task.status)"
              class="px-2 py-1 rounded-full text-xs font-medium"
            >
              {{ task.status }}
            </span>
            <!-- Overdue indicator -->
            <AlertTriangle
              v-if="task.dueDate && isOverdue(task.dueDate)"
              class="h-4 w-4 text-destructive"
              title="Overdue"
            />
          </div>
        </div>

        <!-- Dates and Assignee -->
        <div class="flex items-center gap-4 text-caption text-muted-foreground">
          <div v-if="task.createdAt" class="flex items-center gap-1">
            <Calendar class="h-3 w-3" />
            {{ formatDate(task.createdAt) }}
          </div>
          <div v-if="task.dueDate" class="flex items-center gap-1">
            <Clock class="h-3 w-3" />
            {{ formatRelativeDate(task.dueDate) }}
          </div>
          <div class="flex items-center gap-1">
            <User class="h-3 w-3" />
            {{ task.assignee?.name || 'Unassigned' }}
          </div>
        </div>

        <!-- Task Description -->
        <p v-if="task.description" class="text-caption text-muted-foreground mt-2 line-clamp-1">
          {{ task.description }}
        </p>

        <!-- Completion Date (if completed) -->
        <div
          v-if="task.completedDate"
          class="flex items-center gap-1 text-caption text-success mt-2"
        >
          <CheckCircle class="h-3 w-3" />
          Completed: {{ formatDate(task.completedDate) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  AlertTriangle,
  Calendar,
  CheckCircle,
  CheckSquare,
  Clock,
  FileText,
  Mail,
  Phone,
  User,
  Users,
} from 'lucide-vue-next';
import type { Project, Task, TaskPriority } from '@/types/domain/entities';
import { ActivityType } from '@/types/domain/enums';

interface Props {
  tasks: Task[];
  selectedProject?: Project | null;
  loading?: boolean;
}

interface Emits {
  (e: 'task-click', task: Task): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// Helper functions for task type icons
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

// Helper functions for priority badge styling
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

// Helper functions for status badge styling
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

// Date formatting functions
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('sv-SE', {
    day: 'numeric',
    month: 'short',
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

const isOverdue = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  return date < now;
};
</script>

<style scoped>
.task-list {
  max-height: 600px;
  overflow-y: auto;
}

.task-item {
  transition: all 0.2s ease;
}

.task-item:hover {
  transform: translateY(-1px);
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
