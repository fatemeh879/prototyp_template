<template>
  <div class="bg-white rounded-lg border hover:shadow-md transition-shadow">
    <!-- Project Header -->
    <div class="p-4 border-b flex items-center justify-between">
      <div class="flex-1 min-w-0">
        <h3 class="text-heading-sm font-semibold truncate">{{ project.title }}</h3>
        <p class="text-caption text-muted-foreground">{{ project.customer?.customerName }}</p>
      </div>
      <div class="flex items-center gap-2">
        <span
          :class="getStatusBadgeClass(project.status)"
          class="px-2 py-1 rounded-full text-xs font-medium"
        >
          {{ getStatusLabel(project.status) }}
        </span>
        <span class="text-xs text-muted-foreground">
          {{ tasks.length }} {{ tasks.length === 1 ? 'task' : 'tasks' }}
        </span>
      </div>
    </div>

    <!-- Project Tasks -->
    <div class="p-4">
      <div v-if="tasks.length === 0" class="text-center py-4">
        <div class="text-muted-foreground">
          <Calendar class="h-6 w-6 mx-auto mb-2 opacity-50" />
          <p class="text-caption">No tasks found</p>
        </div>
      </div>

      <div v-else class="space-y-2">
        <div
          v-for="task in tasks"
          :key="task.taskId || task.activityId"
          class="task-item p-3 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
          @click="$emit('taskClick', task)"
        >
          <!-- Task Header -->
          <div class="flex items-start gap-2 mb-2">
            <component
              :is="getTaskIcon(task.activityType)"
              class="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0"
            />
            <div class="flex-1 min-w-0">
              <h4 class="text-form-label font-medium truncate">{{ task.title }}</h4>
            </div>
            <div class="flex items-center gap-2">
              <!-- Task Status Badge -->
              <span
                :class="getTaskStatusBadgeClass(task.status)"
                class="px-2 py-1 rounded-full text-xs font-medium"
              >
                {{ getStatusLabel(task.status) }}
              </span>
              <!-- Overdue indicator -->
              <AlertTriangle
                v-if="isTaskOverdue(task)"
                class="h-4 w-4 text-destructive"
                title="Overdue"
              />
            </div>
          </div>

          <!-- Task Details -->
          <div class="flex items-center gap-4 text-caption text-muted-foreground">
            <div class="flex items-center gap-1">
              <Calendar class="h-3 w-3" />
              {{ formatDate(task.date) }}
            </div>
            <div v-if="task.followUpDate" class="flex items-center gap-1">
              <Clock class="h-3 w-3" />
              {{ formatFollowUpDate(task.followUpDate) }}
            </div>
            <div v-if="task.owner" class="flex items-center gap-1">
              <User class="h-3 w-3" />
              {{ task.owner.name }}
            </div>
          </div>

          <!-- Task Description -->
          <p v-if="task.description" class="text-caption text-muted-foreground mt-2 line-clamp-1">
            {{ task.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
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
import type { Activity } from '@/types/domain';

interface Props {
  project: Activity; // For now, we'll use Activity as Project
  tasks: Activity[]; // Tasks related to this project
}

const props = defineProps<Props>();

const emit = defineEmits<{
  taskClick: [task: Activity];
  projectClick: [project: Activity];
}>();

// Icon mapping for different activity types
const getTaskIcon = (activityType: string) => {
  const iconMap: Record<string, any> = {
    email: Mail,
    call: Phone,
    meeting: Users,
    note: FileText,
    task: CheckSquare,
  };
  return iconMap[activityType] || FileText;
};

// Status badge styling
const getStatusBadgeClass = (status: string) => {
  const statusClasses: Record<string, string> = {
    inquiry: 'bg-blue-100 text-blue-800',
    quote: 'bg-yellow-100 text-yellow-800',
    delivery: 'bg-orange-100 text-orange-800',
    completed: 'bg-green-100 text-green-800',
  };
  return statusClasses[status] || 'bg-gray-100 text-gray-800';
};

// Task status badge styling (different colors for tasks)
const getTaskStatusBadgeClass = (status: string) => {
  const statusClasses: Record<string, string> = {
    pending: 'bg-gray-100 text-gray-800',
    in_progress: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    inquiry: 'bg-blue-100 text-blue-800',
    quote: 'bg-yellow-100 text-yellow-800',
    delivery: 'bg-orange-100 text-orange-800',
  };
  return statusClasses[status] || 'bg-gray-100 text-gray-800';
};

// Status labels
const getStatusLabel = (status: string) => {
  const statusLabels: Record<string, string> = {
    inquiry: 'Inquiry',
    quote: 'Quote',
    delivery: 'Delivery',
    completed: 'Completed',
    pending: 'Pending',
    in_progress: 'In Progress',
  };
  return statusLabels[status] || status;
};

// Check if task is overdue
const isTaskOverdue = (task: Activity) => {
  if (!task.followUpDate) return false;
  const now = new Date();
  const followUpDate = new Date(task.followUpDate);
  return followUpDate < now && task.status !== 'completed';
};

// Format dates
const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('sv-SE', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatFollowUpDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const dateOnly = date.toDateString();
  const todayOnly = today.toDateString();
  const tomorrowOnly = tomorrow.toDateString();

  if (dateOnly === todayOnly) {
    return `Today ${date.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}`;
  } else if (dateOnly === tomorrowOnly) {
    return `Tomorrow ${date.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}`;
  } else {
    return formatDate(dateStr);
  }
};
</script>

<style scoped>
.task-item:hover {
  background-color: var(--accent);
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
