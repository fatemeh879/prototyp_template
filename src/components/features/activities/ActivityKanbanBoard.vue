<template>
  <div class="kanban-board">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <!-- Inquiry Column -->
      <div class="kanban-column bg-gray-50 rounded-lg border">
        <div
          class="kanban-header p-4 border-b flex justify-between items-center rounded-t-lg bg-blue-50 border-blue-200"
        >
          <h3 class="text-form-label font-semibold text-blue-800">Inquiry</h3>
          <span class="text-caption text-blue-600">{{ inquiryActivities.length }}</span>
        </div>
        <div class="kanban-content p-2 space-y-2">
          <ActivityKanbanCard
            v-for="activity in inquiryActivities"
            :key="activity.activityId"
            :activity="activity"
            @update:status="handleStatusUpdate"
          />
          <div
            v-if="inquiryActivities.length === 0"
            class="text-caption text-muted-foreground p-4 text-center"
          >
            No activities in inquiry stage
          </div>
        </div>
      </div>

      <!-- Quote Column -->
      <div class="kanban-column bg-gray-50 rounded-lg border">
        <div
          class="kanban-header p-4 border-b flex justify-between items-center rounded-t-lg bg-yellow-50 border-yellow-200"
        >
          <h3 class="text-form-label font-semibold text-yellow-800">Quote</h3>
          <span class="text-caption text-yellow-600">{{ quoteActivities.length }}</span>
        </div>
        <div class="kanban-content p-2 space-y-2">
          <ActivityKanbanCard
            v-for="activity in quoteActivities"
            :key="activity.activityId"
            :activity="activity"
            @update:status="handleStatusUpdate"
          />
          <div
            v-if="quoteActivities.length === 0"
            class="text-caption text-muted-foreground p-4 text-center"
          >
            No activities in quote stage
          </div>
        </div>
      </div>

      <!-- Delivery Column -->
      <div class="kanban-column bg-gray-50 rounded-lg border">
        <div
          class="kanban-header p-4 border-b flex justify-between items-center rounded-t-lg bg-orange-50 border-orange-200"
        >
          <h3 class="text-form-label font-semibold text-orange-800">Delivery</h3>
          <span class="text-caption text-orange-600">{{ deliveryActivities.length }}</span>
        </div>
        <div class="kanban-content p-2 space-y-2">
          <ActivityKanbanCard
            v-for="activity in deliveryActivities"
            :key="activity.activityId"
            :activity="activity"
            @update:status="handleStatusUpdate"
          />
          <div
            v-if="deliveryActivities.length === 0"
            class="text-caption text-muted-foreground p-4 text-center"
          >
            No activities in delivery stage
          </div>
        </div>
      </div>

      <!-- Completed Column -->
      <div class="kanban-column bg-gray-50 rounded-lg border">
        <div
          class="kanban-header p-4 border-b flex justify-between items-center rounded-t-lg bg-green-50 border-green-200"
        >
          <h3 class="text-form-label font-semibold text-green-800">Completed</h3>
          <span class="text-caption text-green-600">{{ completedActivities.length }}</span>
        </div>
        <div class="kanban-content p-2 space-y-2">
          <ActivityKanbanCard
            v-for="activity in completedActivities"
            :key="activity.activityId"
            :activity="activity"
            @update:status="handleStatusUpdate"
          />
          <div
            v-if="completedActivities.length === 0"
            class="text-caption text-muted-foreground p-4 text-center"
          >
            No completed activities
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import ActivityKanbanCard from './ActivityKanbanCard.vue';
import type { Activity } from '@/types/domain';

interface Props {
  activities: Activity[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  'update:status': [activityId: string, newStatus: string];
}>();

// Computed properties to group activities by status
const inquiryActivities = computed(() =>
  props.activities.filter(activity => activity.status === 'inquiry')
);

const quoteActivities = computed(() =>
  props.activities.filter(activity => activity.status === 'quote')
);

const deliveryActivities = computed(() =>
  props.activities.filter(activity => activity.status === 'delivery')
);

const completedActivities = computed(() =>
  props.activities.filter(activity => activity.status === 'completed')
);

const handleStatusUpdate = (activityId: string, newStatus: string) => {
  emit('update:status', activityId, newStatus);
};
</script>

<style scoped>
.kanban-board {
  min-height: 600px;
}

.kanban-column {
  min-height: 500px;
}

.kanban-header {
  /* Styles handled by inline classes */
}

.kanban-content {
  min-height: 400px;
}
</style>
