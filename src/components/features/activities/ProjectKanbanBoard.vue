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
          {{ status.title }} ({{ status.projects.length }})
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
          <div class="flex items-center gap-2">
            <h3 :class="`text-form-label font-semibold text-${column.color}-800`">
              {{ column.title }}
            </h3>
            <button
              :class="`inline-flex items-center justify-center w-6 h-6 rounded-full bg-${column.color}-600 text-white hover:bg-${column.color}-700 transition-colors`"
              :title="`Add new project to ${column.title}`"
              @click="handleAddProject(column.id)"
            >
              <Plus class="h-3 w-3" />
            </button>
          </div>
          <span :class="`text-caption text-${column.color}-600`">
            {{ column.projects.length }}
          </span>
        </div>
        <draggable
          v-model="column.projects"
          group="projects"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[400px]"
          item-key="projectId"
          @change="event => handleDragChange(event, column.id)"
        >
          <template #item="{ element: project }">
            <ProjectKanbanCard
              :key="project.projectId"
              :project="project"
              :tasks="getTasksForProject(project.projectId)"
              :is-selected="selectedProject?.projectId === project.projectId"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="column.projects.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No projects in {{ column.title.toLowerCase() }} stage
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
          <div class="flex items-center gap-2">
            <h3 class="text-form-label font-semibold text-blue-800">Inquiry</h3>
            <button
              class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              title="Add new project to Inquiry"
              @click="handleAddProject('inquiry')"
            >
              <Plus class="h-3 w-3" />
            </button>
          </div>
          <span class="text-caption text-blue-600">{{ inquiryProjects.length }}</span>
        </div>
        <draggable
          v-model="inquiryProjects"
          group="projects"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[200px]"
          item-key="projectId"
          @change="event => handleDragChange(event, 'inquiry')"
        >
          <template #item="{ element: project }">
            <ProjectKanbanCard
              :key="project.projectId"
              :project="project"
              :tasks="getTasksForProject(project.projectId)"
              :is-selected="selectedProject?.projectId === project.projectId"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="inquiryProjects.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No projects in inquiry stage
        </div>
      </div>

      <!-- Quote Column -->
      <div class="kanban-column bg-gray-50 rounded-lg border">
        <div
          class="kanban-header p-4 border-b flex justify-between items-center rounded-t-lg bg-yellow-50 border-yellow-200"
        >
          <div class="flex items-center gap-2">
            <h3 class="text-form-label font-semibold text-yellow-800">Quote</h3>
            <button
              class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-yellow-600 text-white hover:bg-yellow-700 transition-colors"
              title="Add new project to Quote"
              @click="handleAddProject('quote')"
            >
              <Plus class="h-3 w-3" />
            </button>
          </div>
          <span class="text-caption text-yellow-600">{{ quoteProjects.length }}</span>
        </div>
        <draggable
          v-model="quoteProjects"
          group="projects"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[200px]"
          item-key="projectId"
          @change="event => handleDragChange(event, 'quote')"
        >
          <template #item="{ element: project }">
            <ProjectKanbanCard
              :key="project.projectId"
              :project="project"
              :tasks="getTasksForProject(project.projectId)"
              :is-selected="selectedProject?.projectId === project.projectId"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="quoteProjects.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No projects in quote stage
        </div>
      </div>

      <!-- Delivery Column -->
      <div class="kanban-column bg-gray-50 rounded-lg border">
        <div
          class="kanban-header p-4 border-b flex justify-between items-center rounded-t-lg bg-orange-50 border-orange-200"
        >
          <div class="flex items-center gap-2">
            <h3 class="text-form-label font-semibold text-orange-800">Delivery</h3>
            <button
              class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-orange-600 text-white hover:bg-orange-700 transition-colors"
              title="Add new project to Delivery"
              @click="handleAddProject('delivery')"
            >
              <Plus class="h-3 w-3" />
            </button>
          </div>
          <span class="text-caption text-orange-600">{{ deliveryProjects.length }}</span>
        </div>
        <draggable
          v-model="deliveryProjects"
          group="projects"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[200px]"
          item-key="projectId"
          @change="event => handleDragChange(event, 'delivery')"
        >
          <template #item="{ element: project }">
            <ProjectKanbanCard
              :key="project.projectId"
              :project="project"
              :tasks="getTasksForProject(project.projectId)"
              :is-selected="selectedProject?.projectId === project.projectId"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="deliveryProjects.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No projects in delivery stage
        </div>
      </div>

      <!-- Completed Column -->
      <div class="kanban-column bg-gray-50 rounded-lg border">
        <div
          class="kanban-header p-4 border-b flex justify-between items-center rounded-t-lg bg-green-50 border-green-200"
        >
          <div class="flex items-center gap-2">
            <h3 class="text-form-label font-semibold text-green-800">Completed</h3>
            <button
              class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white hover:bg-green-700 transition-colors"
              title="Add new project to Completed"
              @click="handleAddProject('completed')"
            >
              <Plus class="h-3 w-3" />
            </button>
          </div>
          <span class="text-caption text-green-600">{{ completedProjects.length }}</span>
        </div>
        <draggable
          v-model="completedProjects"
          group="projects"
          :animation="200"
          ghost-class="ghost-card"
          chosen-class="chosen-card"
          drag-class="drag-card"
          class="kanban-content p-2 space-y-2 min-h-[200px]"
          item-key="projectId"
          @change="event => handleDragChange(event, 'completed')"
        >
          <template #item="{ element: project }">
            <ProjectKanbanCard
              :key="project.projectId"
              :project="project"
              :tasks="getTasksForProject(project.projectId)"
              :is-selected="selectedProject?.projectId === project.projectId"
              @update:status="handleStatusUpdate"
              @click="handleCardClick"
            />
          </template>
        </draggable>
        <div
          v-if="completedProjects.length === 0"
          class="text-caption text-muted-foreground p-4 text-center"
        >
          No projects in completed stage
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Plus } from 'lucide-vue-next';
import draggable from 'vuedraggable';
import ProjectKanbanCard from './ProjectKanbanCard.vue';
import type { Project, Task } from '@/types/domain/entities';

