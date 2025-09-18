<script setup lang="ts" generic="T">
import { computed, ref, watch } from 'vue';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Badge } from '@/ui/badge';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { Inbox, Search, X } from 'lucide-vue-next';
import type { Stat, UIBreadcrumbItem } from '@/types/ui';

export interface CardListDetailFilter {
  key: string;
  label: string;
  count?: number;
}

export interface CardListDetailProps<T> {
  title: string;
  subtitle?: string;
  listTitle: string;
  items: T[];
  loading?: boolean;
  showSidebar?: boolean;
  filters?: CardListDetailFilter[];
  breadcrumbs?: UIBreadcrumbItem[];
  showStats?: boolean;
  stats?: Stat[];
  getItemId: (item: T) => string | number;
  getItemTitle: (item: T) => string;
  getItemDescription: (item: T) => string;
  getItemDate?: (item: T) => string;
  getItemTags?: (item: T) => string[];
  filterItems?: (items: T[], query: string, activeFilter?: string) => T[];
}

const props = withDefaults(defineProps<CardListDetailProps<T>>(), {
  loading: false,
  showSidebar: false,
  breadcrumbs: () => [],
  showStats: false,
  stats: () => [],
  getItemDate: () => '',
  getItemTags: () => [],
});

const emit = defineEmits<{
  itemSelected: [item: T | null];
  search: [query: string];
  filterChanged: [filter: string | null];
}>();

const selectedItem = ref<T | null>(null);
const searchQuery = ref('');
const activeFilter = ref<string | null>(null);

const filteredItems = computed(() => {
  let result = props.items;

  if (searchQuery.value || activeFilter.value) {
    if (props.filterItems) {
      result = props.filterItems(result, searchQuery.value, activeFilter.value ?? undefined);
    } else {
      // Default filtering logic
      if (searchQuery.value) {
        result = result.filter(
          item =>
            props.getItemTitle(item).toLowerCase().includes(searchQuery.value.toLowerCase()) ||
            props.getItemDescription(item).toLowerCase().includes(searchQuery.value.toLowerCase())
        );
      }
    }
  }

  return result;
});

const selectItem = (item: T) => {
  selectedItem.value = item;
  emit('itemSelected', item);
};

const clearSelection = () => {
  selectedItem.value = null;
  emit('itemSelected', null);
};

const handleSearch = () => {
  emit('search', searchQuery.value);
};

const setActiveFilter = (filterKey: string) => {
  if (activeFilter.value === filterKey) {
    activeFilter.value = null;
  } else {
    activeFilter.value = filterKey;
  }
  emit('filterChanged', activeFilter.value);
};

watch(
  () => props.items,
  () => {
    // Clear selection if selected item is no longer in the list
    if (selectedItem.value) {
      const stillExists = props.items.some(
        item => props.getItemId(item) === props.getItemId(selectedItem.value)
      );
      if (!stillExists) {
        clearSelection();
      }
    }
  }
);

defineExpose({
  selectedItem: computed(() => selectedItem.value),
  selectItem,
  clearSelection,
});
</script>

<template>
  <div class="flex h-screen flex-col">
    <StandardHeader
      :title="props.title"
      :breadcrumbs="props.breadcrumbs"
      :show-stats="props.showStats"
      :stats="props.stats"
    />

    <div class="flex flex-1 overflow-hidden">
      <!-- Sidebar Navigation (optional) -->
      <div v-if="showSidebar" class="w-64 border-r bg-background p-4">
        <slot name="sidebar" />
      </div>

      <!-- Card List Panel -->
      <div class="flex w-1/3 flex-col border-r">
        <!-- Search and Controls -->
        <div class="border-b p-4">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="text-lg font-semibold">{{ listTitle }}</h2>
            <div class="flex items-center gap-2">
              <slot name="list-actions" />
            </div>
          </div>

          <div class="relative">
            <Search class="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              v-model="searchQuery"
              placeholder="Search..."
              class="h-9 pl-8"
              @input="handleSearch"
            />
          </div>

          <div v-if="filters && filters.length > 0" class="mt-3 flex flex-wrap gap-2">
            <Button
              v-for="filter in filters"
              :key="filter.key"
              variant="ghost"
              size="sm"
              :class="{ 'bg-accent': activeFilter === filter.key }"
              @click="setActiveFilter(filter.key)"
            >
              {{ filter.label }}
              <Badge v-if="filter.count" variant="secondary" class="ml-1">
                {{ filter.count }}
              </Badge>
            </Button>
          </div>
        </div>

        <!-- Card Grid -->
        <div class="flex-1 overflow-y-auto p-4">
          <div v-if="loading" class="flex justify-center py-8">
            <LoadingSpinner />
          </div>

          <div
            v-else-if="filteredItems.length === 0"
            class="flex flex-col items-center justify-center py-16 text-center"
          >
            <div class="mb-4 text-muted-foreground">
              <slot name="empty-state">
                <p>No items found</p>
              </slot>
            </div>
          </div>

          <div v-else class="space-y-2">
            <div
              v-for="item in filteredItems"
              :key="getItemId(item)"
              class="cursor-pointer rounded-lg border p-4 transition-colors hover:bg-accent"
              :class="{
                'bg-accent ring-1 ring-ring':
                  selectedItem && getItemId(selectedItem as T) === getItemId(item),
              }"
              @click="selectItem(item)"
            >
              <slot
                name="card"
                :item="item"
                :is-selected="selectedItem && getItemId(selectedItem as T) === getItemId(item)"
              >
                <!-- Default card layout -->
                <div class="space-y-2">
                  <div class="flex items-start justify-between">
                    <h3 class="font-medium truncate">{{ getItemTitle(item) }}</h3>
                    <span class="text-caption whitespace-nowrap ml-2">
                      {{ getItemDate(item) }}
                    </span>
                  </div>
                  <p class="text-caption line-clamp-2">
                    {{ getItemDescription(item) }}
                  </p>
                  <div v-if="getItemTags(item).length > 0" class="flex flex-wrap gap-1">
                    <Badge
                      v-for="tag in getItemTags(item)"
                      :key="tag"
                      variant="secondary"
                      class="text-caption"
                    >
                      {{ tag }}
                    </Badge>
                  </div>
                </div>
              </slot>
            </div>
          </div>
        </div>
      </div>

      <!-- Detail Panel -->
      <div class="flex flex-1 flex-col">
        <div v-if="!selectedItem" class="flex flex-1 items-center justify-center text-center">
          <div class="text-muted-foreground">
            <slot name="no-selection">
              <div class="mb-4">
                <Inbox class="mx-auto h-12 w-12" />
              </div>
              <p>Select an item to view details</p>
            </slot>
          </div>
        </div>

        <div v-else class="flex flex-1 flex-col min-h-0">
          <!-- Detail Header -->
          <div class="border-b p-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <slot name="detail-actions" :item="selectedItem" />
              </div>
              <Button variant="ghost" size="sm" @click="clearSelection">
                <X class="h-4 w-4" />
              </Button>
            </div>
          </div>

          <!-- Detail Content -->
          <div class="flex-1 overflow-y-auto p-6 min-h-0">
            <slot name="detail" :item="selectedItem" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
