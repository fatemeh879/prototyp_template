<template>
  <ListPage
    title="Quotes"
    :breadcrumbs="breadcrumbItems"
    :data="paginatedQuotes"
    :columns="columns"
    :loading="loading"
    :total-items="totalCount"
    :current-page="currentPage"
    :items-per-page="pageSize"
    :search-query="searchQuery"
    search-placeholder="Search quotes..."
    :filters="filterOptions"
    @update:search-query="searchQuery = $event"
    @filter-change="handleFilterChange"
    @update:page="currentPage = $event"
    @update:page-size="pageSize = $event"
    @row-click="handleRowClick"
    @refresh="loadData"
  >
    <template #actions="{ item }">
      <Button variant="outline" size="sm" @click="createActivityForQuote(item)">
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
import { type VismaQuote, vismaQuoteService } from '@/services/vismaQuoteService';
import type { Customer, Quote } from '@/types/domain';
import type { Filter, TableColumn } from '@/types/ui';

const router = useRouter();
const { success: toastSuccess } = useToast();
const { getQuotes, getCustomers } = useActivityService();

// State
const allQuotes = ref<Quote[]>([]);
const customers = ref<Customer[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const currentPage = ref(1);
const pageSize = ref(10);

// Filter state
const selectedFilters = ref<Record<string, string>>({
  status: 'all',
  priority: 'all',
  branch: 'all',
});

// Enhanced filter options based on Visma API data
const filterOptions = computed<Filter[]>(() => [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { value: 'all', label: 'All Statuses' },
      { value: 'Active', label: 'Active' },
      { value: 'Expired', label: 'Expired' },
      { value: 'Rejected', label: 'Rejected' },
      { value: 'Pending', label: 'Pending' },
    ],
  },
  {
    key: 'priority',
    label: 'Priority',
    type: 'select',
    options: [
      { value: 'all', label: 'All Priorities' },
      { value: 'High', label: 'High' },
      { value: 'Normal', label: 'Normal' },
      { value: 'Low', label: 'Low' },
    ],
  },
  {
    key: 'branch',
    label: 'Branch',
    type: 'select',
    options: [
      { value: 'all', label: 'All Branches' },
      ...Array.from(new Set(allQuotes.value.map(q => q.branch).filter(Boolean))).map(branch => ({
        value: branch,
        label: branch,
      })),
    ],
  },
]);

// Breadcrumb
const breadcrumbItems = computed(() => [
  { label: 'Home', to: '/home' },
  { label: 'Quotes', to: '/quotes', isCurrentPage: true },
]);

// Combine quotes with customer data
const quotesWithCustomers = computed(() => {
  return allQuotes.value.map(quote => {
    const customer = customers.value.find(c => c.customerId === quote.customerId);
    return {
      ...quote,
      customerName: customer?.customerName || 'Unknown Customer',
      customerNumber: customer?.customerNumber || '-',
    };
  });
});

// Client-side filtering and search
const filteredQuotes = computed(() => {
  let filtered = quotesWithCustomers.value;

  // Apply search filter
  if (searchQuery.value) {
    const searchTerm = searchQuery.value.toLowerCase();
    filtered = filtered.filter(quote => {
      return (
        quote.quoteNumber?.toLowerCase().includes(searchTerm) ||
        quote.orderNbr?.toLowerCase().includes(searchTerm) ||
        quote.customerName?.toLowerCase().includes(searchTerm) ||
        quote.customerNumber?.toLowerCase().includes(searchTerm) ||
        quote.description?.toLowerCase().includes(searchTerm) ||
        quote.salesPerson?.toLowerCase().includes(searchTerm) ||
        quote.status?.toLowerCase().includes(searchTerm) ||
        quote.branch?.toLowerCase().includes(searchTerm)
      );
    });
  }

  // Apply filters
  if (selectedFilters.value.status && selectedFilters.value.status !== 'all') {
    filtered = filtered.filter(quote => quote.status === selectedFilters.value.status);
  }
  if (selectedFilters.value.priority && selectedFilters.value.priority !== 'all') {
    filtered = filtered.filter(quote => quote.priority === selectedFilters.value.priority);
  }
  if (selectedFilters.value.branch && selectedFilters.value.branch !== 'all') {
    filtered = filtered.filter(quote => quote.branch === selectedFilters.value.branch);
  }

  return filtered;
});

// Pagination
const paginatedQuotes = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredQuotes.value.slice(start, end);
});

const totalCount = computed(() => filteredQuotes.value.length);

