<template>
  <div>
    <StandardHeader
      :title="`Edit Project: ${project?.projectName || ''}`"
      :breadcrumbs="breadcrumbs"
    />

    <div v-if="loading" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>

    <div v-else-if="!project" class="text-center py-12">
      <p class="text-muted-foreground">Project not found</p>
      <Button class="mt-4" @click="router.push('/activities')">Back to Projects</Button>
    </div>

    <div v-else class="p-6 max-w-2xl mx-auto">
      <form class="space-y-6" @submit.prevent="handleSubmit">
        <div class="bg-white rounded-lg border p-6">
          <h2 class="text-heading-sm font-semibold mb-4">Project Details</h2>

          <!-- Project Name -->
          <div class="space-y-2">
            <label for="projectName" class="text-form-label font-medium text-foreground">
              Project Name
              <span class="text-destructive">*</span>
            </label>
            <Input
              id="projectName"
              v-model="form.projectName"
              placeholder="Enter project name"
              :class="{ 'border-destructive': errors.projectName }"
              required
            />
            <p v-if="errors.projectName" class="text-caption text-destructive">
              {{ errors.projectName }}
            </p>
          </div>

          <!-- Customer -->
          <div class="space-y-2">
            <label for="customerId" class="text-form-label font-medium text-foreground">
              Customer
              <span class="text-destructive">*</span>
            </label>
            <Select v-model="form.customerId" required>
              <SelectTrigger :class="{ 'border-destructive': errors.customerId }">
                <SelectValue placeholder="Select a customer" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  v-for="customer in customers"
                  :key="customer.customerId"
                  :value="customer.customerId"
                >
                  {{ customer.customerName }}
                </SelectItem>
              </SelectContent>
            </Select>
            <p v-if="errors.customerId" class="text-caption text-destructive">
              {{ errors.customerId }}
            </p>
          </div>

          <!-- Description -->
          <div class="space-y-2">
            <label for="description" class="text-form-label font-medium text-foreground">
              Description
            </label>
            <Textarea
              id="description"
              v-model="form.description"
              placeholder="Enter project description (optional)"
              rows="3"
            />
          </div>

          <!-- Dates -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <label for="startDate" class="text-form-label font-medium text-foreground">
                Start Date
              </label>
              <Input
                id="startDate"
                v-model="form.startDate"
                type="date"
                :class="{ 'border-destructive': errors.startDate }"
              />
              <p v-if="errors.startDate" class="text-caption text-destructive">
                {{ errors.startDate }}
              </p>
            </div>
            <div class="space-y-2">
              <label for="estimatedEndDate" class="text-form-label font-medium text-foreground">
                Estimated End Date
              </label>
              <Input
                id="estimatedEndDate"
                v-model="form.estimatedEndDate"
                type="date"
                :class="{ 'border-destructive': errors.estimatedEndDate }"
              />
              <p v-if="errors.estimatedEndDate" class="text-caption text-destructive">
                {{ errors.estimatedEndDate }}
              </p>
            </div>
          </div>

          <!-- Owner -->
          <div class="space-y-2">
            <label for="ownerUserId" class="text-form-label font-medium text-foreground">
              Project Owner
              <span class="text-destructive">*</span>
            </label>
            <Select v-model="form.ownerUserId" required>
              <SelectTrigger :class="{ 'border-destructive': errors.ownerUserId }">
                <SelectValue placeholder="Select project owner" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="user in users" :key="user.userId" :value="user.userId">
                  {{ user.name }}
                </SelectItem>
              </SelectContent>
            </Select>
            <p v-if="errors.ownerUserId" class="text-caption text-destructive">
              {{ errors.ownerUserId }}
            </p>
          </div>

          <!-- Status -->
          <div class="space-y-2">
            <label for="status" class="text-form-label font-medium text-foreground">Status</label>
            <Select v-model="form.status">
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inquiry">Inquiry</SelectItem>
                <SelectItem value="quote">Quote</SelectItem>
                <SelectItem value="delivery">Delivery</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex justify-between">
          <Button
            type="button"
            variant="destructive"
            :disabled="isSubmitting"
            @click="handleDelete"
          >
            Delete Project
          </Button>
          <div class="flex gap-3">
            <Button type="button" variant="outline" @click="handleCancel">Cancel</Button>
            <Button type="submit" :disabled="isSubmitting">
              <div
                v-if="isSubmitting"
                class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
              ></div>
              {{ isSubmitting ? 'Saving...' : 'Save Changes' }}
            </Button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import type { Project } from '@/types/domain/entities';
import { useToast } from '@/composables/useToast';

const route = useRoute();
const router = useRouter();
const { success: toastSuccess, error: toastError } = useToast();

const projectId = route.params.projectId as string;

// State
const project = ref<Project | null>(null);
const loading = ref(true);
const isSubmitting = ref(false);
const errors = reactive<Record<string, string>>({});

// Form data
const form = reactive({
  projectName: '',
  customerId: '',
  description: '',
  startDate: '',
  estimatedEndDate: '',
  ownerUserId: '',
  status: 'inquiry',
});

