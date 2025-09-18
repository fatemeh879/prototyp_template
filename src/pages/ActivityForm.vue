<template>
  <div>
    <StandardHeader
      :title="isEdit ? 'Edit Activity' : 'New Activity'"
      :breadcrumbs="breadcrumbItems"
    />

    <DetailPage
      :data="form"
      :main-fields="mainFields"
      :sidebar-fields="sidebarFields"
      :loading="loading"
      @save="handleSave"
      @cancel="handleCancel"
      @back="handleBack"
    >
      <template #main-content>
        <form class="space-y-6" @submit.prevent="handleSave">
          <!-- Customer Selection -->
          <div>
            <Label class="label-xs">Customer *</Label>
            <Select
              v-model="form.customerId"
              class="form-xs"
              required
              @update:model-value="
                value => {
                  clearFieldError('customerId');
                  validateField('customerId', value);
                }
              "
            >
              <SelectTrigger :class="hasFieldError('customerId') ? 'border-red-500' : ''">
                <SelectValue placeholder="Select customer..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  v-for="customer in customers"
                  :key="customer.customerId"
                  :value="customer.customerId"
                >
                  {{ customer.customerName }} ({{ customer.customerNumber }})
                </SelectItem>
              </SelectContent>
            </Select>
            <p v-if="hasFieldError('customerId')" class="text-caption text-red-600 mt-1">
              {{ getFieldError('customerId') }}
            </p>
          </div>

          <!-- Quote Selection (Optional) -->
          <div>
            <Label class="label-xs">Quote</Label>
            <Select v-model="form.quoteId" class="form-xs">
              <SelectTrigger>
                <SelectValue placeholder="Select quote (optional)..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No quote</SelectItem>
                <SelectItem
                  v-for="quote in filteredQuotes"
                  :key="quote.quoteId"
                  :value="quote.quoteId"
                >
                  {{ quote.quoteNumber }}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <!-- Activity Type -->
          <div>
            <Label class="label-xs">Activity Type *</Label>
            <Select v-model="form.activityType" class="form-xs" required>
              <SelectTrigger>
                <SelectValue placeholder="Select activity type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="email">
                  <div class="flex items-center gap-2">
                    <Mail class="h-4 w-4" />
                    Email
                  </div>
                </SelectItem>
                <SelectItem value="call">
                  <div class="flex items-center gap-2">
                    <Phone class="h-4 w-4" />
                    Call
                  </div>
                </SelectItem>
                <SelectItem value="meeting">
                  <div class="flex items-center gap-2">
                    <Calendar class="h-4 w-4" />
                    Meeting
                  </div>
                </SelectItem>
                <SelectItem value="note">
                  <div class="flex items-center gap-2">
                    <FileText class="h-4 w-4" />
                    Note
                  </div>
                </SelectItem>
                <SelectItem value="task">
                  <div class="flex items-center gap-2">
                    <CheckSquare class="h-4 w-4" />
                    Task
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <!-- Title -->
          <div>
            <Label class="label-xs">Title *</Label>
            <Input
              v-model="form.title"
              placeholder="Enter activity title..."
              class="form-xs"
              :class="hasFieldError('title') ? 'border-red-500' : ''"
              required
              @input="
                e => {
                  clearFieldError('title');
                  validateField('title', (e.target as HTMLInputElement).value);
                }
              "
            />
            <p v-if="hasFieldError('title')" class="text-caption text-red-600 mt-1">
              {{ getFieldError('title') }}
            </p>
          </div>

          <!-- Description -->
          <div>
            <Label class="label-xs">Description</Label>
            <Textarea
              v-model="form.description"
              placeholder="Enter activity description..."
              class="form-xs min-h-[100px]"
            />
          </div>

          <!-- Date -->
          <div>
            <Label class="label-xs">Activity Date *</Label>
            <Input v-model="form.date" type="datetime-local" class="form-xs" required />
          </div>

          <!-- Follow-up Date -->
          <div>
            <Label class="label-xs">Follow-up Date</Label>
            <Input v-model="form.followUpDate" type="datetime-local" class="form-xs" />
          </div>

          <!-- Status -->
          <div>
            <Label class="label-xs">Status</Label>
            <Select v-model="form.status" class="form-xs">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inquiry">Inquiry</SelectItem>
                <SelectItem value="quote">Quote</SelectItem>
                <SelectItem value="delivery">Delivery</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </form>
      </template>

      <template #sidebar-content>
        <div class="space-y-4">
          <!-- Activity Info -->
          <div class="p-4 bg-muted rounded-lg">
            <h4 class="text-form-label font-semibold mb-2">Activity Information</h4>
            <div class="space-y-2 text-caption">
              <div v-if="selectedCustomer">
                <span class="font-medium">Customer:</span>
                {{ selectedCustomer.customerName }}
              </div>
              <div v-if="selectedQuote">
                <span class="font-medium">Quote:</span>
                {{ selectedQuote.quoteNumber }}
              </div>
              <div v-if="form.activityType">
                <span class="font-medium">Type:</span>
                {{ getActivityTypeLabel(form.activityType) }}
              </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="space-y-2">
            <Button type="button" variant="outline" size="sm" class="w-full" @click="setTodayDate">
              Set Today's Date
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              class="w-full"
              @click="setFollowUpNextWeek"
            >
              Follow-up Next Week
            </Button>
          </div>
        </div>
      </template>

      <template #actions>
        <div class="flex justify-end gap-4">
          <Button type="button" variant="outline" @click="handleCancel">Cancel</Button>
          <Button type="submit" :loading="saving">
            {{ isEdit ? 'Update' : 'Create' }} Activity
          </Button>
        </div>
      </template>
    </DetailPage>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Calendar, CheckSquare, FileText, Mail, Phone } from 'lucide-vue-next';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import DetailPage from '@/components/templates/DetailPage.vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Label } from '@/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { Textarea } from '@/ui/textarea';
