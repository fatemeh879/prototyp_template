<script setup lang="ts">
import StandardHeader from '@/components/layout/StandardHeader.vue';
import DataTable from '@/ui/datatable/DataTable.vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/textarea';
import { Label } from '@/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { ArrowLeft, Edit, FileText, Plus, Save, Trash2, Undo2 } from 'lucide-vue-next';
import { type Component, computed, ref, watch } from 'vue';
import type {
  UIBreadcrumbItem as BreadcrumbItem,
  Field,
  Stat as StatItem,
  SubTable,
} from '@/types/ui';

type LocalSubTable = SubTable & {
  key?: string;
  icon?: Component;
  allowAdd?: boolean;
  allowEdit?: boolean;
  allowDelete?: boolean;
  columns?: Array<{ key: string; label: string; sortable?: boolean; class?: string }>;
};

interface DescriptionSection {
  title?: string;
  paragraphs: string[];
}

interface Props {
  title: string;
  data: Record<string, unknown>;
  readonly?: boolean;
  hasUnsavedChanges?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  showStats?: boolean;
  stats?: StatItem[];
  mainFields?: Field[];
  sidebarFields?: Field[];
  subTables?: LocalSubTable[];
  descriptionTitle?: string;
  descriptionSections?: DescriptionSection[];
  originalData?: Record<string, unknown>;
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
  hasUnsavedChanges: false,
  breadcrumbs: () => [],
  showStats: false,
  stats: () => [],
  mainFields: () => [],
  sidebarFields: () => [],
  subTables: () => [],
  descriptionTitle: 'Beskrivning',
  descriptionSections: () => [],
});

const emit = defineEmits<{
  save: [];
  delete: [];
  back: [];
  'discard-changes': [];
  'field-change': [key: string, value: unknown];
  'add-sub-item': [tableKey: string];
  'edit-sub-item': [tableKey: string, item: Record<string, unknown>];
  'delete-sub-item': [tableKey: string, item: Record<string, unknown>];
  'sub-item-click': [tableKey: string, item: Record<string, unknown>];
  'changes-detected': [hasChanges: boolean];
}>();

const updateField = (key: string, value: unknown) => {
  if (!props.readonly) {
    emit('field-change', key, value);
  }
};

// Local mirror of props.data for immediate UI feedback like in ViewControls/DetailPage
const localData = ref<Record<string, unknown>>({ ...props.data });
const originalData = ref<Record<string, unknown>>({ ...(props.originalData ?? props.data) });

// Update original data when explicitly provided via props
watch(
  () => props.originalData,
  newOriginalData => {
    if (newOriginalData) {
      originalData.value = { ...newOriginalData };
    }
  },
  { deep: true }
);

watch(
  () => props.data,
  newData => {
    localData.value = { ...newData };
    // If originalData prop is not provided, update originalData when data changes and there are no unsaved changes
    if (!props.originalData && !props.hasUnsavedChanges) {
      originalData.value = { ...newData };
    }
  },
  { deep: true }
);

// Computed property to detect if current state matches original saved state
const hasLocalChanges = computed(() => {
  // Compare each field that's configured
  const allFields = [...props.mainFields, ...props.sidebarFields];

  for (const field of allFields) {
    const currentValue = localData.value[field.key];
    const originalValue = originalData.value[field.key];

    // Handle null/undefined cases
    if (currentValue === originalValue) continue;
    if (
      (currentValue === null || currentValue === undefined || currentValue === '') &&
      (originalValue === null || originalValue === undefined || originalValue === '')
    )
      continue;

    // Convert to strings for comparison to handle type differences
    if (String(currentValue ?? '') !== String(originalValue ?? '')) {
      return true;
    }
  }

  return false;
});

// Watch for local changes and emit event
watch(hasLocalChanges, hasChanges => {
  emit('changes-detected', hasChanges);
});

const setLocalAndEmit = (key: string, value: unknown) => {
  localData.value[key] = value;
  updateField(key, value);
};

// Safely read values for template bindings without TS syntax in templates
const getFieldModelValue = (key: string): string | number | undefined => {
  const value = localData.value?.[key];
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string' || typeof value === 'number') return value;
  return String(value);
};

