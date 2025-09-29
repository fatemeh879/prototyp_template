<template>
  <div class="min-h-screen bg-background">
    <StandardHeader
      title="Page Builder"
      :breadcrumbs="[
        { label: 'Development', to: '/home' },
        { label: 'Page Builder', isCurrentPage: true },
      ]"
    />

    <div class="flex h-[calc(100vh-200px)]">
      <!-- Component Palette -->
      <div class="w-60 bg-muted/50 border-r border-border overflow-y-auto scrollbar-thin">
        <h3 class="font-semibold text-sm mb-4 ml-2 text-foreground/80">Components</h3>

        <div v-if="loading" class="">
          <div v-for="i in 5" :key="i" class="h-12 bg-muted animate-pulse rounded" />
        </div>

        <div v-else class="">
          <div
            v-for="component in groupedComponents"
            :key="component.componentName"
            class="mx-2 my-1"
          >
            <!-- Main Component (Default variation) -->
            <div
              :draggable="true"
              class="group p-3 bg-card border border-border/50 rounded-lg cursor-move hover:bg-accent hover:border-accent-foreground/20 transition-colors"
              @dragstart="handleDragStart($event, component.defaultVariation)"
              @dragend="handleDragEnd"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <div class="text-sm font-medium">
                    {{ component.componentName }}
                  </div>
                  <div class="text-xs mt-1">
                    {{ component.defaultVariation.name }}
                  </div>
                </div>
                <div class="flex items-center">
                  <!-- Variations dropdown -->
                  <button
                    v-if="component.variations.length > 1"
                    class="opacity-60 hover:opacity-100 transition-opacity p-1 rounded hover:bg-accent"
                    @click.stop="toggleVariations(component.componentName)"
                  >
                    <svg
                      class="w-4 h-4 text-muted-foreground transition-transform"
                      :class="{ 'rotate-180': expandedComponents.has(component.componentName) }"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Expanded Variations -->
            <div
              v-if="
                expandedComponents.has(component.componentName) && component.variations.length > 1
              "
              class="mt-1 ml-3 space-y-1"
            >
              <div
                v-for="variation in component.variations"
                :key="variation.id"
                :draggable="true"
                class="group p-2 bg-card/60 border border-border/30 rounded cursor-move hover:bg-accent/60 hover:border-accent-foreground/20 transition-colors"
                @dragstart="handleDragStart($event, variation)"
                @dragend="handleDragEnd"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <div class="text-xs font-medium text-card-foreground/90">
                      {{ variation.name }}
                    </div>
                  </div>
                  <div class="opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg
                      class="w-3 h-3 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Canvas Area -->
      <div class="flex-1 relative bg-background">
        <div
          ref="canvasRef"
          class="w-full h-full relative"
          :class="{ 'bg-accent/20': isDragOver }"
          @drop="handleDrop"
          @dragover.prevent="handleCanvasDragOver"
          @dragenter.prevent
        >
          <!-- Grid Overlay (always visible) -->
          <div
            class="absolute inset-0 pointer-events-none"
            :style="{
              backgroundImage: `
                repeating-linear-gradient(
                  to right,
                  hsl(var(--muted-foreground) / 0.08) 0,
                  hsl(var(--muted-foreground) / 0.08) 1px,
                  transparent 1px,
                  transparent ${gridSize}px
                ),
                repeating-linear-gradient(
                  to bottom,
                  hsl(var(--muted-foreground) / 0.08) 0,
                  hsl(var(--muted-foreground) / 0.08) 1px,
                  transparent 1px,
                  transparent ${gridSize}px
                ),
                repeating-linear-gradient(
                  to right,
                  hsl(var(--muted-foreground) / 0.15) 0,
                  hsl(var(--muted-foreground) / 0.15) 1px,
                  transparent 1px,
                  transparent ${gridSize * 5}px
                ),
                repeating-linear-gradient(
                  to bottom,
                  hsl(var(--muted-foreground) / 0.15) 0,
                  hsl(var(--muted-foreground) / 0.15) 1px,
                  transparent 1px,
                  transparent ${gridSize * 5}px
                )
              `,
            }"
          />

          <!-- Snapped cell highlight and crosshair while dragging over -->
          <template v-if="isDragOver && hoverSnapPos && snapToGrid">
            <div
              class="absolute border border-primary/40 bg-primary/5 rounded-sm pointer-events-none"
              :style="{
                left: hoverSnapPos.x + 'px',
                top: hoverSnapPos.y + 'px',
                width: gridSize + 'px',
                height: gridSize + 'px',
                zIndex: 5,
              }"
            />
            <div
              class="absolute bg-primary/30 pointer-events-none"
              :style="{
                left: hoverSnapPos.x + 'px',
                top: 0,
                width: '1px',
                height: '100%',
                zIndex: 4,
              }"
            />
            <div
              class="absolute bg-primary/30 pointer-events-none"
              :style="{
                top: hoverSnapPos.y + 'px',
                left: 0,
                height: '1px',
                width: '100%',
                zIndex: 4,
              }"
            />
          </template>

          <!-- Drag Preview while over canvas -->
          <div
            v-if="isDragOver && draggedStory && hoverSnapPos"
            :style="{
              position: 'absolute',
              left: hoverSnapPos.x + 'px',
              top: hoverSnapPos.y + 'px',
              zIndex: 6,
            }"
            class="pointer-events-none"
          >
            <div class="relative bg-card border border-border/50 rounded-lg p-2 opacity-90">
              <component :is="draggedStory.component" v-bind="draggedStory.args" />
            </div>
          </div>
          <!-- Drop Zone Indicator -->
          <div
            v-if="canvasItems.length === 0 && !isDragOver"
            class="absolute inset-0 flex items-center justify-center text-muted-foreground"
          >
            <div class="text-center">
              <svg
                class="w-12 h-12 mx-auto mb-4 opacity-50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              <p class="text-lg font-medium">Drop components here</p>
              <p class="text-sm mt-1">Drag components from the left panel to build your page</p>
            </div>
          </div>

          <!-- Drag Over Indicator -->
          <div
            v-if="isDragOver"
            class="absolute inset-0 flex items-center justify-center text-primary bg-primary/5 border-2 border-dashed border-primary/30"
          >
            <div class="text-center">
              <svg
                class="w-8 h-8 mx-auto mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              <p class="font-medium">Drop here</p>
            </div>
          </div>

          <!-- Canvas Items -->
          <div
            v-for="item in canvasItems"
            :key="item.id"
            :style="{
              position: 'absolute',
              left: item.position.x + 'px',
              top: item.position.y + 'px',
              zIndex: item.selected ? 10 : 1,
            }"
            class="group"
            @click="selectItem(item.id)"
            @mousedown="startDragging(item.id, $event)"
          >
            <!-- Selection Border -->
            <div
              v-if="item.selected"
              class="absolute -inset-2 border-2 border-primary rounded-lg pointer-events-none"
            />

            <!-- Component Wrapper -->
            <div
              class="relative bg-card border border-border/50 rounded-lg p-2"
              :class="{ 'shadow-lg': item.selected }"
            >
              <!-- Component -->
              <component :is="item.component" v-bind="item.args" class="pointer-events-none" />

              <!-- Controls -->
              <div v-if="item.selected" class="absolute -top-8 left-0 flex items-center gap-1">
                <Button
                  size="sm"
                  variant="destructive"
                  class="h-6 w-6 p-0"
                  @click.stop="removeItem(item.id)"
                >
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <!-- Canvas Controls -->
        <div
          class="absolute top-4 right-4 flex items-center gap-3 bg-card/80 backdrop-blur-sm border border-border/50 rounded-lg px-3 py-2"
        >
          <div class="flex items-center gap-2">
            <span class="text-xs text-muted-foreground">Snap</span>
            <Switch :checked="snapToGrid" @update:checked="(v: boolean) => (snapToGrid = v)" />
          </div>
          <div
            class="w-44 flex items-center gap-2"
            :class="{ 'opacity-50 pointer-events-none': !snapToGrid }"
          >
            <span class="text-xs text-muted-foreground">Grid</span>
            <Slider v-model="gridSizeModel" :min="4" :max="64" :step="1" />
          </div>
          <div class="text-[10px] text-muted-foreground hidden md:block">
            Hold Alt to disable snapping
          </div>
          <Button
            variant="outline"
            size="sm"
            :disabled="canvasItems.length === 0"
            @click="showSaveDialog"
          >
            Save Page
          </Button>
          <Button variant="outline" size="sm" @click="showLoadDialog">Load Page</Button>
          <Button
            variant="outline"
            size="sm"
            :disabled="canvasItems.length === 0"
            @click="clearCanvas"
          >
            Clear All
          </Button>
          <Button
            variant="outline"
            size="sm"
            :disabled="canvasItems.length === 0"
            @click="exportLayout"
          >
            Export JSON
          </Button>
        </div>
      </div>
    </div>

    <!-- Save Page Dialog -->
    <Dialog v-model:open="showSaveDialogState">
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{{ currentPageId ? 'Update Page' : 'Save Page' }}</DialogTitle>
          <DialogDescription>
            {{
              currentPageId
                ? 'Update your page with the current layout'
                : 'Save your current layout as a new page'
            }}
          </DialogDescription>
        </DialogHeader>

        <div class="space-y-4">
          <div>
            <Label for="page-name" class="text-form-label">Page Name *</Label>
            <Input
              id="page-name"
              v-model="saveForm.name"
              placeholder="Enter page name"
              class="form-xs"
              required
            />
          </div>

          <div>
            <Label for="page-description" class="text-form-label">Description</Label>
            <Textarea
              id="page-description"
              v-model="saveForm.description"
              placeholder="Optional description"
              class="form-xs"
              rows="3"
            />
          </div>

          <div>
            <Label for="page-category" class="text-form-label">Category</Label>
            <Select v-model="saveForm.category">
              <SelectTrigger class="form-xs">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="landing">Landing Page</SelectItem>
                <SelectItem value="dashboard">Dashboard</SelectItem>
                <SelectItem value="form">Form</SelectItem>
                <SelectItem value="list">List Page</SelectItem>
                <SelectItem value="detail">Detail Page</SelectItem>
                <SelectItem value="settings">Settings</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="help">Help</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label for="page-tags" class="text-form-label">Tags</Label>
            <Input
              id="page-tags"
              v-model="saveForm.tags"
              placeholder="Enter tags separated by commas"
              class="form-xs"
            />
          </div>
        </div>

        <div class="flex justify-end gap-2 mt-6">
          <Button variant="outline" @click="showSaveDialogState = false">Cancel</Button>
          <Button :disabled="!saveForm.name.trim() || pageService.saving.value" @click="savePage">
            {{ pageService.saving.value ? 'Saving...' : currentPageId ? 'Update' : 'Save' }}
          </Button>
        </div>
      </DialogContent>
    </Dialog>

    <!-- Load Page Dialog -->
    <Dialog v-model:open="showLoadDialogState">
      <DialogContent class="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Load Page</DialogTitle>
          <DialogDescription>Select a saved page to load into the builder</DialogDescription>
        </DialogHeader>

        <div class="space-y-4">
          <div v-if="pageService.loading.value" class="text-center py-4">
            <div class="text-muted-foreground">Loading pages...</div>
          </div>

          <div v-else-if="availablePages.length === 0" class="text-center py-4">
            <div class="text-muted-foreground">No saved pages found</div>
          </div>

          <div v-else class="space-y-2">
            <div
              v-for="page in availablePages"
              :key="page.id"
              class="flex items-center space-x-3 p-3 rounded-lg border cursor-pointer hover:bg-accent"
              :class="{ 'bg-accent': selectedPageToLoad === page.id }"
              @click="selectedPageToLoad = page.id"
            >
              <input v-model="selectedPageToLoad" type="radio" :value="page.id" class="w-4 h-4" />
              <div class="flex-1 min-w-0">
                <div class="text-sm font-medium">{{ page.name }}</div>
                <div class="text-xs text-muted-foreground">
                  {{ page.description || 'No description' }}
                </div>
                <div class="text-xs text-muted-foreground mt-1">
                  {{ page.category }} • {{ page.status }} •
                  {{ page.layout.components.length }} components
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 mt-6">
          <Button variant="outline" @click="showLoadDialogState = false">Cancel</Button>
          <Button variant="outline" @click="createNewPage">New Page</Button>
          <Button :disabled="!selectedPageToLoad" @click="loadPage">Load Page</Button>
        </div>
      </DialogContent>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { type Component, onMounted, onUnmounted, ref, watch } from 'vue';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Button } from '@/ui/button';
