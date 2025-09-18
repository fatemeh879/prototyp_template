<template>
  <div
    class="activity-card bg-white border rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer touch-manipulation"
    @click="handleCardClick"
  >
    <!-- Activity Type Icon and Title -->
    <div class="flex items-start gap-2 mb-2">
      <component :is="activityIcon" class="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
      <div class="flex-1 min-w-0">
        <h4 class="text-form-label font-medium truncate">{{ activity.title }}</h4>
        <p class="text-caption text-muted-foreground">
          {{ activity.customer?.customerName || 'Unknown Customer' }}
        </p>
      </div>
    </div>

    <!-- Description (if available) -->
    <p v-if="activity.description" class="text-caption text-muted-foreground mb-2 line-clamp-2">
      {{ activity.description }}
    </p>

    <!-- Quote info (if available) -->
    <div v-if="activity.quote" class="text-caption text-muted-foreground mb-2">
      Quote: {{ activity.quote.quoteNumber }}
    </div>

    <!-- Dates -->
    <div class="space-y-1 mb-3">
      <div class="text-caption text-muted-foreground">
        <Calendar class="h-3 w-3 inline mr-1" />
        {{ formatDate(activity.date) }}
      </div>
      <div v-if="activity.followUpDate" class="text-caption">
        <Clock class="h-3 w-3 inline mr-1" />
        Follow-up: {{ formatDate(activity.followUpDate) }}
        <span v-if="isOverdue" class="text-destructive font-medium ml-1">(Overdue)</span>
      </div>
    </div>

    <!-- Owner -->
    <div class="text-caption text-muted-foreground mb-3">
      <User class="h-3 w-3 inline mr-1" />
      {{ activity.owner?.name || 'Unknown User' }}
    </div>

    <!-- Status Actions -->
    <div class="flex flex-wrap gap-1">
      <Button
        v-if="activity.status !== 'inquiry'"
        variant="ghost"
        size="sm"
        class="h-8 px-2 text-xs touch-manipulation"
        @click.stop="moveToStatus('inquiry')"
      >
        ← Inquiry
      </Button>
      <Button
        v-if="activity.status !== 'quote' && activity.status !== 'inquiry'"
        variant="ghost"
        size="sm"
        class="h-8 px-2 text-xs touch-manipulation"
        @click.stop="moveToStatus('quote')"
      >
        ← Quote
      </Button>
      <Button
        v-if="activity.status !== 'delivery' && activity.status !== 'completed'"
        variant="ghost"
        size="sm"
        class="h-8 px-2 text-xs touch-manipulation"
        @click.stop="moveToStatus('delivery')"
      >
        Delivery →
      </Button>
      <Button
        v-if="activity.status !== 'completed'"
        variant="ghost"
        size="sm"
        class="h-8 px-2 text-xs touch-manipulation"
        @click.stop="moveToStatus('completed')"
      >
        Complete →
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Calendar, CheckSquare, Clock, FileText, Mail, Phone, User, Users } from 'lucide-vue-next';
import { Button } from '@/ui/button';
import type { Activity } from '@/types/domain';

interface Props {
  activity: Activity;
  isDragging?: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  'update:status': [activityId: string, newStatus: string];
  click: [activity: Activity];
}>();

// Get appropriate icon for activity type
const activityIcon = computed(() => {
  switch (props.activity.activityType) {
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
});

// Check if follow-up is overdue
const isOverdue = computed(() => {
  if (!props.activity.followUpDate) return false;
  const followUpDate = new Date(props.activity.followUpDate);
  const now = new Date();
  return followUpDate < now && props.activity.status !== 'completed';
});

// Format date for display
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('sv-SE', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Move activity to different status
const moveToStatus = (newStatus: string) => {
  emit('update:status', props.activity.activityId, newStatus);
};

const handleCardClick = () => {
  emit('click', props.activity);
};
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.activity-card:hover {
  transform: translateY(-1px);
}
</style>