import { useToast } from '@/composables/useToast';
import { useActivityService } from '@/composables/useActivityService';
import { activityValidationRules, useSimpleValidation } from '@/composables/useSimpleValidation';
import type { Activity, CreateActivityRequest, Customer, Quote } from '@/types/domain';

const route = useRoute();
const router = useRouter();
const { toast } = useToast();
const {
  getActivity,
  createActivity,
  updateActivity,
  getCustomers,
  getQuotes,
  getQuotesByCustomer,
  loading: serviceLoading,
  error: serviceError,
} = useActivityService();

// State
const loading = ref(true);
const saving = ref(false);
const customers = ref<Customer[]>([]);
const quotes = ref<Quote[]>([]);
const activity = ref<Activity | null>(null);

// Validation
const { errors, isValid, validate, validateField, getFieldError, hasFieldError, clearFieldError } =
  useSimpleValidation(activityValidationRules);

// Form data
const form = ref<CreateActivityRequest>({
  customerId: '',
  quoteId: null,
  activityType: 'email',
  title: '',
  description: '',
  date: '',
  followUpDate: '',
  status: 'inquiry',
});

// Computed properties
const isEdit = computed(() => !!route.params.id);
const activityId = computed(() => route.params.id as string);

const breadcrumbItems = computed(() => [
  { label: 'Home', to: '/home' },
  { label: 'Activities', to: '/activities' },
  { label: isEdit.value ? 'Edit Activity' : 'New Activity', to: route.path, isCurrentPage: true },
]);

const selectedCustomer = computed(() =>
  customers.value.find(c => c.customerId === form.value.customerId)
);

const selectedQuote = computed(() => quotes.value.find(q => q.quoteId === form.value.quoteId));

const filteredQuotes = computed(() =>
  quotes.value.filter(q => q.customerId === form.value.customerId)
);

// DetailPage configuration (empty since we use custom template)
const mainFields = ref([]);
const sidebarFields = ref([]);

// Methods
const loadData = async () => {
  try {
    loading.value = true;

    // Load customers and quotes
    const [customersResponse, quotesResponse] = await Promise.all([getCustomers(), getQuotes()]);

    if (customersResponse.success && customersResponse.data) {
      customers.value = customersResponse.data;
    }

    if (quotesResponse.success && quotesResponse.data) {
      quotes.value = quotesResponse.data;
    }

    // Load activity if editing
    if (isEdit.value) {
      const activityResponse = await getActivity(activityId.value);

      if (activityResponse.success && activityResponse.data) {
        activity.value = activityResponse.data;

        // Populate form with activity data
        form.value = {
          customerId: activity.value.customerId,
          quoteId: activity.value.quoteId,
          activityType: activity.value.activityType,
          title: activity.value.title,
          description: activity.value.description || '',
          date: activity.value.date.slice(0, 16), // Format for datetime-local
          followUpDate: activity.value.followUpDate?.slice(0, 16) || '',
          status: activity.value.status,
        };
      } else {
        toast.error('Activity not found');
        router.push('/activities');
      }
    } else {
      // Set default date for new activities
      const now = new Date();
      form.value.date = now.toISOString().slice(0, 16);
    }
  } catch (error) {
    console.error('Error loading data:', error);
    toast.error('Failed to load data');
  } finally {
    loading.value = false;
  }
};

const handleSave = async () => {
  try {
    saving.value = true;

    // Prepare form data - convert "none" to null for quoteId
    const formData = {
      ...form.value,
      quoteId: form.value.quoteId === 'none' ? null : form.value.quoteId,
    };

    // Validate form data
    const isFormValid = validate(formData);
    if (!isFormValid) {
      toast.error('Please fix the validation errors');
      return;
    }

    let response;
    if (isEdit.value) {
      response = await updateActivity(activityId.value, formData);
    } else {
      response = await createActivity(formData);
    }

    if (response.success) {
      toast.success(
        isEdit.value ? 'Activity updated successfully' : 'Activity created successfully'
      );
      router.push('/activities');
    } else {
      toast.error('Failed to save activity');
    }
  } catch (error) {
    console.error('Error saving activity:', error);
    toast.error('Failed to save activity');
  } finally {
    saving.value = false;
  }
};

const handleCancel = () => {
  router.push('/activities');
};

const handleBack = () => {
  router.push('/activities');
};

const getActivityTypeLabel = (type: string): string => {
  const typeMap = {
    email: 'Email',
    call: 'Call',
    meeting: 'Meeting',
    note: 'Note',
    task: 'Task',
  };
  return typeMap[type as keyof typeof typeMap] || type;
};

const setTodayDate = () => {
  const now = new Date();
  form.value.date = now.toISOString().slice(0, 16);
};

const setFollowUpNextWeek = () => {
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  form.value.followUpDate = nextWeek.toISOString().slice(0, 16);
};

// Watch customer selection to load quotes for selected customer
watch(
  () => form.value.customerId,
  async newCustomerId => {
    form.value.quoteId = null; // Clear quote selection

    if (newCustomerId) {
      try {
        const response = await getQuotesByCustomer(newCustomerId);
        if (response.success && response.data) {
          // Update quotes for the selected customer
          quotes.value = response.data;
        }
      } catch (error) {
        console.error('Error loading customer quotes:', error);
      }
    }
  }
);

// Lifecycle
onMounted(() => {
  loadData();
});
</script>