import { Switch } from '@/ui/switch';
import { Slider } from '@/ui/slider';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/ui/dialog';
import { Input } from '@/ui/input';
import { Label } from '@/ui/label';
import { Textarea } from '@/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { usePageService } from '@/composables/usePageService';
import type { CreatePageRequest, LayoutComponent, Page, PageLayout } from '@/types/domain';

interface StoryComponent {
  id: string;
  name: string;
  category: string;
  component: Component;
  args: Record<string, unknown>;
  componentName?: string;
}

interface GroupedComponent {
  componentName: string;
  defaultVariation: StoryComponent;
  variations: StoryComponent[];
}

interface StoryMeta {
  component?: Component;
  title?: string;
  [key: string]: unknown;
}

interface StoryConfig {
  args?: Record<string, unknown>;
  [key: string]: unknown;
}

interface CanvasItem {
  id: string;
  storyId: string;
  component: Component;
  args: Record<string, unknown>;
  position: { x: number; y: number };
  selected: boolean;
}

const stories = ref<StoryComponent[]>([]);
const groupedComponents = ref<GroupedComponent[]>([]);
const expandedComponents = ref(new Set<string>());
const canvasItems = ref<CanvasItem[]>([]);
const loading = ref(true);
const isDragOver = ref(false);
const hoverSnapPos = ref<{ x: number; y: number } | null>(null);
const draggedStory = ref<StoryComponent | null>(null);
const selectedItemId = ref<string | null>(null);
const canvasRef = ref<HTMLElement>();

