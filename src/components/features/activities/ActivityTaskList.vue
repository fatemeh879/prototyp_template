<template>
  <div class="activity-task-list">
    <!-- Loading State -->
    <div v-if="loading" class="space-y-2">
      <div v-for="i in 3" :key="i" class="animate-pulse">
        <div class="h-16 bg-muted rounded-md"></div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="activities.length === 0" class="text-center py-8">
      <div class="text-muted-foreground">
        <Calendar class="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p class="text-caption">No activities found</p>
      </div>
    </div>

    <!-- Activity List -->
    <div v-else class="space-y-2">
      <div
        v-for="activity in activities"
        :key="activity.activityId"
        class="activity-task-item p-3 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
        @click="navigateToActivity(activity.activityId)"
      >
        <!-- Header -->
        <div class="flex items-start gap-2 mb-2">
          <component
            :is="getActivityIcon(activity.activityType)"
            class="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0"
          />
          <div class="flex-1 min-w-0">
            <h4 class="text-form-label font-medium truncate">{{ activity.title }}</h4>
            <p class="text-caption text-muted-foreground">
              {{ activity.customer?.customerName || 'Unknown Customer' }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <!-- Status Badge -->
            <span
              :class="getStatusBadgeClass(activity.status)"
              class="px-2 py-1 rounded-full text-xs font-medium"
            >
              {{ getStatusLabel(activity.status) }}
            </span>
            <!-- Overdue indicator -->
            <AlertTriangle
              v-if="isOverdue(activity)"
              class="h-4 w-4 text-destructive"
              title="Overdue"
            />
          </div>
        </div>

        <!-- Dates and Owner -->
        <div class="flex items-center gap-4 text-caption text-muted-foreground">
          <div class="flex items-center gap-1">
            <Calendar class="h-3 w-3" />
            {{ formatDate(activity.date) }}
          </div>
          <div v-if="activity.followUpDate" class="flex items-center gap-1">
            <Clock class="h-3 w-3" />
            {{ formatDate(activity.followUpDate) }}
          </div>
          <div class="flex items-center gap-1">
            <User class="h-3 w-3" />
            {{ activity.owner?.name || 'Unknown User' }}
          </div>
        </div>

        <!-- Description (if available) -->
        <p v-if="activity.description" class="text-caption text-muted-foreground mt-2 line-clamp-1">
          {{ activity.description }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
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
  activities: Activity[];
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
});

const router = useRouter();

// Get appropriate icon for activity type
const getActivityIcon = (activityType: string) => {
  switch (activityType) {
    case 'email':
      return Mail;
    case 'call':
      return Phone;
    case 'meeting':
      return Users;
    case 'note':
      return FileText;
    case 'task':
      return CheckSquare;
    default:
      return FileText;
  }
};

// Get status label
const getStatusLabel = (status: string): string => {
  const statusMap = {
    inquiry: 'Inquiry',
    quote: 'Quote',
    delivery: 'Delivery',
    completed: 'Completed',
  };
  return statusMap[status as keyof typeof statusMap] || status;
};

// Get status badge CSS classes
const getStatusBadgeClass = (status: string): string => {
  const statusClasses = {
    inquiry: 'bg-blue-100 text-blue-800',
    quote: 'bg-yellow-100 text-yellow-800',
    delivery: 'bg-orange-100 text-orange-800',
    completed: 'bg-green-100 text-green-800',
  };
  return statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800';
};

// Check if activity is overdue
const isOverdue = (activity: Activity): boolean => {
  if (!activity.followUpDate) return false;
  const followUpDate = new Date(activity.followUpDate);
  const now = new Date();
  return followUpDate < now && activity.status !== 'completed';
};

// Format date for display
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  // Check if it's today, yesterday, or tomorrow
  if (date.toDateString() === today.toDateString()) {
    return `Today ${date.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}`;
  } else if (date.toDateString() === yesterday.toDateString()) {
    return `Yesterday ${date.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}`;
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return `Tomorrow ${date.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}`;
  } else {
    return date.toLocaleDateString('sv-SE', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
};

// Navigate to activity detail
const navigateToActivity = (activityId: string) => {
  router.push(`/activities/${activityId}`);
};
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.activity-task-item:hover {
  transform: translateY(-1px);
}
</style>
