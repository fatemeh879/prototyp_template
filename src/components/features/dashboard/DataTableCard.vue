<script setup lang="ts">
import { computed, ref } from 'vue';
import { Card, CardContent, CardHeader } from '@/ui/card';
import { Button } from '@/ui/button';
import { Badge } from '@/ui/badge';
import DataTable from '@/ui/datatable/DataTable.vue';
import { ChevronDown, Plus, Settings } from 'lucide-vue-next';
import type { ActionButton, TableColumn } from '@/types/ui';

interface TabData<T = Record<string, unknown>> {
  value: string;
  label: string;
  count: number;
  data: T[];
  columns: TableColumn<T>[];
}

interface DataTableCardProps {
  tabs: TabData<Record<string, unknown>>[];
  rowActions?: ActionButton[];
  showRowSelection?: boolean;
}

const props = withDefaults(defineProps<DataTableCardProps>(), {
  rowActions: () => [],
  showRowSelection: false,
});

const activeTab = ref(props.tabs[0]?.value ?? '');

const currentTabData = computed(() => {
  return props.tabs.find(tab => tab.value === activeTab.value);
});

const emit = defineEmits<{
  customizeColumns: [];
  addSection: [];
}>();

function handleTabChange(value: string) {
  activeTab.value = value;
}
</script>

<template>
  <Card>
    <CardHeader>
      <div class="flex items-center justify-between">
        <div class="flex gap-1">
          <Button
            v-for="tab in tabs"
            :key="tab.value"
            :variant="activeTab === tab.value ? 'default' : 'ghost'"
            class="h-8"
            @click="handleTabChange(tab.value)"
          >
            {{ tab.label }}
            <Badge v-if="tab.count > 0" variant="secondary" class="ml-1 h-4">
              {{ tab.count }}
            </Badge>
          </Button>
        </div>
        <div class="flex gap-2">
          <Button variant="outline" size="sm" class="" @click="emit('customizeColumns')">
            <Settings class="mr-2 h-3 w-3" />
            Customize Columns
            <ChevronDown class="ml-1 h-3 w-3" />
          </Button>
          <Button variant="outline" size="sm" @click="emit('addSection')">
            <Plus class="mr-2 h-3 w-3" />
            Add Section
          </Button>
        </div>
      </div>
    </CardHeader>
    <CardContent class="p-0">
      <div v-if="currentTabData" class="mt-0">
        <DataTable
          :data="currentTabData.data"
          :columns="currentTabData.columns"
          :row-actions="rowActions"
          :loading="false"
          :empty-message="`No ${currentTabData.label.toLowerCase()} data found`"
          :show-row-selection="showRowSelection"
        />
        <div class="flex items-center justify-between px-6 py-4 border-t">
          <div class="text-caption">
            <template v-if="showRowSelection && activeTab === tabs[0]?.value">
              0 of {{ currentTabData.data.length }} row(s) selected.
            </template>
            <template v-else>{{ currentTabData.data.length }} total records.</template>
          </div>
          <div class="flex items-center gap-6 text-body">
            <div
              v-if="showRowSelection && activeTab === tabs[0]?.value"
              class="flex items-center gap-2"
            >
              <span>Rows per page</span>
              <select class="border rounded px-2 py-1 text-form-input">
                <option>10</option>
                <option>25</option>
                <option>50</option>
              </select>
            </div>
            <div>Page 1 of 1</div>
            <div v-if="showRowSelection && activeTab === tabs[0]?.value" class="flex gap-1">
              <Button variant="outline" size="sm" disabled>‹‹</Button>
              <Button variant="outline" size="sm" disabled>‹</Button>
              <Button variant="outline" size="sm">›</Button>
              <Button variant="outline" size="sm">››</Button>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