// Dragging state
const isDraggingItem = ref(false);
const dragOffset = ref({ x: 0, y: 0 });

// Grid snapping
const gridSize = ref(20);
const snapToGrid = ref(true);
const dropOffset = { x: 50, y: 25 } as const;
// Interactive controls state
const gridSizeModel = ref<number[]>([gridSize.value]);
const isSnapOverride = ref(false); // Hold Alt to temporarily disable snapping

// Page service and save/load functionality
const pageService = usePageService();
const showSaveDialogState = ref(false);
const showLoadDialogState = ref(false);
const currentPageId = ref<string | null>(null);

// Save dialog form
const saveForm = ref({
  name: '',
  description: '',
  category: 'other',
  tags: '',
});

// Load dialog state
const availablePages = ref<Page[]>([]);
const selectedPageToLoad = ref<string | null>(null);

watch(gridSizeModel, val => {
  if (Array.isArray(val) && typeof val[0] === 'number') {
    gridSize.value = Math.max(4, Math.floor(val[0]));
  }
});

watch(gridSize, val => {
  if (gridSizeModel.value[0] !== val) {
    gridSizeModel.value = [val];
  }
});

const loadStoryComponents = async () => {
  try {
    // Use Vite's glob import to load all story files
    const storyModules = import.meta.glob('../stories/**/*.stories.ts');
    const loadedStories: StoryComponent[] = [];

    for (const path in storyModules) {
      try {
        const loader = storyModules[path];
        if (!loader) continue;
        const module = (await loader()) as Record<string, unknown>;
        const { default: meta, ...namedExports } = module;
        const storyMeta = meta as StoryMeta;

        if (!storyMeta?.component) continue;

        // Extract category and component name from title
        const titleParts = typeof storyMeta.title === 'string' ? storyMeta.title.split('/') : [];
        const category = titleParts[0] ?? 'Components';
        const componentName =
          titleParts[1] ?? (typeof storyMeta.title === 'string' ? storyMeta.title : 'Unknown');

        // Add each story variant
        Object.entries(namedExports).forEach(([storyName, storyConfig]: [string, unknown]) => {
          if (storyConfig && typeof storyConfig === 'object') {
            const typedStoryConfig = storyConfig as StoryConfig;
            if (storyMeta.component) {
              loadedStories.push({
                id: `${componentName}--${storyName}`,
                name: storyName.replace(/([A-Z])/g, ' $1').trim(),
                category,
                component: storyMeta.component,
                args: typedStoryConfig.args ?? {},
                componentName, // Add this for easier grouping
              });
            }
          }
        });
      } catch (error) {
        console.warn(`Failed to load story from ${path}:`, error);
      }
    }

    stories.value = loadedStories.sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.name.localeCompare(b.name);
    });

    // Group components by their base component name
    groupedComponents.value = groupStoriesByComponent(loadedStories);
  } catch (error) {
    console.error('Failed to load stories:', error);
  } finally {
    loading.value = false;
  }
};

