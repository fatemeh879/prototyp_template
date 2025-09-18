<template>
  <div>
    <StandardHeader title="Activities" :breadcrumbs="breadcrumbItems" />

    <ListPage
      title="Activities"
      :data="activities"
      :loading="loading"
      :columns="columns"
      :total-items="totalCount"
      :current-page="currentPage"
      :items-per-page="pageSize"
      :add-actions="addActions"
      @create="handleCreate"
      @edit="handleEdit"
      @delete="handleDelete"
      @refresh="loadActivities"
      @update:page="currentPage = $event"
      @update:page-size="pageSize = $event"
      @row-click="handleRowClick"
    >
      <template #controls>
        <div class="flex flex-col lg:flex-row gap-4 mb-6">
          <!-- Search -->
          <div class="flex-1 relative">
            <Input
              v-model="searchQuery"
              placeholder="Search activities..."
              class="form-xs w-full"
              :class="{ 'pr-8': showSearchLoading }"
              @input="handleSearch"
            />
            <div
              v-if="showSearchLoading"
              class="absolute right-2 top-1/2 transform -translate-y-1/2"
            >
              <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
            </div>
          </div>

          <!-- Filters -->
          <div class="flex flex-wrap gap-2 lg:flex-nowrap">
            <Select v-model="statusFilter" class="form-xs w-full sm:w-32">
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="inquiry">Inquiry</SelectItem>
                <SelectItem value="quote">Quote</SelectItem>
                <SelectItem value="delivery">Delivery</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>

            <Select v-model="activityTypeFilter" class="form-xs w-full sm:w-32">
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="call">Call</SelectItem>
                <SelectItem value="meeting">Meeting</SelectItem>
                <SelectItem value="note">Note</SelectItem>
                <SelectItem value="task">Task</SelectItem>
              </SelectContent>
            </Select>

            <Select v-model="ownerFilter" class="form-xs w-full sm:w-32">
              <SelectTrigger>
                <SelectValue placeholder="Owner" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="USER-001">Anna Andersson</SelectItem>
                <SelectItem value="USER-002">Erik Eriksson</SelectItem>
                <SelectItem value="USER-003">Maria Johansson</SelectItem>
                <SelectItem value="USER-004">Lars Larsson</SelectItem>
                <SelectItem value="USER-005">Sara Nilsson</SelectItem>
                <SelectItem value="USER-006">Johan Petersson</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </template>

      <template #actions="{ item }">
        <div class="flex items-center gap-2">
          <Button variant="ghost" size="sm" @click="handleEdit(item.activityId)">
            <Edit class="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" @click="handleDelete(item.activityId)">
            <Trash2 class="h-4 w-4" />
          </Button>
        </div>
      </template>
    </ListPage>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { Edit, Plus, Trash2 } from 'lucide-vue-next';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import ListPage from '@/components/templates/ListPage.vue';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { useActivityService } from '@/composables/useActivityService';
import { useSearchDebounce } from '@/composables/useDebounce';
import type { Activity } from '@/types/domain';
import type { ActionButton, TableColumn } from '@/types/ui';

const router = useRouter();
const {
  getActivities,
  deleteActivity,
  loading: serviceLoading,
  error: serviceError,
} = useActivityService();

// State
const allActivities = ref<Activity[]>([]);
const loading = ref(true);
const statusFilter = ref('all');
const activityTypeFilter = ref('all');
const ownerFilter = ref('all');
const currentPage = ref(1);
const pageSize = ref(10);

// Add Actions for ListPage
const addActions = computed<ActionButton[]>(() => [
  {
    label: 'New Activity',
    onClick: handleCreate,
    variant: 'default',
    icon: Plus,
  },
]);

// Debounced search
const { searchQuery, debouncedSearchQuery, isSearching } = useSearchDebounce('', 500);

// Breadcrumb
const breadcrumbItems = [
  { label: 'Home', to: '/home' },
  { label: 'Activities', to: '/activities', isCurrentPage: true },
];

// Table columns
const columns: TableColumn[] = [
  {
    key: 'title',
    label: 'Title',
    sortable: true,
  },
  {
    key: 'customer.customerName',
    label: 'Customer',
    sortable: true,
    class: 'hidden sm:table-cell',
  },
  {
    key: 'activityType',
    label: 'Type',
    sortable: true,
    class: 'hidden sm:table-cell',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    class: 'hidden md:table-cell',
    type: 'badge',
  },
  {
    key: 'date',
    label: 'Date',
    sortable: true,
    type: 'date',
    class: 'hidden md:table-cell',
  },
  {
    key: 'followUpDate',
    label: 'Follow-up',
    sortable: true,
    type: 'date',
    class: 'hidden lg:table-cell',
  },
  {
    key: 'ownerUserId',
    label: 'Owner',
    sortable: true,
    class: 'hidden lg:table-cell',
  },
];

// Computed properties for filtering and pagination
const activities = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return allActivities.value.slice(start, end);
});

const totalCount = computed(() => allActivities.value.length);

// Methods
const loadActivities = async () => {
  try {
    loading.value = true;

    const response = await getActivities({
      page: currentPage.value,
      pageSize: pageSize.value,
      search: debouncedSearchQuery.value || undefined,
      status: statusFilter.value !== 'all' ? statusFilter.value : undefined,
      activityType: activityTypeFilter.value !== 'all' ? activityTypeFilter.value : undefined,
      ownerUserId: ownerFilter.value !== 'all' ? ownerFilter.value : undefined,
    });

    if (response.success && response.data) {
      // Handle both paginated and direct array responses
      if ('data' in response.data && Array.isArray(response.data.data)) {
        allActivities.value = response.data.data;
      } else if (Array.isArray(response.data)) {
        allActivities.value = response.data;
      }
    } else {
      console.error('Failed to load activities');
    }
  } catch (error) {
    console.error('Error loading activities:', error);
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  // Debounce handles the actual loading
};

const handleCreate = () => {
  router.push('/activities/new');
};

const handleEdit = (activityId: string) => {
  router.push(`/activities/${activityId}`);
};

const handleRowClick = (row: Activity) => {
  router.push(`/activities/${row.activityId}`);
};

const handleDelete = async (activityId: string) => {
  if (confirm('Are you sure you want to delete this activity?')) {
    try {
      const response = await deleteActivity(activityId);

      if (response.success) {
        console.log('Activity deleted successfully');
        loadActivities(); // Reload activities after deletion
      } else {
        console.error('Failed to delete activity');
      }
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  }
};

// Watch for filter changes and debounced search
watch([debouncedSearchQuery, statusFilter, activityTypeFilter, ownerFilter, currentPage, pageSize], () => {
  loadActivities();
});

// Provide loading indicator for search
const showSearchLoading = computed(() => isSearching.value && searchQuery.value.length > 0);

// Lifecycle
onMounted(() => {
  loadActivities();
});
</script>

<style scoped>
/* Add any specific styles for the list page here */
</style>