const getSelectValue = (key: string): string | number | undefined => {
  const value = localData.value?.[key];
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string' || typeof value === 'number') return value;
  return String(value);
};
</script>
<template>
  <div>
    <!-- Header -->
    <StandardHeader
      :title="title"
      :breadcrumbs="breadcrumbs"
      :show-stats="showStats"
      :stats="stats"
    >
      <template #actions>
        <slot name="actions">
          <Button
            v-if="!readonly && (hasUnsavedChanges ?? hasLocalChanges)"
            variant="default"
            class="gap-2 h-8"
            @click="emit('save')"
          >
            <Save class="h-3 w-3" />
            Spara
          </Button>
          <Button variant="secondary" class="gap-2 h-8 text-red-600" @click="emit('delete')">
            <Trash2 class="h-3 w-3" />
            Radera
          </Button>
          <Button variant="secondary" class="gap-2 h-8" @click="emit('back')">
            <ArrowLeft class="h-3 w-3" />
            Tillbaka
          </Button>
        </slot>
      </template>
    </StandardHeader>

    <!-- Back Button and Save Button -->
    <div class="flex items-center gap-2 mx-4">
      <!-- Back Button (always visible) -->
      <Button variant="secondary" size="sm" class="gap-2 h-8" @click="emit('back')">
        <ArrowLeft class="w-3 h-3" />
        Tillbaka
      </Button>

      <!-- Save Button (appears when there are changes) -->
      <Button
        v-if="!readonly && (hasUnsavedChanges ?? hasLocalChanges)"
        variant="default"
        size="sm"
        class="gap-2 h-8"
        @click="emit('save')"
      >
        <Save class="h-3 w-3" />
        Spara
      </Button>

      <!-- Discard Changes Button (appears when there are changes) -->
      <Button
        v-if="!readonly && (hasUnsavedChanges ?? hasLocalChanges)"
        variant="secondary"
        size="sm"
        class="gap-2 h-8"
        @click="emit('discard-changes')"
      >
        <Undo2 class="h-3 w-3" />
        Ångra
      </Button>

      <!-- Spacer to push toast to consistent position -->
      <div class="flex-1"></div>

      <!-- Toast in fixed position -->
      <Transition name="toast" appear>
        <div
          v-if="!readonly && (hasUnsavedChanges ?? hasLocalChanges)"
          class="w-64 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-center gap-2 shadow-sm h-8 transition-all duration-300 transform-gpu will-change-transform"
        >
          <div class="w-2 h-2 bg-amber-500 rounded-full"></div>
          <span class="text-form-helper text-amber-800 font-medium">
            Du har ändrat informationen
          </span>
        </div>
      </Transition>
    </div>

    <!-- Form Content -->
    <div class="m-4">
      <div class="space-y-4">
        <!-- Main Form -->
        <slot name="main-content" :data="data" :readonly="readonly">
          <div class="bg-white rounded-lg border">
            <h3 class="text-body font-semibold flex items-center p-2 text-gray-600">
              <FileText class="h-4 w-4" />
              Grundläggande information
            </h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
              <div v-for="field in mainFields" :key="field.key" class="space-y-1">
                <Label class="text-form-label">{{ field.label }}</Label>
                <Input
                  v-if="field.type === 'text'"
                  :model-value="getFieldModelValue(field.key)"
                  :readonly="readonly || field.readonly"
                  class="form-xs"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Input
                  v-else-if="field.type === 'number'"
                  :model-value="getFieldModelValue(field.key)"
                  :readonly="readonly || field.readonly"
                  type="number"
                  class="form-xs"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Input
                  v-else-if="field.type === 'date'"
                  :model-value="getFieldModelValue(field.key)"
                  :readonly="readonly || field.readonly"
                  type="date"
                  class="form-xs"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Textarea
                  v-else-if="field.type === 'textarea'"
                  :model-value="getFieldModelValue(field.key)"
                  :readonly="readonly || field.readonly"
                  rows="3"
                  class="text-form-input resize-none"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Select
                  v-else-if="field.type === 'select' && !field.readonly"
                  :model-value="getSelectValue(field.key)"
                  :disabled="readonly"
                  @update:model-value="v => setLocalAndEmit(field.key, v)"
                >
                  <SelectTrigger size="sm" class="form-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      v-for="option in field.options"
                      :key="String(option.value)"
                      :value="String(option.value)"
                    >
                      {{ option.label }}
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  v-else-if="field.type === 'select' && field.readonly"
                  :model-value="
                    field.options?.find(opt => opt.value === getSelectValue(field.key))?.label ||
                    getFieldModelValue(field.key)
                  "
                  readonly
                  class="form-xs"
                />
              </div>
            </div>
          </div>
        </slot>

        <!-- Sub Tables -->
        <div v-for="(table, index) in subTables" :key="index" class="bg-white rounded-lg border">
          <div class="p-2">
            <div class="flex items-center justify-between">
              <h3 class="text-body font-semibold flex items-center gap-2 text-gray-600">
                <component :is="table.icon" class="h-4 w-4" />
                {{ table.title }}
                <span class="text-caption font-normal">({{ table.data?.length ?? 0 }})</span>
              </h3>
              <Button
                v-if="table.allowAdd && !readonly"
                variant="default"
                size="sm"
                class="h-6"
                @click="emit('add-sub-item', String(table.key ?? 'sub'))"
              >
                <Plus class="h-3 w-3 mr-1" />
                Lägg till
              </Button>
            </div>
          </div>

          <div>
            <DataTable
              :data="table.data || []"
              :columns="table.columns || []"
              :loading="false"
              class="text-form-input border-0"
              @row-click="row => emit('sub-item-click', String(table.key ?? 'sub'), row)"
            >
              <template #actions="{ row }">
                <div class="flex items-center gap-0.5">
                  <Button
                    v-if="table.allowEdit && !readonly"
                    variant="secondary"
                    size="sm"
                    title="Redigera"
                    class="h-6 w-6 p-0 text-gray-600 hover:text-gray-700 hover:bg-gray-50"
                    @click="emit('sub-item-click', String(table.key ?? 'sub'), row)"
                  >
                    <Edit class="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    v-if="table.allowDelete && !readonly"
                    variant="secondary"
                    size="sm"
                    title="Radera"
                    class="h-6 w-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                    @click="emit('sub-item-click', String(table.key ?? 'sub'), row)"
                  >
                    <Trash2 class="h-3.5 w-3.5" />
                  </Button>
                </div>
              </template>
            </DataTable>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%) scale(0.95);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%) scale(0.95);
}
</style>