const groupStoriesByComponent = (stories: StoryComponent[]): GroupedComponent[] => {
  const groups = new Map<string, StoryComponent[]>();

  stories.forEach(story => {
    // Use the componentName from the story object
    const componentName = (story.componentName ?? story.id.split('--')[0]) as string;

    if (!groups.has(componentName)) {
      groups.set(componentName, []);
    }
    const group = groups.get(componentName);
    if (group) {
      group.push(story);
    }
  });

  const grouped = Array.from(groups.entries())
    .map(([componentName, variations]) => {
      // Sort variations to put "Default" first, then alphabetically
      const sortedVariations = variations.sort((a, b) => {
        if (a.name === 'Default') return -1;
        if (b.name === 'Default') return 1;
        if (a.name === 'Primary') return -1;
        if (b.name === 'Primary') return 1;
        return a.name.localeCompare(b.name);
      });

      if (sortedVariations.length === 0) {
        return null;
      }

      return {
        componentName,
        defaultVariation: sortedVariations[0] as StoryComponent,
        variations: sortedVariations,
      } as GroupedComponent;
    })
    .filter((g): g is GroupedComponent => g !== null)
    .sort((a, b) => a.componentName.localeCompare(b.componentName));

  return grouped;
};

const toggleVariations = (componentName: string) => {
  if (expandedComponents.value.has(componentName)) {
    expandedComponents.value.delete(componentName);
  } else {
    expandedComponents.value.add(componentName);
  }
};