interface Props {
  projects: Project[];
  tasks: Task[];
  selectedProject?: Project | null;
}

interface Emits {
  (e: 'update:status', projectId: string, newStatus: string): void;
  (e: 'project-click', project: Project): void;
  (e: 'add-project', status: string): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// Helper function to get tasks for a specific project
const getTasksForProject = (projectId: string): Task[] => {
  return props.tasks.filter(task => task.projectId === projectId);
};

// Mobile tab state
const activeTab = ref<string>('inquiry');

// Create reactive arrays for each status
const inquiryProjects = ref<Project[]>([]);
const quoteProjects = ref<Project[]>([]);
const deliveryProjects = ref<Project[]>([]);
const completedProjects = ref<Project[]>([]);

// Computed property for mobile column data
const kanbanColumns = computed(() => [
  {
    id: 'inquiry',
    title: 'Inquiry',
    color: 'blue',
    projects: inquiryProjects.value,
  },
  {
    id: 'quote',
    title: 'Quote',
    color: 'yellow',
    projects: quoteProjects.value,
  },
  {
    id: 'delivery',
    title: 'Delivery',
    color: 'orange',
    projects: deliveryProjects.value,
  },
  {
    id: 'completed',
    title: 'Completed',
    color: 'green',
    projects: completedProjects.value,
  },
]);

// Watch for changes in the projects prop and update the columns
watch(
  () => props.projects,
  newProjects => {
    inquiryProjects.value = newProjects.filter(project => project.status === 'inquiry');
    quoteProjects.value = newProjects.filter(project => project.status === 'quote');
    deliveryProjects.value = newProjects.filter(project => project.status === 'delivery');
    completedProjects.value = newProjects.filter(project => project.status === 'completed');
  },
  { immediate: true, deep: true }
);

// Handle drag and drop changes
const handleDragChange = (event: any, targetStatus: string) => {
  if (event.added) {
    // An item was added to this column
    const project = event.added.element;

    if (project.status !== targetStatus) {
      // Don't update the local status immediately - let the parent handle it
      // This prevents conflicts with the parent's state management
      emit('update:status', project.projectId, targetStatus);
    }
  }
};

// Handle manual status updates from cards
const handleStatusUpdate = (projectId: string, newStatus: string) => {
  emit('update:status', projectId, newStatus);
};

const handleCardClick = (project: Project) => {
  emit('project-click', project);
};

const handleAddProject = (status: string) => {
  emit('add-project', status);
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
