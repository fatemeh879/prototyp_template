<template>
  <div>
    <StandardHeader title="Create New Project" :breadcrumbs="breadcrumbs" />

    <div class="p-6 max-w-2xl mx-auto">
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

          <!-- Quote (Optional) -->
          <div class="space-y-2">
            <label for="quoteId" class="text-form-label font-medium text-foreground">
              Related Quote
            </label>
            <Select v-model="form.quoteId">
              <SelectTrigger>
                <SelectValue placeholder="Select a quote (optional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No quote selected</SelectItem>
                <SelectItem
                  v-for="quote in filteredQuotes"
                  :key="quote.quoteId"
                  :value="quote.orderNbr"
                >
                  {{ quote.orderNbr }} - {{ quote.customerName }} ({{
                    formatCurrency(quote.orderTotal, quote.currency)
                  }})
                </SelectItem>
              </SelectContent>
            </Select>
            <p
              v-if="form.quoteId && form.quoteId !== 'none'"
              class="text-caption text-muted-foreground"
            >
              Quote: {{ selectedQuote?.orderNbr }} - {{ selectedQuote?.description }}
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
            <label for="status" class="text-form-label font-medium text-foreground">
              Initial Status
            </label>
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
        <div class="flex justify-end gap-3">
          <Button type="button" variant="outline" @click="handleCancel">Cancel</Button>
          <Button type="submit" :disabled="isSubmitting">
            <Plus v-if="!isSubmitting" class="h-4 w-4 mr-2" />
            <div
              v-else
              class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
            ></div>
            {{ isSubmitting ? 'Creating...' : 'Create Project' }}
          </Button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Plus } from 'lucide-vue-next';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { ActivityStatus } from '@/types/domain/enums';
import { useToast } from '@/composables/useToast';

const router = useRouter();
const route = useRoute();
const { success: toastSuccess, error: toastError } = useToast();

// Get initial values from query parameters
const initialStatus = (route.query.status as string) || ActivityStatus.INQUIRY;
const initialCustomerId = (route.query.customerId as string) || '';
const initialQuoteId = (route.query.quoteId as string) || 'none';

// Form data
const form = reactive({
  projectName: '',
  customerId: initialCustomerId,
  description: '',
  startDate: '',
  estimatedEndDate: '',
  ownerUserId: '',
  status: initialStatus,
  quoteId: initialQuoteId, // Add quote reference
});

// Form state
const isSubmitting = ref(false);
const errors = reactive<Record<string, string>>({});

// Data
const customers = ref<{ customerId: string; customerName: string }[]>([]);
const quotes = ref<
  {
    quoteId: string;
    orderNbr: string;
    customerId: string;
    customerName: string;
    description: string;
    orderTotal: number;
    currency: string;
  }[]
>([]);
const users = ref<{ userId: string; name: string }[]>([
  { userId: 'USER-001', name: 'Anna Andersson' },
  { userId: 'USER-002', name: 'Johan Petersson' },
  { userId: 'USER-003', name: 'Maria Johansson' },
  { userId: 'USER-004', name: 'Lars Larsson' },
  { userId: 'USER-005', name: 'Sara Nilsson' },
  { userId: 'USER-006', name: 'Erik Eriksson' },
]);

// Breadcrumbs
const breadcrumbs = [
  { label: 'Home', to: '/home' },
  { label: 'Projects', to: '/activities' },
  { label: 'Create Project', to: '/activities/new', isCurrentPage: true },
];

// Computed properties
const filteredQuotes = computed(() => {
  if (!form.customerId) return [];
  return quotes.value.filter(quote => quote.customerId === form.customerId);
});

const selectedQuote = computed(() => {
  if (!form.quoteId || form.quoteId === 'none') return null;
  return quotes.value.find(quote => quote.orderNbr === form.quoteId);
});

// Utility functions
const formatCurrency = (amount: number, currency: string) => {
  if (!amount && amount !== 0) return '-';
  return new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: currency || 'SEK',
  }).format(amount);
};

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

    // Generate project ID (in real app, this would come from API)
    const projectId = `PROJ-${Date.now()}`;

    const projectData = {
      projectId,
      customerId: form.customerId,
      projectName: form.projectName.trim(),
      description: form.description.trim() || null,
      status: form.status,
      startDate: form.startDate || null,
      estimatedEndDate: form.estimatedEndDate || null,
      ownerUserId: form.ownerUserId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // In a real app, this would be an API call
    console.log('Creating project:', projectData);

    toastSuccess('Project created successfully');
    router.push(`/activities/${projectId}`);
  } catch (error) {
    console.error('Error creating project:', error);
    toastError('Failed to create project');
  } finally {
    isSubmitting.value = false;
  }
};

const handleCancel = () => {
  router.push('/activities');
};

// Load customers
const loadCustomers = async () => {
  try {
    const response = await fetch('/src/assets/data/customers.json');
    const data = await response.json();
    customers.value = data ?? [];
  } catch (error) {
    console.error('Error loading customers:', error);
    toastError('Failed to load customers');
  }
};

// Load quotes
const loadQuotes = async () => {
  try {
    // Try to load real Visma quotes first
    const realQuotesData = localStorage.getItem('visma_real_quotes');
    if (realQuotesData) {
      const realQuotes = JSON.parse(realQuotesData);
      quotes.value = realQuotes.map((quote: any) => ({
        quoteId: quote.orderNbr,
        orderNbr: quote.orderNbr,
        customerId: quote.customerID,
        customerName: quote.customerName,
        description: quote.description || '',
        orderTotal: quote.orderTotal || 0,
        currency: quote.currency || 'SEK',
      }));
      return;
    }

    // Fallback to demo quotes
    const response = await fetch('/src/assets/data/quotes.json');
    const data = await response.json();
    quotes.value = (data ?? []).map((quote: any) => ({
      quoteId: quote.quoteId,
      orderNbr: quote.quoteNumber || quote.quoteId,
      customerId: quote.customerId,
      customerName: quote.customerName || 'Unknown Customer',
      description: quote.description || '',
      orderTotal: quote.amount || 0,
      currency: 'SEK',
    }));
  } catch (error) {
    console.error('Error loading quotes:', error);
    toastError('Failed to load quotes');
  }
};

onMounted(async () => {
  await Promise.all([loadCustomers(), loadQuotes()]);

  // Auto-fill project name from quote if provided
  if (form.quoteId && form.quoteId !== 'none' && selectedQuote.value) {
    form.projectName =
      selectedQuote.value.description || `Project for ${selectedQuote.value.orderNbr}`;
  }
});
</script>