// Grid snapping utility function
const snapPositionToGrid = (position: { x: number; y: number }) => {
  if (!snapToGrid.value || isSnapOverride.value) return position;

  return {
    x: Math.round(position.x / gridSize.value) * gridSize.value,
    y: Math.round(position.y / gridSize.value) * gridSize.value,
  };
};

const handleDragStart = (event: DragEvent, story: StoryComponent) => {
  draggedStory.value = story;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'copy';
    event.dataTransfer.setData('text/plain', story.id);
  }

  // Add drag image
  if (event.target instanceof HTMLElement) {
    event.target.style.opacity = '0.5';
  }
};

const handleDragEnd = (event: DragEvent) => {
  if (event.target instanceof HTMLElement) {
    event.target.style.opacity = '1';
  }
  draggedStory.value = null;
  isDragOver.value = false;
};

const handleDrop = (event: DragEvent) => {
  event.preventDefault();
  isDragOver.value = false;
  hoverSnapPos.value = null;

  if (!draggedStory.value || !canvasRef.value) return;

  const rect = canvasRef.value.getBoundingClientRect();
  const x = event.clientX - rect.left - dropOffset.x; // Offset to center the component
  const y = event.clientY - rect.top - dropOffset.y;

  // Apply grid snapping to drop position
  const snappedPosition = snapPositionToGrid({
    x: Math.max(0, x),
    y: Math.max(0, y),
  });

  const newItem: CanvasItem = {
    id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    storyId: draggedStory.value.id,
    component: draggedStory.value.component,
    args: { ...draggedStory.value.args },
    position: snappedPosition,
    selected: false,
  };

  canvasItems.value.push(newItem);
  selectItem(newItem.id);
};

