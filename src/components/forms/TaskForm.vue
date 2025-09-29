<template>
  <form class="space-y-4" @submit.prevent="handleSubmit">
    <!-- Task Name -->
    <div>
      <Label for="taskName" class="text-form-label">Task Name *</Label>
      <Input
        id="taskName"
        v-model="form.taskName"
        placeholder="Enter task name"
        required
        class="form-xs"
      />
    </div>

    <!-- Task Type -->
    <div>
      <Label for="taskType" class="text-form-label">Type</Label>
      <Select v-model="form.taskType">
        <SelectTrigger class="form-xs">
          <SelectValue placeholder="Select task type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="EMAIL">Email</SelectItem>
          <SelectItem value="CALL">Call</SelectItem>
          <SelectItem value="MEETING">Meeting</SelectItem>
          <SelectItem value="TASK">Task</SelectItem>
          <SelectItem value="NOTE">Note</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <!-- Description -->
    <div>
      <Label for="description" class="text-form-label">Description</Label>
      <Textarea
        id="description"
        v-model="form.description"
        placeholder="Enter task description"
        class="form-xs"
        rows="3"
      />
    </div>

    <!-- Priority -->
    <div>
      <Label for="priority" class="text-form-label">Priority</Label>
      <Select v-model="form.priority">
        <SelectTrigger class="form-xs">
          <SelectValue placeholder="Select priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="urgent">Urgent</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <!-- Assignee -->
    <div>
      <Label for="assignee" class="text-form-label">Assignee</Label>
      <Select v-model="form.assigneeUserId">
        <SelectTrigger class="form-xs">
          <SelectValue placeholder="Select assignee" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="USER-001">Anna Andersson</SelectItem>
          <SelectItem value="USER-002">Johan Petersson</SelectItem>
          <SelectItem value="USER-003">Maria Johansson</SelectItem>
          <SelectItem value="USER-004">Lars Larsson</SelectItem>
          <SelectItem value="USER-005">Sara Nilsson</SelectItem>
          <SelectItem value="USER-006">Erik Eriksson</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <!-- Due Date -->
    <div>
      <Label for="dueDate" class="text-form-label">Due Date</Label>
      <Input id="dueDate" v-model="form.dueDate" type="date" class="form-xs" />
    </div>

    <!-- Status -->
    <div>
      <Label for="status" class="text-form-label">Status</Label>
      <Select v-model="form.status">
        <SelectTrigger class="form-xs">
          <SelectValue placeholder="Select status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="in_progress">In Progress</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
          <SelectItem value="cancelled">Cancelled</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <!-- Actions -->
    <div class="flex justify-end gap-2 pt-4">
      <Button type="button" variant="secondary" class="form-xs" @click="$emit('cancel')">
        Cancel
      </Button>
      <Button type="submit" class="form-xs">
        {{ mode === 'create' ? 'Add Task' : 'Update Task' }}
      </Button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Label } from '@/ui/label';
import { Textarea } from '@/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import type { Task } from '@/types/domain/entities';

interface Props {
  initialData?: Task | null;
  mode: 'create' | 'edit';
}

interface Emits {
  (e: 'save', data: any): void;
  (e: 'cancel'): void;
}

const props = withDefaults(defineProps<Props>(), {
  initialData: null,
});

const emit = defineEmits<Emits>();

// Form data
const form = reactive({
  taskName: '',
  description: '',
  taskType: 'TASK',
  priority: 'medium',
  assigneeUserId: 'USER-001',
  dueDate: '',
  status: 'pending',
});

// Watch for initial data changes
watch(
  () => props.initialData,
  newData => {
    if (newData) {
      form.taskName = newData.taskName || '';
      form.description = newData.description || '';
      form.taskType = newData.taskType || 'TASK';
      form.priority = newData.priority || 'medium';
      form.assigneeUserId = newData.assigneeUserId || 'USER-001';
      form.dueDate = newData.dueDate || '';
      form.status = newData.status || 'pending';
    } else {
      // Reset form for new task
      form.taskName = '';
      form.description = '';
      form.taskType = 'TASK';
      form.priority = 'medium';
      form.assigneeUserId = 'USER-001';
      form.dueDate = '';
      form.status = 'pending';
    }
  },
  { immediate: true }
);

const handleSubmit = () => {
  if (!form.taskName.trim()) {
    return;
  }

  emit('save', { ...form });
};
</script>
