<script setup lang="ts">
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/textarea';
import { Label } from '@/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { ArrowLeft, FileText, Save, Undo2 } from 'lucide-vue-next';
import { useToast } from '@/composables/useToast';
import type { Field, Stat } from '@/types/ui';

interface Props {
  data: { [key: string]: unknown };
  readonly?: boolean;
  hasUnsavedChanges?: boolean;
  mainFields?: Field[];
  sidebarFields?: Field[];
  title?: string;
  breadcrumbs?: Array<{ label: string; to: string; isCurrentPage?: boolean }>;
  showStats?: boolean;
  stats?: Stat[];
  descriptionTitle?: string;
  descriptionSections?: Array<{ title?: string; paragraphs: string[] }>;
  originalData?: { [key: string]: unknown };
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
  hasUnsavedChanges: false,
  mainFields: () => [],
  sidebarFields: () => [],
  title: '',
  breadcrumbs: () => [],
  showStats: false,
  stats: () => [],
  descriptionTitle: 'Beskrivning',
  descriptionSections: () => [],
});

const emit = defineEmits<{
  save: [];
  back: [];
  'discard-changes': [];
  'field-change': [key: string, value: string | number | boolean | null | undefined];
  'changes-detected': [hasChanges: boolean];
}>();

const updateField = (key: string, value: string | number | boolean | null | undefined) => {
  if (!props.readonly) {
    emit('field-change', key, value);
  }
};

// Local state to mirror props.data for immediate UI feedback (like ViewControls)
import { computed, ref, watch } from 'vue';
const { unsavedChangesSimple } = useToast();
const localData = ref<Record<string, unknown>>({ ...props.data });
const originalData = ref<Record<string, unknown>>({ ...(props.originalData ?? props.data) });
let hasShownUnsavedToast = false;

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

  // Show toast when changes are detected (only once)
  if (hasChanges && !hasShownUnsavedToast && !props.readonly) {
    unsavedChangesSimple();
    hasShownUnsavedToast = true;
  } else if (!hasChanges) {
    // Reset flag when changes are saved/discarded
    hasShownUnsavedToast = false;
  }
});

// Also watch for external hasUnsavedChanges prop
watch(
  () => props.hasUnsavedChanges,
  hasChanges => {
    if (hasChanges && !hasShownUnsavedToast && !props.readonly) {
      unsavedChangesSimple();
      hasShownUnsavedToast = true;
    } else if (!hasChanges) {
      hasShownUnsavedToast = false;
    }
  }
);

const setLocalAndEmit = (key: string, value: unknown) => {
  localData.value[key] = value;
  // Convert unknown to the expected type
  const typedValue =
    value === null ||
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
      ? value
      : String(value);
  updateField(key, typedValue);
};

// Helper for Select value
const getSelectValue = (key: string): string | number | undefined => {
  const value = localData.value?.[key];
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string' || typeof value === 'number') return value;
  return String(value);
};
</script>

<template>
  <div class="relative">
    <!-- Header -->
    <StandardHeader
      :title="props.title"
      :breadcrumbs="props.breadcrumbs"
      :show-stats="props.showStats"
      :stats="props.stats"
    ></StandardHeader>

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
    </div>

    <!-- Form Content -->
    <div class="m-4">
      <!-- Main Content -->
      <div>
        <slot name="main-content" :data="data" :readonly="readonly">
          <!-- Default form fields -->
          <div class="bg-background rounded-lg border p-4">
            <h3 class="text-heading-sm flex items-center mb-2 gap-2">
              <FileText class="h-4 w-4" />
              Grundläggande information
            </h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 gap-x-4">
              <div v-for="field in mainFields" :key="field.key" class="space-y-1">
                <Label class="text-form-label">{{ field.label }}</Label>
                <Input
                  v-if="field.type === 'text'"
                  :model-value="String(localData[field.key] ?? '')"
                  :readonly="readonly || field.readonly"
                  class="form-xs"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Input
                  v-else-if="field.type === 'number'"
                  :model-value="Number(localData[field.key] ?? 0)"
                  :readonly="readonly || field.readonly"
                  type="number"
                  class="form-xs"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Input
                  v-else-if="field.type === 'date'"
                  :model-value="String(localData[field.key] ?? '')"
                  :readonly="readonly || field.readonly"
                  type="date"
                  class="form-xs"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Input
                  v-else-if="field.type === 'password'"
                  :model-value="String(localData[field.key] ?? '')"
                  :readonly="readonly || field.readonly"
                  type="password"
                  class="form-xs"
                  placeholder="Ange nytt lösenord"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Textarea
                  v-else-if="field.type === 'textarea'"
                  :model-value="String(localData[field.key] ?? '')"
                  :readonly="readonly || field.readonly"
                  rows="3"
                  class="text-form-input resize-none"
                  @update:model-value="setLocalAndEmit(field.key, $event)"
                />
                <Select
                  v-else-if="field.type === 'select'"
                  :model-value="getSelectValue(field.key)"
                  :disabled="readonly || field.readonly"
                  @update:model-value="v => setLocalAndEmit(field.key, v)"
                >
                  <SelectTrigger class="form-xs">
                    <SelectValue :placeholder="`Välj ${field.label.toLowerCase()}...`" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      v-for="option in field.options"
                      :key="String(option.value)"
                      :value="String(option.value)"
                      class="text-form-input"
                    >
                      {{ option.label }}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </slot>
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
  transform: translateX(16px) scale(0.98);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(16px) scale(0.98);
}
</style>
