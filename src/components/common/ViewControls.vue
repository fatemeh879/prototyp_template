<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import type {
  AcceptableValue,
  ActionButton,
  Filter,
  UIFilterOption as FilterOption,
} from '@/types/ui';

interface Props {
  // Action buttons (left side) - support both old and new prop names
  actionButtons?: ActionButton[];
  addActions?: ActionButton[];

  // Search functionality
  searchQuery?: string;
  searchPlaceholder?: string;
  showSearch?: boolean;

  // View switcher - use v-model pattern
  viewMode?: 'list' | 'grid';
  showViewSwitcher?: boolean;

  // Filter system - support both old individual filters and new filters array
  filters?: Filter[];

  // Legacy filter props (for backward compatibility)
  statusFilter?: string;
  filterOptions?: FilterOption[];
  secondaryFilter?: string;
  secondaryFilterOptions?: FilterOption[];
  secondaryFilterLabel?: string;

  // Additional actions (right side)
  additionalActions?: ActionButton[];
}

const props = withDefaults(defineProps<Props>(), {
  actionButtons: () => [],
  addActions: () => [],
  additionalActions: () => [],
  filters: () => [],
  filterOptions: () => [],
  secondaryFilterOptions: () => [],
  searchQuery: '',
  searchPlaceholder: 'Sök...',
  showSearch: true,
  viewMode: 'list',
  showViewSwitcher: true,
  statusFilter: '',
  secondaryFilter: '',
  secondaryFilterLabel: 'Filter',
});

const emit = defineEmits<{
  'update:searchQuery': [value: string];
  'update:search-query': [value: string];
  'update:statusFilter': [value: string];
  'update:secondaryFilter': [value: string];
  'update:viewMode': [value: 'list' | 'grid'];
  'update:filters': [value: Filter[]];
  'filter-change': [payload: { index: number; value: string; filter: Filter }];
}>();

// Computed property to get the correct action buttons (support both prop names)
const leftActionButtons = computed(() => {
  return props.addActions.length > 0 ? props.addActions : props.actionButtons;
});

const updateSearchQuery = (value: string | number) => {
  const stringValue = `${value}`;
  emit('update:searchQuery', stringValue);
  emit('update:search-query', stringValue);
};

// Legacy proxies to enable v-model on legacy selects
const statusFilterProxy = computed({
  get: () => props.statusFilter ?? '',
  set: (value: unknown) => emit('update:statusFilter', String(value ?? '')),
});

const secondaryFilterProxy = computed({
  get: () => props.secondaryFilter ?? '',
  set: (value: unknown) => emit('update:secondaryFilter', String(value ?? '')),
});

// Local reactive copy of filters so the UI reflects selection immediately
const localFilters = ref<Filter[]>(props.filters.map(f => ({ ...f })));

watch(
  () => props.filters,
  newFilters => {
    localFilters.value = newFilters.map(f => ({ ...f }));
  },
  { deep: true }
);

// Convert AcceptableValue to Select-compatible value
const convertToSelectValue = (
  value: AcceptableValue | Date | Array<AcceptableValue | Date> | undefined
): string => {
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) return String(value[0] ?? '');
  if (value instanceof Date) return value.toISOString();
  return String(value);
};

// Convert back from Select value to proper type
const convertFromSelectValue = (
  value: string,
  originalValue: AcceptableValue | Date | Array<AcceptableValue | Date> | undefined
): AcceptableValue | Date => {
  if (value === '') return null;
  if (originalValue instanceof Date) return new Date(value);
  if (typeof originalValue === 'boolean') return value === 'true';
  if (typeof originalValue === 'number') return Number(value);
  return value;
};

