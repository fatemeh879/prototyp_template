<template>
  <div>
    <ListPage
      title="Page Management"
      :breadcrumbs="[
        { label: 'Development', to: '/page-builder' },
        { label: 'Page Management', isCurrentPage: true },
      ]"
      :data="pages"
      :loading="loading"
      :columns="columns"
      :total-items="pagination.total"
      :current-page="pagination.page"
      :items-per-page="pagination.pageSize"
      :add-actions="addActions"
      @page-change="handlePageChange"
      @add-click="handleAddClick"
    >
      <template #controls>
        <ViewControls
          v-model:search="searchQuery"
          v-model:filters="activeFilters"
          :filter-options="filterOptions"
          @update:search="handleSearch"
          @update:filters="handleFilters"
        />
      </template>
    </ListPage>

    <!-- Page Actions Dialog -->
    <Dialog v-model:open="showActionsDialog">
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Page Actions</DialogTitle>
          <DialogDescription>Choose an action for "{{ selectedPage?.name }}"</DialogDescription>
        </DialogHeader>

        <div class="space-y-3">
          <Button variant="outline" class="w-full justify-start" @click="editInBuilder">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            Edit in Page Builder
          </Button>

          <Button variant="outline" class="w-full justify-start" @click="duplicatePage">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            Duplicate Page
          </Button>

          <Button
            v-if="selectedPage?.status === 'draft'"
            variant="outline"
            class="w-full justify-start"
            @click="publishPage"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
            Publish Page
          </Button>

          <Button
            v-if="selectedPage?.status === 'published'"
            variant="outline"
            class="w-full justify-start"
            @click="archivePage"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 8l6 6 6-6"
              />
            </svg>
            Archive Page
          </Button>

          <Button variant="destructive" class="w-full justify-start" @click="confirmDelete">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            Delete Page
          </Button>
        </div>

        <div class="flex justify-end mt-6">
          <Button variant="outline" @click="showActionsDialog = false">Cancel</Button>
        </div>
      </DialogContent>
    </Dialog>

    <!-- Delete Confirmation Dialog -->
    <Dialog v-model:open="showDeleteDialog">
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Page</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete "{{ selectedPage?.name }}"? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>

        <div class="flex justify-end gap-2 mt-6">
          <Button variant="outline" @click="showDeleteDialog = false">Cancel</Button>
          <Button variant="destructive" :disabled="deleting" @click="deletePage">
            {{ deleting ? 'Deleting...' : 'Delete' }}
          </Button>
        </div>
      </DialogContent>
    </Dialog>

    <!-- Duplicate Page Dialog -->
    <Dialog v-model:open="showDuplicateDialog">
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Duplicate Page</DialogTitle>
          <DialogDescription>Enter a name for the duplicated page</DialogDescription>
        </DialogHeader>

        <div class="space-y-4">
          <div>
            <Label for="duplicate-name" class="text-form-label">New Page Name *</Label>
            <Input
              id="duplicate-name"
              v-model="duplicateName"
              :placeholder="`Copy of ${selectedPage?.name}`"
              class="form-xs"
              required
            />
          </div>
        </div>

        <div class="flex justify-end gap-2 mt-6">
          <Button variant="outline" @click="showDuplicateDialog = false">Cancel</Button>
          <Button :disabled="!duplicateName.trim() || saving" @click="handleDuplicate">
            {{ saving ? 'Duplicating...' : 'Duplicate' }}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import ListPage from '@/components/templates/ListPage.vue';
import ViewControls from '@/components/common/ViewControls.vue';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/ui/dialog';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Label } from '@/ui/label';
import { usePageService } from '@/composables/usePageService';
import type { Page, PageListFilter } from '@/types/domain';
import type { ActionButton, Column, FilterOption } from '@/types/ui';

const router = useRouter();
const pageService = usePageService();

// Reactive state
const searchQuery = ref('');
const activeFilters = ref<Record<string, unknown>>({});
const showActionsDialog = ref(false);
const showDeleteDialog = ref(false);
const showDuplicateDialog = ref(false);
const selectedPage = ref<Page | null>(null);
const duplicateName = ref('');

// Computed properties
const pages = computed(() => pageService.pages.value);
const loading = computed(() => pageService.loading.value);
const saving = computed(() => pageService.saving.value);
const deleting = computed(() => pageService.deleting.value);
const pagination = computed(() => pageService.pagination.value);

