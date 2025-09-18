<template>
  <div class="kanban-board">
    <!-- Mobile: Tabs for different columns -->
    <div class="md:hidden mb-4">
      <div class="flex overflow-x-auto scrollbar-hide border-b">
        <button
          v-for="(status, index) in kanbanColumns"
          :key="status.id"
          :class="[
            'flex-shrink-0 px-4 py-2 text-form-label font-medium whitespace-nowrap border-b-2 transition-colors',
            activeTab === status.id
              ? `border-${status.color}-500 text-${status.color}-600`
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
          ]"
          @click="activeTab = status.id"
        >
          {{ status.title }} ({{ status.activities.length }})
        </button>
      </div>
    </div>

    <!-- Mobile: Single column view -->
    <div class="md:hidden">
      <div
        v-for="column in kanbanColumns"
        v-show="activeTab === column.id"
        :key="column.id"
        class="kanban-column bg-gray-50 rounded-lg border"
      >
        <div
          :class="[
            'kanban-header p-4 border-b flex justify-between items-center rounded-t-lg',
            `bg-${column.color}-50 border-${column.color}-200`,
          ]"
        >
          <h3 :class="`text-form-label font-semibold text-${column.color}-800`">
            {{ column.title }}
          </h3>
          <span :class="`text-caption text-${column.color}-600`">
            {{ column.activities.length }}
          </span>
        </div>
        <draggable
          v-model="column.activities"
          group="activities"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[400px]"
          item-key="activityId"
          @change="handleDragChange"
        >
          <template #item="{ element: activity }">
            <ActivityKanbanCard
              :key="activity.activityId"
              :activity="activity"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="column.activities.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No activities in {{ column.title.toLowerCase() }} stage
        </div>
      </div>
    </div>

    <!-- Desktop: Grid layout -->
    <div class="hidden md:grid md:grid-cols-4 gap-4">
      <!-- Inquiry Column -->
      <div class="kanban-column bg-gray-50 rounded-lg border">
        <div
          class="kanban-header p-4 border-b flex justify-between items-center rounded-t-lg bg-blue-50 border-blue-200"
        >
          <h3 class="text-form-label font-semibold text-blue-800">Inquiry</h3>
          <span class="text-caption text-blue-600">{{ inquiryActivities.length }}</span>
        </div>
        <draggable
          v-model="inquiryActivities"
          group="activities"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[200px]"
          item-key="activityId"
          @change="handleDragChange"
        >
          <template #item="{ element: activity }">
            <ActivityKanbanCard
              :key="activity.activityId"
              :activity="activity"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="inquiryActivities.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No activities in inquiry stage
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
        <draggable
          v-model="quoteActivities"
          group="activities"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[200px]"
          item-key="activityId"
          @change="handleDragChange"
        >
          <template #item="{ element: activity }">
            <ActivityKanbanCard
              :key="activity.activityId"
              :activity="activity"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="quoteActivities.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No activities in quote stage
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
        <draggable
          v-model="deliveryActivities"
          group="activities"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[200px]"
          item-key="activityId"
          @change="handleDragChange"
        >
          <template #item="{ element: activity }">
            <ActivityKanbanCard
              :key="activity.activityId"
              :activity="activity"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="deliveryActivities.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No activities in delivery stage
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
        <draggable
          v-model="completedActivities"
          group="activities"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[200px]"
          item-key="activityId"
          @change="handleDragChange"
        >
          <template #item="{ element: activity }">
            <ActivityKanbanCard
              :key="activity.activityId"
              :activity="activity"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="completedActivities.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No activities in completed stage
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import draggable from 'vuedraggable';
import ActivityKanbanCard from './ActivityKanbanCard.vue';
import type { Activity } from '@/types/domain';

interface Props {
  activities: Activity[];
}

interface Emits {
  (e: 'update:status', activityId: string, newStatus: string): void;
  (e: 'card-click', activity: Activity): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// Mobile tab state
const activeTab = ref<string>('inquiry');

// Create reactive arrays for each status
const inquiryActivities = ref<Activity[]>([]);
const quoteActivities = ref<Activity[]>([]);
const deliveryActivities = ref<Activity[]>([]);
const completedActivities = ref<Activity[]>([]);

// Computed property for mobile column data
const kanbanColumns = computed(() => [
  {
    id: 'inquiry',
    title: 'Inquiry',
    color: 'blue',
    activities: inquiryActivities.value,
  },
  {
    id: 'quote',
    title: 'Quote',
    color: 'yellow',
    activities: quoteActivities.value,
  },
  {
    id: 'delivery',
    title: 'Delivery',
    color: 'orange',
    activities: deliveryActivities.value,
  },
  {
    id: 'completed',
    title: 'Completed',
    color: 'green',
    activities: completedActivities.value,
  },
]);

// Watch for changes in the activities prop and update the columns
watch(
  () => props.activities,
  newActivities => {
    inquiryActivities.value = newActivities.filter(activity => activity.status === 'inquiry');
    quoteActivities.value = newActivities.filter(activity => activity.status === 'quote');
    deliveryActivities.value = newActivities.filter(activity => activity.status === 'delivery');
    completedActivities.value = newActivities.filter(activity => activity.status === 'completed');
  },
  { immediate: true, deep: true }
);

// Handle drag and drop changes
const handleDragChange = (event: any) => {
  if (event.added) {
    // An item was added to this column
    const activity = event.added.element;
    const newStatus = getStatusFromColumn(event.added.newIndex, activity);

    if (activity.status !== newStatus) {
      // Update the activity status
      activity.status = newStatus;
      emit('update:status', activity.activityId, newStatus);
    }
  }
};

// Helper function to determine status based on which column the item is in
const getStatusFromColumn = (index: number, activity: Activity): string => {
  // Check which column contains this activity
  if (inquiryActivities.value.includes(activity)) return 'inquiry';
  if (quoteActivities.value.includes(activity)) return 'quote';
  if (deliveryActivities.value.includes(activity)) return 'delivery';
  if (completedActivities.value.includes(activity)) return 'completed';
  return activity.status; // fallback
};

// Handle manual status updates from cards
const handleStatusUpdate = (activityId: string, newStatus: string) => {
  emit('update:status', activityId, newStatus);
};

const handleCardClick = (activity: Activity) => {
  emit('card-click', activity);
};
</script>

<style scoped>
.kanban-board {
  min-height: 600px;
}

.kanban-column {
  min-height: 500px;
}

.kanban-content {
  min-height: 200px;
}

/* Drag and drop styles */
.ghost-card {
  opacity: 0.5;
  background: #c8ebfb;
  border: 2px dashed #3b82f6;
}

.chosen-card {
  transform: rotate(5deg);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.drag-card {
  transform: rotate(5deg);
  opacity: 0.8;
}

/* Smooth transitions */
.kanban-content {
  transition: all 0.3s ease;
}

.sortable-ghost {
  opacity: 0.4;
}

.sortable-drag {
  opacity: 0.8;
}

/* Mobile optimizations */
@media (max-width: 768px) {
  .kanban-board {
    min-height: auto;
  }

  .kanban-column {
    min-height: 400px;
  }
}

/* Scrollbar utilities */
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