// Table columns - Enhanced with Visma API fields
const columns: TableColumn[] = [
  {
    key: 'orderNbr',
    label: 'Quote Number',
    sortable: true,
    searchable: true,
    width: '140px',
    format: (value: string) => {
      return `<span class="font-mono font-semibold text-blue-600">${value || '-'}</span>`;
    },
  },
  {
    key: 'customerName',
    label: 'Customer',
    sortable: true,
    searchable: true,
    width: '200px',
  },
  {
    key: 'description',
    label: 'Description',
    sortable: true,
    searchable: true,
    width: '250px',
  },
  {
    key: 'orderTotal',
    label: 'Amount',
    sortable: true,
    width: '120px',
    format: (value: number, row: any) => {
      if (!value && value !== 0) return '-';
      if (!row) return '-';
      return new Intl.NumberFormat('sv-SE', {
        style: 'currency',
        currency: row.currency || 'SEK',
      }).format(value);
    },
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    width: '120px',
    format: (value: string) => {
      // Add status badge styling
      const statusClasses = {
        Active: 'bg-green-100 text-green-800',
        Expired: 'bg-red-100 text-red-800',
        Rejected: 'bg-gray-100 text-gray-800',
        Pending: 'bg-yellow-100 text-yellow-800',
      };
      const className =
        statusClasses[value as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800';
      return `<span class="px-2 py-1 rounded-full text-xs font-medium ${className}">${value || '-'}</span>`;
    },
  },
  {
    key: 'date',
    label: 'Quote Date',
    sortable: true,
    width: '120px',
    format: (value: string) => {
      if (!value) return '-';
      return new Date(value).toLocaleDateString('sv-SE', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    },
  },
  {
    key: 'salesPerson',
    label: 'Sales Person',
    sortable: true,
    width: '140px',
  },
  {
    key: 'priority',
    label: 'Priority',
    sortable: true,
    width: '100px',
    format: (value: string) => {
      const priorityClasses = {
        High: 'bg-red-100 text-red-800',
        Normal: 'bg-blue-100 text-blue-800',
        Low: 'bg-gray-100 text-gray-800',
      };
      const className =
        priorityClasses[value as keyof typeof priorityClasses] || 'bg-gray-100 text-gray-800';
      return `<span class="px-2 py-1 rounded-full text-xs font-medium ${className}">${value || 'Normal'}</span>`;
    },
  },
  {
    key: 'validUntil',
    label: 'Valid Until',
    sortable: true,
    width: '120px',
    format: (value: string) => {
      if (!value) return '-';
      const date = new Date(value);
      const now = new Date();
      const isExpired = date < now;
      const className = isExpired ? 'text-red-600 font-medium' : 'text-gray-900';
      return `<span class="${className}">${date.toLocaleDateString('sv-SE', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })}</span>`;
    },
  },
  {
    key: 'branch',
    label: 'Branch',
    sortable: true,
    width: '100px',
  },
];

// Methods
const handleFilterChange = (payload: { index: number; value: string; filter: Filter }) => {
  selectedFilters.value[payload.filter.key] = payload.value;
  currentPage.value = 1; // Reset to first page when filters change
};

const handleRowClick = (quote: any) => {
  // Navigate to quote detail page or create activity
  createActivityForQuote(quote);
};

const loadData = async () => {
  try {
    loading.value = true;

    // Fetch quotes directly from Visma API
    const vismaQuotes = await vismaQuoteService.fetchQuotes();

    // Map Visma quotes to our table format with safety checks
    allQuotes.value = vismaQuotes.map((vismaQuote: VismaQuote) => ({
      quoteId: vismaQuote.orderNbr || '',
      quoteNumber: vismaQuote.orderNbr || '',
      orderNbr: vismaQuote.orderNbr || '', // This is what the table displays!
      customerId: vismaQuote.customerID || '',
      customerName: vismaQuote.customerName || '',
      orderTotal: vismaQuote.orderTotal || 0,
      currency: vismaQuote.currency || 'SEK',
      status: vismaQuote.status || 'Unknown',
      date: vismaQuote.date || '',
      description: vismaQuote.description || '',
      priority: vismaQuote.priority || 'Normal',
      salesPerson: vismaQuote.salesPerson || '',
      branch: vismaQuote.branch || '',
      validUntil: vismaQuote.validUntil || '',
      terms: vismaQuote.terms || '',
      syncedAt: new Date().toISOString(),
    }));

    console.log('📋 Sample mapped quote:', allQuotes.value[0]);

    // Also load customers
    const customersResponse = await getCustomers();
    if (customersResponse.success && customersResponse.data) {
      customers.value = customersResponse.data;
    }

    console.log(`✅ Loaded ${allQuotes.value.length} quotes from Visma API`);
  } catch (error) {
    console.error('❌ Error loading quotes:', error);
    // Show user-friendly error
    const { error: toastError } = useToast();
    toastError('Failed to load quotes from Visma API. Please check your connection.');
  } finally {
    loading.value = false;
  }
};

const createActivityForQuote = (quote: any) => {
  // Navigate to create activity with pre-selected customer and quote
  router.push({
    path: '/activities/new',
    query: {
      customerId: quote.customerId,
      quoteId: quote.orderNbr || quote.quoteId, // Use orderNbr (SO000001) as the quote ID
    },
  });
  toastSuccess(`Creating activity for ${quote.orderNbr || quote.quoteNumber}`);
};

// Load data on mount
onMounted(() => {
  loadData();
});
</script>