const selectItem = (itemId: string) => {
  canvasItems.value.forEach(item => {
    item.selected = item.id === itemId;
  });
  selectedItemId.value = itemId;
};

const removeItem = (itemId: string) => {
  const index = canvasItems.value.findIndex(item => item.id === itemId);
  if (index > -1) {
    canvasItems.value.splice(index, 1);
    selectedItemId.value = null;
  }
};

const startDragging = (itemId: string, event: MouseEvent) => {
  if (event.button !== 0) return; // Only left click

  const item = canvasItems.value.find(i => i.id === itemId);
  if (!item) return;

  isDraggingItem.value = true;
  dragOffset.value = {
    x: event.clientX - item.position.x,
    y: event.clientY - item.position.y,
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDraggingItem.value || !canvasRef.value) return;

    const rect = canvasRef.value.getBoundingClientRect();
    const x = e.clientX - rect.left - dragOffset.value.x;
    const y = e.clientY - rect.top - dragOffset.value.y;

    // Apply grid snapping to drag position
    const constrainedPosition = {
      x: Math.max(0, Math.min(x, rect.width - 200)),
      y: Math.max(0, Math.min(y, rect.height - 100)),
    };

    const snappedPosition = snapPositionToGrid(constrainedPosition);
    item.position.x = snappedPosition.x;
    item.position.y = snappedPosition.y;
  };

  const handleMouseUp = () => {
    isDraggingItem.value = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', handleMouseUp);
};

const clearCanvas = () => {
  canvasItems.value = [];
  selectedItemId.value = null;
};

