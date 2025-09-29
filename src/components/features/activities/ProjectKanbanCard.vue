<template>
  <div
    class="project-card bg-white border rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer touch-manipulation relative"
    :class="{
      'ring-2 ring-primary ring-opacity-50': isSelected,
      'border-primary': isSelected,
    }"
    @click="handleCardClick"
  >
    <!-- Task Chip - Top Right Corner -->
    <button
      class="absolute top-2 right-2 flex items-center gap-1 bg-gray-200 hover:bg-gray-300 text-black rounded-full px-2 py-1 text-xs font-medium transition-colors shadow-sm z-10"
      title="Edit project and manage tasks"
      @click.stop="handleTaskChipClick"
    >
      <Plus class="h-3 w-3" />
      <span class="hidden sm:inline">Task</span>
    </button>

    <!-- Project Header -->
    <div class="flex items-start gap-2 mb-3">
      <div class="flex-1 min-w-0">
        <p class="text-caption text-muted-foreground font-medium mb-2">
          {{ project.customer?.customerName || 'Unknown Customer' }}
        </p>
        <h4 class="text-body font-semibold truncate text-foreground mt-1">
          {{ project.projectName }}
        </h4>
      </div>
    </div>

    <!-- Task Statistics -->
    <div class="flex flex-wrap items-center gap-2 mb-3">
      <div
        class="flex items-center gap-1 bg-blue-100 text-blue-800 rounded-full px-2 py-1 text-xs font-medium"
      >
        <CheckSquare class="h-3 w-3" />
        {{ totalTaskCount }} tasks
      </div>
      <div
        v-if="todayTaskCount > 0"
        class="flex items-center gap-1 bg-red-100 text-red-800 rounded-full px-2 py-1 text-xs font-medium"
      >
        <Clock class="h-3 w-3" />
        {{ todayTaskCount }} today
      </div>
      <div
        v-if="weekTaskCount > 0"
        class="flex items-center gap-1 bg-orange-100 text-orange-800 rounded-full px-2 py-1 text-xs font-medium"
      >
        <Calendar class="h-3 w-3" />
        {{ weekTaskCount }} this week
      </div>
    </div>

    <!-- Project Description -->
    <p v-if="project.description" class="text-caption text-muted-foreground mb-2 line-clamp-2">
      {{ project.description }}
    </p>

    <!-- Quote info (if available) -->
    <div v-if="project.quote" class="text-caption text-muted-foreground mb-2">
      Quote: {{ project.quote.quoteNumber }}
    </div>

    <!-- Project Dates -->
    <div class="space-y-1 mb-3">
      <div v-if="project.startDate" class="text-caption text-muted-foreground">
        <Calendar class="h-3 w-3 inline mr-1" />
        Started: {{ formatDate(project.startDate) }}
      </div>
      <div v-if="project.estimatedEndDate" class="text-caption">
        <Clock class="h-3 w-3 inline mr-1" />
        Due: {{ formatRelativeDate(project.estimatedEndDate) }}
        <span v-if="isOverdue(project.estimatedEndDate)" class="text-destructive font-medium ml-1">
          (Overdue)
        </span>
      </div>
    </div>

    <!-- Owner -->
    <div class="text-caption text-muted-foreground mb-3">
      <User class="h-3 w-3 inline mr-1" />
      {{ project.owner?.name || 'Unassigned' }}
    </div>

    <!-- Status Actions -->
    <div class="flex flex-wrap gap-1">
      <!-- Move to previous status -->
      <button
        v-if="canMoveToPreviousStatus"
        class="inline-flex items-center justify-center whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground font-medium rounded-md gap-1.5 h-8 px-2 text-xs touch-manipulation"
        @click.stop="moveStatus('previous')"
      >
        ← {{ getPreviousStatusLabel() }}
      </button>

      <!-- Move to next status -->
      <button
        v-if="canMoveToNextStatus"
        class="inline-flex items-center justify-center whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground font-medium rounded-md gap-1.5 h-8 px-2 text-xs touch-manipulation"
        @click.stop="moveStatus('next')"
      >
        {{ getNextStatusLabel() }} →
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { Calendar, CheckSquare, Clock, Plus, User } from 'lucide-vue-next';
import type { Project, Task } from '@/types/domain/entities';
import { ActivityStatus } from '@/types/domain/enums';

interface Props {
  project: Project;
  isSelected?: boolean;
  tasks?: Task[]; // Tasks for this project
}

interface Emits {
  (e: 'update:status', projectId: string, newStatus: string): void;
  (e: 'click', project: Project): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();
const router = useRouter();

// Helper functions for date ranges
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
  startOfWeek.setDate(today.getDate() - today.getDay()); // Start of week (Sunday)
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6); // End of week (Saturday)
  endOfWeek.setHours(23, 59, 59, 999);

  return { start: startOfWeek, end: endOfWeek };
};

// Computed properties for task counts
const totalTaskCount = computed(() => {
  return props.tasks?.length || 0;
});

const todayTaskCount = computed(() => {
  if (!props.tasks) return 0;
  const { start, end } = getTodayRange();
  return props.tasks.filter(task => {
    if (!task.dueDate) return false;
    const taskDate = new Date(task.dueDate);
    return taskDate >= start && taskDate <= end;
  }).length;
});

const weekTaskCount = computed(() => {
  if (!props.tasks) return 0;
  const { start, end } = getWeekRange();
  return props.tasks.filter(task => {
    if (!task.dueDate) return false;
    const taskDate = new Date(task.dueDate);
    return taskDate >= start && taskDate <= end;
  }).length;
});

// Status progression logic
const statusProgression = [
  ActivityStatus.INQUIRY,
  ActivityStatus.QUOTE,
  ActivityStatus.DELIVERY,
  ActivityStatus.COMPLETED,
];

const currentStatusIndex = computed(() => {
  return statusProgression.findIndex(status => status === props.project.status);
});

const canMoveToPreviousStatus = computed(() => {
  return currentStatusIndex.value > 0;
});

const canMoveToNextStatus = computed(() => {
  return currentStatusIndex.value < statusProgression.length - 1;
});

const getPreviousStatusLabel = () => {
  if (!canMoveToPreviousStatus.value) return '';
  const prevStatus = statusProgression[currentStatusIndex.value - 1];
  return prevStatus.charAt(0).toUpperCase() + prevStatus.slice(1);
};

const getNextStatusLabel = () => {
  if (!canMoveToNextStatus.value) return '';
  const nextStatus = statusProgression[currentStatusIndex.value + 1];
  return nextStatus.charAt(0).toUpperCase() + nextStatus.slice(1);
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

// Event handlers
const handleCardClick = () => {
  emit('click', props.project);
};

const handleTaskChipClick = () => {
  // Navigate to the project detail page where user can view and edit project details and tasks
  router.push({
    name: 'project-detail',
    params: { projectId: props.project.projectId },
  });
};

const moveStatus = (direction: 'previous' | 'next') => {
  let newStatusIndex: number;

  if (direction === 'previous' && canMoveToPreviousStatus.value) {
    newStatusIndex = currentStatusIndex.value - 1;
  } else if (direction === 'next' && canMoveToNextStatus.value) {
    newStatusIndex = currentStatusIndex.value + 1;
  } else {
    return;
  }

  const newStatus = statusProgression[newStatusIndex];
  emit('update:status', props.project.projectId, newStatus);
};
</script>

<style scoped>
.project-card {
  transition: all 0.2s ease;
}

.project-card:hover {
  transform: translateY(-1px);
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
