<template>
  <div class="tasks-by-project space-y-4">
    <div v-if="loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
      <p class="text-caption text-muted-foreground mt-2">Loading tasks...</p>
    </div>

    <div v-else-if="groupedTasks.length === 0" class="text-center py-8">
      <div class="text-muted-foreground">
        <Calendar class="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p class="text-caption">No tasks found</p>
      </div>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="projectGroup in groupedTasks"
        :key="projectGroup.projectId"
        class="project-task-group bg-white border rounded-lg p-4"
      >
        <!-- Project Header -->
        <div class="flex items-center justify-between mb-3">
          <div>
            <h4 class="text-form-label font-semibold text-foreground">
              {{ projectGroup.projectName }}
            </h4>
            <p class="text-caption text-muted-foreground">
              {{ projectGroup.customerName }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <span
              :class="getStatusBadgeClass(projectGroup.status)"
              class="px-2 py-1 rounded-full text-xs font-medium"
            >
              {{ projectGroup.status }}
            </span>
          </div>
        </div>

        <!-- Tasks List -->
        <div class="space-y-2">
          <div
            v-for="(task, index) in projectGroup.tasks"
            :key="`${task.taskId}-${task.taskName}-${task.taskType}-${task.status}-${task.priority}-${task.assignee?.name || ''}`"
            class="task-item flex items-start gap-3 p-2 hover:bg-accent/30 rounded-md cursor-pointer transition-colors"
            @click="handleTaskClick(task)"
          >
            <!-- Task Number -->
            <div
              class="flex-shrink-0 w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-medium"
            >
              {{ index + 1 }}
            </div>

            <!-- Task Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-start gap-2">
                <component
                  :is="getTaskTypeIcon(task.taskType)"
                  class="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0"
                />
                <div class="flex-1 min-w-0">
                  <h5 class="text-caption font-medium truncate">{{ task.taskName }}</h5>
                  <p
                    v-if="task.description"
                    class="text-xs text-muted-foreground line-clamp-1 mt-1"
                  >
                    {{ task.description }}
                  </p>
                </div>
              </div>

              <!-- Task Meta Information -->
              <div class="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                <div v-if="task.dueDate" class="flex items-center gap-1">
                  <Clock class="h-3 w-3" />
                  {{ formatRelativeDate(task.dueDate) }}
                  <AlertTriangle
                    v-if="isOverdue(task.dueDate)"
                    class="h-3 w-3 text-destructive ml-1"
                    title="Overdue"
                  />
                </div>
                <div class="flex items-center gap-1">
                  <User class="h-3 w-3" />
                  {{ task.assignee?.name || 'Unassigned' }}
                </div>
                <span
                  :class="getPriorityBadgeClass(task.priority)"
                  class="px-1.5 py-0.5 rounded text-xs font-medium"
                >
                  {{ task.priority }}
                </span>
              </div>
            </div>

            <!-- Email Actions -->
            <div class="flex-shrink-0 flex items-center gap-1">
              <!-- Email button for email tasks -->
              <button
                v-if="task.taskType === 'email'"
                class="p-1 rounded hover:bg-accent/50 text-muted-foreground hover:text-foreground transition-colors"
                title="Send Email"
                @click.stop="$emit('email-task', task)"
              >
                <Mail class="h-3 w-3" />
              </button>

              <!-- General email button for other task types -->
              <button
                v-if="!['email', 'meeting', 'call'].includes(task.taskType)"
                class="p-1 rounded hover:bg-accent/50 text-muted-foreground hover:text-foreground transition-colors"
                title="Send Email"
                @click.stop="$emit('email-task', task)"
              >
                <Mail class="h-3 w-3" />
              </button>
            </div>
          </div>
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
import type { Project, Task, TaskPriority } from '@/types/domain/entities';
import { ActivityType } from '@/types/domain/enums';

interface ProjectTaskGroup {
  projectId: string;
  projectName: string;
  customerName: string;
  status: string;
  tasks: Task[];
}

interface Props {
  tasks: Task[];
  projects: Project[];
  loading?: boolean;
}

interface Emits {
  (e: 'task-click', task: Task): void;
  (e: 'email-task', task: Task): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// Handle task click with debugging
const handleTaskClick = (task: Task) => {
  console.log('TasksByProject: Task clicked:', task.taskId, task.taskName);
  emit('task-click', task);
};

// Group tasks by project
const groupedTasks = computed((): ProjectTaskGroup[] => {
  console.log(
    'TasksByProject: groupedTasks computed triggered, received',
    props.tasks.length,
    'tasks'
  );
  if (!props.tasks.length || !props.projects.length) return [];

  const projectMap = new Map(props.projects.map(p => [p.projectId, p]));
  const tasksByProject = new Map<string, Task[]>();

  // Group tasks by project
  props.tasks.forEach(task => {
    if (!tasksByProject.has(task.projectId)) {
      tasksByProject.set(task.projectId, []);
    }
    tasksByProject.get(task.projectId)!.push(task);
  });

  // Create project task groups
  return Array.from(tasksByProject.entries())
    .map(([projectId, tasks]) => {
      const project = projectMap.get(projectId);
      if (!project) return null;

      return {
        projectId,
        projectName: project.projectName,
        customerName: project.customer?.customerName || 'Unknown Customer',
        status: project.status,
        tasks: tasks.sort((a, b) => {
          // Sort by due date, then by creation date
          if (a.dueDate && b.dueDate) {
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          }
          if (a.dueDate && !b.dueDate) return -1;
          if (!a.dueDate && b.dueDate) return 1;
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }),
      };
    })
    .filter((group): group is ProjectTaskGroup => group !== null)
    .sort((a, b) => a.projectName.localeCompare(b.projectName));
});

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
const formatRelativeDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();

  // Set both dates to midnight for accurate day comparison
  const dateAtMidnight = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const nowAtMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffInDays = Math.round(
    (dateAtMidnight.getTime() - nowAtMidnight.getTime()) / (1000 * 60 * 60 * 24)
  );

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
.project-task-group {
  transition: all 0.2s ease;
}

.project-task-group:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.task-item {
  transition: all 0.2s ease;
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