// Table configuration
const columns: Column[] = [
  {
    key: 'name',
    label: 'Name',
    sortable: true,
    render: (page: Page) => ({
      text: page.name,
      subtitle: page.description || 'No description',
    }),
  },
  {
    key: 'category',
    label: 'Category',
    sortable: true,
    render: (page: Page) => ({
      text: page.category || 'Other',
      badge: { text: page.category || 'Other', variant: 'secondary' },
    }),
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (page: Page) => ({
      badge: {
        text: page.status,
        variant:
          page.status === 'published'
            ? 'default'
            : page.status === 'draft'
              ? 'secondary'
              : 'destructive',
      },
    }),
  },
  {
    key: 'components',
    label: 'Components',
    render: (page: Page) => ({
      text: `${page.layout.components.length} components`,
    }),
  },
  {
    key: 'updatedAt',
    label: 'Last Updated',
    sortable: true,
    render: (page: Page) => ({
      text: new Date(page.updatedAt).toLocaleDateString(),
      subtitle: new Date(page.updatedAt).toLocaleTimeString(),
    }),
  },
  {
    key: 'actions',
    label: 'Actions',
    render: (page: Page) => ({
      actions: [
        {
          label: 'Actions',
          variant: 'outline' as const,
          onClick: () => openActionsDialog(page),
        },
      ],
    }),
  },
];

const addActions: ActionButton[] = [
  {
    label: 'New Page',
    variant: 'default',
    onClick: () => router.push('/page-builder'),
  },
];

const filterOptions: FilterOption[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { label: 'All', value: '' },
      { label: 'Published', value: 'published' },
      { label: 'Draft', value: 'draft' },
      { label: 'Archived', value: 'archived' },
    ],
  },
  {
    key: 'category',
    label: 'Category',
    type: 'select',
    options: [
      { label: 'All', value: '' },
      { label: 'Landing', value: 'landing' },
      { label: 'Dashboard', value: 'dashboard' },
      { label: 'Form', value: 'form' },
      { label: 'List', value: 'list' },
      { label: 'Detail', value: 'detail' },
      { label: 'Settings', value: 'settings' },
      { label: 'Admin', value: 'admin' },
      { label: 'Marketing', value: 'marketing' },
      { label: 'Help', value: 'help' },
      { label: 'Other', value: 'other' },
    ],
  },
];

// Event handlers
const handlePageChange = (page: number) => {
  loadPages(page);
};

const handleSearch = (query: string) => {
  searchQuery.value = query;
  loadPages(1);
};

const handleFilters = (filters: Record<string, unknown>) => {
  activeFilters.value = filters;
  loadPages(1);
};

const handleAddClick = () => {
  router.push('/page-builder');
};

const openActionsDialog = (page: Page) => {
  selectedPage.value = page;
  showActionsDialog.value = true;
};

const editInBuilder = () => {
  if (selectedPage.value) {
    router.push(`/page-builder?pageId=${selectedPage.value.id}`);
  }
  showActionsDialog.value = false;
};

const duplicatePage = () => {
  if (selectedPage.value) {
    duplicateName.value = `Copy of ${selectedPage.value.name}`;
    showDuplicateDialog.value = true;
  }
  showActionsDialog.value = false;
};

const handleDuplicate = async () => {
  if (!selectedPage.value || !duplicateName.value.trim()) return;

  const result = await pageService.duplicatePage(selectedPage.value.id, duplicateName.value.trim());
  if (result) {
    showDuplicateDialog.value = false;
    duplicateName.value = '';
    await loadPages();
  }
};

const publishPage = async () => {
  if (!selectedPage.value) return;

  await pageService.publishPage(selectedPage.value.id);
  showActionsDialog.value = false;
  await loadPages();
};

const archivePage = async () => {
  if (!selectedPage.value) return;

  await pageService.archivePage(selectedPage.value.id);
  showActionsDialog.value = false;
  await loadPages();
};

const confirmDelete = () => {
  showActionsDialog.value = false;
  showDeleteDialog.value = true;
};

const deletePage = async () => {
  if (!selectedPage.value) return;

  const success = await pageService.deletePage(selectedPage.value.id);
  if (success) {
    showDeleteDialog.value = false;
    selectedPage.value = null;
    await loadPages();
  }
};

// Load pages with current filters
const loadPages = async (page = 1) => {
  const filters: PageListFilter = {};

  if (searchQuery.value) {
    filters.search = searchQuery.value;
  }

  if (activeFilters.value.status) {
    filters.status = activeFilters.value.status as 'draft' | 'published' | 'archived';
  }

  if (activeFilters.value.category) {
    filters.category = activeFilters.value.category as string;
  }

  await pageService.loadPages(filters, page, 10);
};

// Initialize
onMounted(() => {
  loadPages();
});
</script>