const exportLayout = () => {
  const layout = {
    version: '1.0',
    components: canvasItems.value.map(item => ({
      id: item.id,
      storyId: item.storyId,
      position: item.position,
      args: item.args,
    })),
  };

  const blob = new Blob([JSON.stringify(layout, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `page-layout-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Handle drag over for visual feedback
const handleDragOver = () => {
  isDragOver.value = true;
};

const handleDragLeave = (event: DragEvent) => {
  // Only hide indicator if leaving the canvas entirely
  if (!canvasRef.value?.contains(event.relatedTarget as Node)) {
    isDragOver.value = false;
    hoverSnapPos.value = null;
  }
};

const handleCanvasDragOver = (event: DragEvent) => {
  if (!canvasRef.value) return;
  const rect = canvasRef.value.getBoundingClientRect();
  const x = event.clientX - rect.left - dropOffset.x;
  const y = event.clientY - rect.top - dropOffset.y;

  const snapped = snapPositionToGrid({ x, y });
  hoverSnapPos.value = { x: Math.max(0, snapped.x), y: Math.max(0, snapped.y) };
};

// Save/Load functionality
const showSaveDialog = () => {
  // Pre-fill form if we're editing an existing page
  if (currentPageId.value && pageService.currentPage.value) {
    const page = pageService.currentPage.value;
    saveForm.value = {
      name: page.name,
      description: page.description || '',
      category: page.category || 'other',
      tags: page.tags?.join(', ') || '',
    };
  } else {
    // Clear form for new page
    saveForm.value = {
      name: '',
      description: '',
      category: 'other',
      tags: '',
    };
  }
  showSaveDialogState.value = true;
};

const showLoadDialog = async () => {
  // Load available pages
  await pageService.loadPages();
  availablePages.value = pageService.pages.value;
  selectedPageToLoad.value = null;
  showLoadDialogState.value = true;
};

const savePage = async () => {
  if (!saveForm.value.name.trim()) {
    return; // Form validation should handle this
  }

  // Convert canvas items to layout components
  const layoutComponents: LayoutComponent[] = canvasItems.value.map(item => ({
    id: item.id,
    storyId: item.storyId,
    componentName: item.component.name || 'Unknown',
    variationName: 'Default', // Could be extracted from storyId
    position: item.position,
    args: item.args,
  }));

  const layout: PageLayout = {
    version: '1.0',
    gridSize: gridSize.value,
    snapToGrid: snapToGrid.value,
    components: layoutComponents,
    metadata: {
      canvasSize: canvasRef.value
        ? {
            width: canvasRef.value.clientWidth,
            height: canvasRef.value.clientHeight,
          }
        : undefined,
    },
  };

  const request: CreatePageRequest = {
    name: saveForm.value.name.trim(),
    description: saveForm.value.description.trim() || undefined,
    layout,
    category: saveForm.value.category,
    tags: saveForm.value.tags
      ? saveForm.value.tags
          .split(',')
          .map(t => t.trim())
          .filter(Boolean)
      : undefined,
    status: 'draft',
  };

  let result: Page | null;

  if (currentPageId.value) {
    // Update existing page
    result = await pageService.updatePage(currentPageId.value, request);
  } else {
    // Create new page
    result = await pageService.createPage(request);
  }

  if (result) {
    currentPageId.value = result.id;
    showSaveDialogState.value = false;
  }
};

const loadPage = async () => {
  if (!selectedPageToLoad.value) return;

  const page = await pageService.loadPage(selectedPageToLoad.value);
  if (!page) return;

  // Clear current canvas
  clearCanvas();

  // Load page data
  currentPageId.value = page.id;
  gridSize.value = page.layout.gridSize || 20;
  snapToGrid.value = page.layout.snapToGrid ?? true;

  // Convert layout components back to canvas items
  const newCanvasItems: CanvasItem[] = [];

  for (const layoutComp of page.layout.components) {
    // Find the story component
    const story = stories.value.find(s => s.id === layoutComp.storyId);
    if (story) {
      newCanvasItems.push({
        id: layoutComp.id,
        storyId: layoutComp.storyId,
        component: story.component,
        args: layoutComp.args,
        position: layoutComp.position,
        selected: false,
      });
    }
  }

  canvasItems.value = newCanvasItems;
  showLoadDialogState.value = false;
};

const createNewPage = () => {
  currentPageId.value = null;
  clearCanvas();
};

onMounted(() => {
  loadStoryComponents();

  // Add global event listeners for canvas drag events
  if (canvasRef.value) {
    canvasRef.value.addEventListener('dragenter', handleDragOver);
    canvasRef.value.addEventListener('dragleave', handleDragLeave);
  }

  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  window.addEventListener('blur', handleWindowBlur);
});

// Define handlers in setup scope so we can clean up properly
const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Alt') {
    isSnapOverride.value = true;
  }
};

const handleKeyUp = (e: KeyboardEvent) => {
  if (e.key === 'Alt') {
    isSnapOverride.value = false;
  }
};

const handleWindowBlur = () => {
  isSnapOverride.value = false;
};

onUnmounted(() => {
  if (canvasRef.value) {
    canvasRef.value.removeEventListener('dragenter', handleDragOver);
    canvasRef.value.removeEventListener('dragleave', handleDragLeave);
  }
  window.removeEventListener('keydown', handleKeyDown);
  window.removeEventListener('keyup', handleKeyUp);
  window.removeEventListener('blur', handleWindowBlur);
});
</script>

<style scoped>
.scrollbar-thin {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted-foreground) / 0.3) transparent;
}

.scrollbar-thin::-webkit-scrollbar {
  width: 6px;
}

.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}

.scrollbar-thin::-webkit-scrollbar-thumb {
  background-color: hsl(var(--muted-foreground) / 0.3);
  border-radius: 3px;
}

.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background-color: hsl(var(--muted-foreground) / 0.5);
}
</style>
