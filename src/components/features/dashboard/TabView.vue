<script setup lang="ts">
import { ref } from 'vue';
import { Card, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/button';
import { Badge } from '@/ui/badge';

interface TabData {
  value: string;
  label: string;
  count: number;
}

interface TabViewProps {
  tabs: TabData[];
  title?: string;
}

const props = withDefaults(defineProps<TabViewProps>(), {
  title: 'View',
});

const activeTab = ref(props.tabs[0]?.value ?? '');

const emit = defineEmits<{
  tabChange: [value: string];
}>();

function handleTabChange(value: string) {
  activeTab.value = value;
  emit('tabChange', value);
}
</script>

<template>
  <Card class="lg:col-span-1">
    <CardHeader>
      <CardTitle class="text-heading-sm">{{ title }}</CardTitle>
      <div class="flex flex-col gap-1">
        <Button
          v-for="tab in tabs"
          :key="tab.value"
          :variant="activeTab === tab.value ? 'default' : 'ghost'"
          class="w-full justify-start h-8"
          @click="handleTabChange(tab.value)"
        >
          {{ tab.label }}
          <Badge v-if="tab.count > 0" variant="secondary" class="ml-1 h-4">
            {{ tab.count }}
          </Badge>
        </Button>
      </div>
    </CardHeader>
  </Card>
</template>
