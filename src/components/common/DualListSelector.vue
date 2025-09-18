<script setup lang="ts">
import { computed } from 'vue';
import { Button } from '@/ui/button';
import { Badge } from '@/ui/badge';
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import type { DualListItem, DualListSelectorProps } from '@/types/ui';

interface Props extends DualListSelectorProps {}

const props = withDefaults(defineProps<Props>(), {
  availableTitle: 'Tillgängliga',
  selectedTitle: 'Valda',
  readonly: false,
});

const emit = defineEmits<{
  'update:selectedItems': [items: DualListItem[]];
}>();

// Filtered lists (no search, just filter out selected from available)
const filteredAvailable = computed(() => {
  return props.availableItems.filter(
    item => !props.selectedItems.some(selected => selected.id === item.id)
  );
});

const filteredSelected = computed(() => {
  return props.selectedItems;
});

// Group items by category
const groupedAvailable = computed(() => {
  const groups: Record<string, DualListItem[]> = {};
  filteredAvailable.value.forEach(item => {
    const category = item.category ?? 'Övrigt';
    groups[category] ??= [];
    groups[category].push(item);
  });
  return groups;
});

const groupedSelected = computed(() => {
  const groups: Record<string, DualListItem[]> = {};
  filteredSelected.value.forEach(item => {
    const category = item.category ?? 'Övrigt';
    groups[category] ??= [];
    groups[category].push(item);
  });
  return groups;
});

// Move individual items
const moveToSelected = (item: DualListItem) => {
  const newSelected = [...props.selectedItems, item];
  emit('update:selectedItems', newSelected);
};

const moveToAvailable = (item: DualListItem) => {
  const newSelected = props.selectedItems.filter(selected => selected.id !== item.id);
  emit('update:selectedItems', newSelected);
};
</script>

<template>
  <div class="flex gap-6 min-h-[500px] h-[70vh]">
    <!-- Left Panel - Available Items -->
    <div class="flex-1 flex flex-col">
      <div class="pb-3">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-heading-sm font-medium text-foreground">
            {{ availableTitle }}
            <Badge variant="secondary" class="ml-2">
              {{ filteredAvailable.length }}
            </Badge>
          </h3>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto border border-border rounded-lg p-3 bg-primary/10">
        <div
          v-if="Object.keys(groupedAvailable).length === 0"
          class="text-center py-8 text-muted-foreground"
        >
          <p class="text-body">Inga tillgängliga objekt</p>
        </div>
        <div v-else class="space-y-3">
          <div v-for="(items, category) in groupedAvailable" :key="category">
            <!-- Category Header -->
            <div
              class="flex items-center gap-2 px-2 py-1 bg-card/90 rounded-md border border-border shadow-sm"
            >
              <component
                :is="categoryIcons[category]"
                v-if="categoryIcons?.[category]"
                class="h-3 w-3 text-foreground/60"
              />
              <span class="text-form-label font-medium text-foreground/80">{{ category }}</span>
            </div>
            <!-- Items in Category -->
            <div class="space-y-1 pl-2">
              <div
                v-for="item in items"
                :key="item.id"
                class="flex items-center gap-2 p-2 rounded-md bg-card border border-border transition-colors hover:bg-accent/50"
              >
                <div class="flex-1 min-w-0">
                  <p class="text-body font-medium truncate">{{ item.label }}</p>
                  <p v-if="item.description" class="text-caption truncate">
                    {{ item.description }}
                  </p>
                </div>
                <Button
                  v-if="!readonly"
                  size="sm"
                  variant="outline"
                  class="h-7 w-7 p-0"
                  title="Aktivera behörighet"
                  @click="moveToSelected(item)"
                >
                  <ChevronRight class="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Panel - Selected Items -->
    <div class="flex-1 flex flex-col">
      <div class="pb-3">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-heading-sm font-medium text-foreground">
            {{ selectedTitle }}
            <Badge variant="default" class="ml-2">
              {{ filteredSelected.length }}
            </Badge>
          </h3>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto border border-border rounded-lg p-3 bg-primary/10">
        <div
          v-if="Object.keys(groupedSelected).length === 0"
          class="text-center py-8 text-muted-foreground"
        >
          <p class="text-body">Inga valda objekt</p>
        </div>
        <div v-else class="space-y-3">
          <div v-for="(items, category) in groupedSelected" :key="category">
            <!-- Category Header -->
            <div
              class="flex items-center gap-2 px-2 py-1 bg-card/90 rounded-md border border-border shadow-sm"
            >
              <component
                :is="categoryIcons[category]"
                v-if="categoryIcons?.[category]"
                class="h-3 w-3 text-foreground/60"
              />
              <span class="text-form-label font-medium text-foreground/80">{{ category }}</span>
            </div>
            <!-- Items in Category -->
            <div class="space-y-1 pl-2">
              <div
                v-for="item in items"
                :key="item.id"
                class="flex items-center gap-2 p-2 rounded-md bg-card border border-border transition-colors hover:bg-accent/50"
              >
                <Button
                  v-if="!readonly"
                  size="sm"
                  variant="outline"
                  class="h-7 w-7 p-0"
                  title="Inaktivera behörighet"
                  @click="moveToAvailable(item)"
                >
                  <ChevronLeft class="h-3 w-3" />
                </Button>
                <div class="flex-1 min-w-0">
                  <p class="text-body font-medium truncate">{{ item.label }}</p>
                  <p v-if="item.description" class="text-caption truncate">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