// Helper function to handle filter changes
const handleFilterChangeAtIndex = (index: number, value: string | number | null) => {
  const current = localFilters.value[index];
  if (!current) return;

  const convertedValue = convertFromSelectValue(String(value ?? ''), current.modelValue);

  // update local value for immediate UI feedback
  localFilters.value[index] = { ...current, modelValue: convertedValue };
  // propagate to consumer callback if provided
  current.onChange?.(convertedValue);
  // emit full filters for optional v-model:filters usage
  emit('update:filters', localFilters.value);
  emit('filter-change', {
    index,
    value: String(convertedValue),
    filter: localFilters.value[index],
  });
};
</script>

<template>
  <div class="mx-4 mb-2">
    <!-- Top Row: Action Buttons (left) and Additional Actions (right) -->
    <div class="flex items-center justify-between">
      <!-- Action Buttons (left side) -->
      <div class="flex items-center gap-2">
        <Button
          v-for="button in leftActionButtons"
          :key="button.label"
          :variant="button.variant ?? 'default'"
          :class="['gap-2', button.class]"
          @click="button.onClick"
        >
          <component :is="button.icon" v-if="button.icon" class="h-4 w-4" />
          {{ button.label }}
        </Button>
      </div>

      <!-- Additional Actions (right side) -->
      <div class="flex items-center gap-2">
        <Button
          v-for="button in additionalActions"
          :key="button.label"
          :variant="button.variant ?? 'secondary'"
          :class="['gap-2', button.class]"
          @click="button.onClick"
        >
          <component :is="button.icon" v-if="button.icon" class="h-4 w-4" />
          {{ button.label }}
        </Button>
      </div>
    </div>

    <!-- Bottom Row: Search (left), View Switcher (center), and Filters (right) -->
    <div class="flex items-center justify-between gap-2 mt-2">
      <!-- Search Input (left side) -->
      <div class="flex items-center gap-2">
        <Input
          v-if="showSearch"
          :model-value="searchQuery"
          :placeholder="searchPlaceholder"
          class="w-64 form-xs"
          @update:model-value="updateSearchQuery"
          @input="(event: Event) => updateSearchQuery((event.target as HTMLInputElement).value)"
        />
      </div>

      <!-- View Switcher and Filters (right side) -->
      <div class="flex items-center gap-2">
        <!-- Filters -->
        <!-- New filters array system -->
        <template v-if="filters.length > 0">
          <Select
            v-for="(filter, index) in localFilters"
            :key="index"
            :model-value="convertToSelectValue(localFilters[index]!.modelValue)"
            @update:model-value="
              value => handleFilterChangeAtIndex(index, value as string | number | null)
            "
          >
            <SelectTrigger class="w-[160px] form-xs">
              <SelectValue :placeholder="filter.placeholder" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                v-for="option in filter.options"
                :key="option.key || String(option.value)"
                :value="String(option.value)"
              >
                {{ option.label }}
              </SelectItem>
            </SelectContent>
          </Select>
        </template>

        <!-- Legacy filter system (for backward compatibility) -->
        <template v-else>
          <!-- Primary Filter (Status) -->
          <Select v-if="filterOptions.length > 0" v-model="statusFilterProxy">
            <SelectTrigger class="w-[160px] form-xs">
              <SelectValue placeholder="Filtrera status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                v-for="option in filterOptions.filter(o => o.value != null)"
                :key="String(option.value)"
                :value="String(option.value)"
              >
                {{ option.label }}
              </SelectItem>
            </SelectContent>
          </Select>

          <!-- Secondary Filter (e.g., Permission Groups) -->
          <Select v-if="secondaryFilterOptions.length > 0" v-model="secondaryFilterProxy">
            <SelectTrigger class="w-[180px] form-xs">
              <SelectValue :placeholder="`Filtrera ${secondaryFilterLabel.toLowerCase()}`" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                v-for="option in secondaryFilterOptions.filter(o => o.value != null)"
                :key="String(option.value)"
                :value="String(option.value)"
              >
                {{ option.label }}
              </SelectItem>
            </SelectContent>
          </Select>
        </template>
      </div>
    </div>
  </div>
</template>
