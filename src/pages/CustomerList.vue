<template>
  <ListPage
    title="Customers"
    :breadcrumbs="breadcrumbItems"
    :data="paginatedCustomers"
    :columns="columns"
    :loading="loading"
    :total-items="totalCount"
    :current-page="currentPage"
    :items-per-page="pageSize"
    :search-query="searchQuery"
    search-placeholder="Search customers..."
    :filters="filterOptions"
    @update:search-query="searchQuery = $event"
    @filter-change="handleFilterChange"
    @update:page="currentPage = $event"
    @update:page-size="pageSize = $event"
    @row-click="handleRowClick"
    @refresh="loadCustomers"
  >
    <template #actions="{ item }">
      <Button variant="outline" size="sm" @click="createActivityForCustomer(item)">
        Create Activity
      </Button>
    </template>
  </ListPage>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import ListPage from '@/components/templates/ListPage.vue';
import { Button } from '@/ui/button';
import { useActivityService } from '@/composables/useActivityService';
import { useToast } from '@/composables/useToast';
import type { Customer } from '@/types/domain';
import type { Filter, TableColumn } from '@/types/ui';

const router = useRouter();
const { success: toastSuccess } = useToast();
const { getCustomers } = useActivityService();

// State
const allCustomers = ref<Customer[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const currentPage = ref(1);
const pageSize = ref(10);

// For now, no specific filters for customers, but we can add them later if needed
const filterOptions = computed<Filter[]>(() => []);

// Breadcrumb
const breadcrumbItems = computed(() => [
  { label: 'Home', to: '/home' },
  { label: 'Customers', to: '/customers', isCurrentPage: true },
]);

// Table columns
const columns: TableColumn[] = [
  {
    key: 'internalId',
    label: 'Internal ID',
    sortable: true,
    width: '120px',
  },
  {
    key: 'id',
    label: 'Customer ID',
    sortable: true,
    searchable: true,
    width: '120px',
  },
  {
    key: 'name',
    label: 'Customer Name',
    sortable: true,
    searchable: true,
    width: '200px',
  },
  {
    key: 'currencyId',
    label: 'Currency',
    sortable: true,
    width: '100px',
  },
  {
    key: 'customerClassId',
    label: 'Class ID',
    sortable: true,
    width: '100px',
  },
  {
    key: 'country',
    label: 'Country',
    sortable: true,
    searchable: true,
    width: '120px',
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    width: '80px',
  },
  {
    key: 'exportType',
    label: 'Export Type',
    sortable: true,
    width: '120px',
  },
  {
    key: 'salesAccountId',
    label: 'Sales Account ID',
    sortable: true,
    width: '140px',
  },
];

// Client-side filtering and search
const filteredCustomers = computed(() => {
  let filtered = allCustomers.value;

  // Apply search filter
  if (searchQuery.value) {
    const searchTerm = searchQuery.value.toLowerCase();
    filtered = filtered.filter(customer => {
      return (
        customer.customerName?.toLowerCase().includes(searchTerm) ||
        customer.customerNumber?.toLowerCase().includes(searchTerm)
      );
    });
  }

  return filtered;
});

// Pagination
const paginatedCustomers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredCustomers.value.slice(start, end);
});

const totalCount = computed(() => filteredCustomers.value.length);

// Methods
const handleFilterChange = (_payload: { index: number; value: string; filter: Filter }) => {
  // No filters implemented yet, but this method is required for the ListPage component
  currentPage.value = 1;
};

const handleRowClick = (customer: Customer) => {
  // Navigate to customer detail page or create activity
  createActivityForCustomer(customer);
};
const loadCustomers = async () => {
  try {
    loading.value = true;

    // First try to load from Visma API
    const response = await getCustomers();

    // if (response.success && response.data) {
    allCustomers.value = response;
    //}

    // Check for real Visma API data
    const realCustomersData = localStorage.getItem('visma_real_customers');
    if (realCustomersData) {
      const realCustomers = JSON.parse(realCustomersData);
      console.log('📊 Loading real Visma customers:', realCustomers);

      // Add real customers to the list (or replace if no API data)
      if (allCustomers.value.length === 0) {
        allCustomers.value = realCustomers;
      } else {
        // Merge real customers with existing data (avoid duplicates)
        const existingIds = new Set(allCustomers.value.map(c => c.customerId));
        const newRealCustomers = realCustomers.filter((c: any) => !existingIds.has(c.customerId));
        allCustomers.value = [...allCustomers.value, ...newRealCustomers];
      }
    }

    // Fallback: Also check for demo data if no real data exists
    if (allCustomers.value.length === 0) {
      const demoCustomersData = localStorage.getItem('visma_demo_customers');
      if (demoCustomersData) {
        const demoCustomers = JSON.parse(demoCustomersData);
        // Convert demo format to our Customer format
        const convertedCustomers = demoCustomers.map((demo: any) => ({
          customerId: demo.id,
          customerNumber: demo.id,
          customerName: demo.name,
          email: demo.email,
          phone: '',
          address: '',
          city: '',
          postalCode: '',
          country: '',
          status: 'active' as const,
          createdDate: new Date().toISOString(),
          lastModified: new Date().toISOString(),
        }));
        allCustomers.value = convertedCustomers;
        console.log('📋 Loading demo customers as fallback:', convertedCustomers);
      }
    }
  } catch (error) {
    console.error('Error loading customers:', error);
  } finally {
    loading.value = false;
  }
};

const createActivityForCustomer = (customer: Customer) => {
  // Navigate to create activity with pre-selected customer
  router.push({
    path: '/activities/new',
    query: { customerId: customer.customerId },
  });
  toastSuccess(`Creating activity for ${customer.customerName}`);
};

// Load data on mount
onMounted(() => {
  loadCustomers();
});
</script>
