<template>
  <div>
    <ListPage
      title="Activities"
      :breadcrumbs="breadcrumbItems"
      :data="activities"
      :loading="loading"
      :columns="columns"
      :total-items="totalCount"
      :current-page="currentPage"
      :items-per-page="pageSize"
      :add-actions="addActions"
      search-placeholder="Search activities..."
      :search-query="searchQuery"
      :filters="filterOptions"
      @update:search-query="searchQuery = $event"
      @filter-change="handleFilterChange"
      @create="handleCreate"
      @edit="handleEdit"
      @delete="handleDelete"
      @refresh="loadActivities"
      @update:page="currentPage = $event"
      @update:page-size="pageSize = $event"
      @row-click="handleRowClick"
    >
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
import ListPage from '@/components/templates/ListPage.vue';
import { Button } from '@/ui/button';
import { useActivityService } from '@/composables/useActivityService';
import type { Activity } from '@/types/domain';
import type { ActionButton, Filter, TableColumn } from '@/types/ui';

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

// Search state
const searchQuery = ref('');

// Filter configuration for ViewControls
const filterOptions = computed<Filter[]>(() => [
  {
    key: 'status',
    label: 'Status',
    placeholder: 'All Status',
    modelValue: statusFilter.value,
    onChange: (value: string) => {
      statusFilter.value = value;
    },
    options: [
      { value: 'all', label: 'All Status' },
      { value: 'inquiry', label: 'Inquiry' },
      { value: 'quote', label: 'Quote' },
      { value: 'delivery', label: 'Delivery' },
      { value: 'completed', label: 'Completed' },
    ],
  },
  {
    key: 'activityType',
    label: 'Type',
    placeholder: 'All Types',
    modelValue: activityTypeFilter.value,
    onChange: (value: string) => {
      activityTypeFilter.value = value;
    },
    options: [
      { value: 'all', label: 'All Types' },
      { value: 'email', label: 'Email' },
      { value: 'call', label: 'Call' },
      { value: 'meeting', label: 'Meeting' },
      { value: 'note', label: 'Note' },
      { value: 'task', label: 'Task' },
    ],
  },
  {
    key: 'owner',
    label: 'Owner',
    placeholder: 'All Users',
    modelValue: ownerFilter.value,
    onChange: (value: string) => {
      ownerFilter.value = value;
    },
    options: [
      { value: 'all', label: 'All Users' },
      { value: 'USER-001', label: 'Anna Andersson' },
      { value: 'USER-002', label: 'Erik Eriksson' },
      { value: 'USER-003', label: 'Maria Johansson' },
      { value: 'USER-004', label: 'Lars Larsson' },
      { value: 'USER-005', label: 'Sara Nilsson' },
      { value: 'USER-006', label: 'Johan Petersson' },
    ],
  },
]);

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

// Client-side filtering for search
const filteredActivities = computed(() => {
  let filtered = allActivities.value;

  // Apply search filter
  if (searchQuery.value) {
    const searchTerm = searchQuery.value.toLowerCase();
    filtered = filtered.filter(activity => {
      // Search in title
      if (activity.title?.toLowerCase().includes(searchTerm)) {
        return true;
      }
      // Search in description
      if (activity.description?.toLowerCase().includes(searchTerm)) {
        return true;
      }
      // Search in customer name
      if (activity.customer?.customerName?.toLowerCase().includes(searchTerm)) {
        return true;
      }
      return false;
    });
  }

  // Apply other filters
  if (statusFilter.value !== 'all') {
    filtered = filtered.filter(activity => activity.status === statusFilter.value);
  }

  if (activityTypeFilter.value !== 'all') {
    filtered = filtered.filter(activity => activity.activityType === activityTypeFilter.value);
  }

  if (ownerFilter.value !== 'all') {
    filtered = filtered.filter(activity => activity.ownerUserId === ownerFilter.value);
  }

  return filtered;
});

// Computed properties for filtering and pagination
const activities = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredActivities.value.slice(start, end);
});

const totalCount = computed(() => filteredActivities.value.length);

// Methods
const handleFilterChange = (payload: { index: number; value: string; filter: Filter }) => {
  const { filter, value } = payload;

  switch (filter.key) {
    case 'status':
      statusFilter.value = value;
      break;
    case 'activityType':
      activityTypeFilter.value = value;
      break;
    case 'owner':
      ownerFilter.value = value;
      break;
  }

  // Reset to first page when filters change
  currentPage.value = 1;
};

const loadActivities = async () => {
  try {
    loading.value = true;

    // Load all activities (mock service already includes customer data)
    // We do all filtering client-side for better performance
    const response = await getActivities({
      page: 1,
      pageSize: 1000, // Get all activities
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

const handleCreate = () => {
  router.push('/activities/PROJ-003');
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

// No need to watch for filter changes since filtering is done client-side

// Lifecycle
onMounted(() => {
  loadActivities();
});
</script>

<style scoped>
/* Add any specific styles for the list page here */
</style>