// Data
const customers = ref<{ customerId: string; customerName: string }[]>([]);
const users = ref<{ userId: string; name: string }[]>([
  { userId: 'USER-001', name: 'Anna Andersson' },
  { userId: 'USER-002', name: 'Johan Petersson' },
  { userId: 'USER-003', name: 'Maria Johansson' },
  { userId: 'USER-004', name: 'Lars Larsson' },
  { userId: 'USER-005', name: 'Sara Nilsson' },
  { userId: 'USER-006', name: 'Erik Eriksson' },
]);

// Breadcrumbs
const breadcrumbs = computed(() => [
  { label: 'Home', to: '/home' },
  { label: 'Projects', to: '/activities' },
  { label: project.value?.projectName || 'Project', to: `/activities/${projectId}` },
  { label: 'Edit', to: `/activities/${projectId}/edit`, isCurrentPage: true },
]);

// Validation
const validateForm = (): boolean => {
  // Clear previous errors
  Object.keys(errors).forEach(key => delete errors[key]);

  let isValid = true;

  if (!form.projectName.trim()) {
    errors.projectName = 'Project name is required';
    isValid = false;
  } else if (form.projectName.trim().length < 3) {
    errors.projectName = 'Project name must be at least 3 characters';
    isValid = false;
  }

  if (!form.customerId) {
    errors.customerId = 'Please select a customer';
    isValid = false;
  }

  if (!form.ownerUserId) {
    errors.ownerUserId = 'Please select a project owner';
    isValid = false;
  }

  if (form.startDate && form.estimatedEndDate) {
    const startDate = new Date(form.startDate);
    const endDate = new Date(form.estimatedEndDate);
    if (endDate <= startDate) {
      errors.estimatedEndDate = 'End date must be after start date';
      isValid = false;
    }
  }

  return isValid;
};

// Event handlers
const handleSubmit = async () => {
  if (!validateForm()) {
    return;
  }

  try {
    isSubmitting.value = true;

    const updatedProject = {
      ...project.value,
      projectName: form.projectName.trim(),
      customerId: form.customerId,
      description: form.description.trim() || null,
      status: form.status,
      startDate: form.startDate || null,
      estimatedEndDate: form.estimatedEndDate || null,
      ownerUserId: form.ownerUserId,
      updatedAt: new Date().toISOString(),
    };

    // In a real app, this would be an API call
    console.log('Updating project:', updatedProject);

    toastSuccess('Project updated successfully');
    router.push(`/activities/${projectId}`);
  } catch (error) {
    console.error('Error updating project:', error);
    toastError('Failed to update project');
  } finally {
    isSubmitting.value = false;
  }
};

const handleCancel = () => {
  router.push(`/activities/${projectId}`);
};

const handleDelete = async () => {
  if (
    confirm(
      'Are you sure you want to delete this project? This action cannot be undone and will delete all associated tasks.'
    )
  ) {
    try {
      isSubmitting.value = true;

      // In a real app, this would be an API call
      console.log('Deleting project:', projectId);

      toastSuccess('Project deleted successfully');
      router.push('/activities');
    } catch (error) {
      console.error('Error deleting project:', error);
      toastError('Failed to delete project');
    } finally {
      isSubmitting.value = false;
    }
  }
};

// Load project data
const loadProjectData = async () => {
  try {
    loading.value = true;

    const [projectsResponse, customersResponse] = await Promise.all([
      fetch('/src/assets/data/projects.json').then(r => r.json()),
      fetch('/src/assets/data/customers.json').then(r => r.json()),
    ]);

    const projectsData = projectsResponse ?? [];
    const customersData = customersResponse ?? [];

    // Also load projects from localStorage (newly created projects)
    const localProjects = JSON.parse(localStorage.getItem('mockProjects') || '[]');

    // Combine file-based and localStorage projects, with localStorage taking precedence for duplicates
    const allProjectsData = [...projectsData];
    localProjects.forEach(localProject => {
      const existingIndex = allProjectsData.findIndex(
        project => project.projectId === localProject.projectId
      );
      if (existingIndex !== -1) {
        allProjectsData[existingIndex] = localProject;
      } else {
        allProjectsData.push(localProject);
      }
    });

    // Find the specific project (now searching in both JSON and localStorage)
    const foundProject = allProjectsData.find((p: Project) => p.projectId === projectId);
    if (!foundProject) {
      console.log('Project not found. Looking for:', projectId);
      console.log(
        'Available projects:',
        allProjectsData.map(p => p.projectId)
      );
      toastError('Project not found');
      return;
    }

    project.value = {
      ...foundProject,
      customer: customersData.find((c: any) => c.customerId === foundProject.customerId),
    };

    // Populate form with project data
    form.projectName = project.value.projectName;
    form.customerId = project.value.customerId;
    form.description = project.value.description || '';
    form.startDate = project.value.startDate || '';
    form.estimatedEndDate = project.value.estimatedEndDate || '';
    form.ownerUserId = project.value.ownerUserId;
    form.status = project.value.status;

    customers.value = customersData;
  } catch (error: unknown) {
    console.error('Error loading project data:', error);
    toastError('Failed to load project data');
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadProjectData();
});
</script>
