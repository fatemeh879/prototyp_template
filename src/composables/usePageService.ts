import { computed, readonly, ref } from 'vue';
import type {
  CreatePageRequest,
  Page,
  PageListFilter,
  PageTemplate,
  PaginatedResponse,
  UpdatePageRequest,
} from '@/types/domain';
import { PageMockService } from '@/api/services/page-mock.service';
import { useToast } from './useToast';

/**
 * Page Service Composable
 *
 * Provides reactive state management for page operations.
 * Handles loading states, error handling, and toast notifications.
 */
export function usePageService() {
  // Service instance
  const pageService = new PageMockService();
  const { success: toastSuccess, error: toastError } = useToast();

  // Reactive state
  const loading = ref(false);
  const saving = ref(false);
  const deleting = ref(false);
  const error = ref<string | null>(null);

  // Pages data
  const pages = ref<Page[]>([]);
  const currentPage = ref<Page | null>(null);
  const templates = ref<PageTemplate[]>([]);
  const pagination = ref({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0,
  });

  // Computed properties
  const hasPages = computed(() => pages.value.length > 0);
  const publishedPages = computed(() => pages.value.filter(p => p.status === 'published'));
  const draftPages = computed(() => pages.value.filter(p => p.status === 'draft'));

  /**
   * Load pages with optional filtering
   */
  const loadPages = async (filters?: PageListFilter, page = 1, pageSize = 10) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await pageService.getAll(page, pageSize, filters);

      if (response.success && response.data) {
        pages.value = response.data.data;
        pagination.value = response.data.pagination;
      } else {
        error.value = response.error?.message || 'Failed to load pages';
        toastError('Failed to load pages');
      }
    } catch (err) {
      error.value = 'Network error while loading pages';
      toastError('Network error while loading pages');
      console.error('Error loading pages:', err);
    } finally {
      loading.value = false;
    }
  };

  /**
   * Load a single page by ID
   */
  const loadPage = async (id: string) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await pageService.getById(id);

      if (response.success && response.data) {
        currentPage.value = response.data;
        return response.data;
      } else {
        error.value = response.error?.message || 'Page not found';
        toastError('Page not found');
        return null;
      }
    } catch (err) {
      error.value = 'Network error while loading page';
      toastError('Network error while loading page');
      console.error('Error loading page:', err);
      return null;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Load a page by slug
   */
  const loadPageBySlug = async (slug: string) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await pageService.getBySlug(slug);

      if (response.success && response.data) {
        currentPage.value = response.data;
        return response.data;
      } else {
        error.value = response.error?.message || 'Page not found';
        return null;
      }
    } catch (err) {
      error.value = 'Network error while loading page';
      console.error('Error loading page by slug:', err);
      return null;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Create a new page
   */
  const createPage = async (request: CreatePageRequest) => {
    saving.value = true;
    error.value = null;

    try {
      const response = await pageService.create(request);

      if (response.success && response.data) {
        // Add to local pages array if it's loaded
        if (pages.value.length > 0) {
          pages.value.unshift(response.data);
        }
        currentPage.value = response.data;
        toastSuccess('Page created successfully');
        return response.data;
      } else {
        error.value = response.error?.message || 'Failed to create page';
        toastError(error.value);
        return null;
      }
    } catch (err) {
      error.value = 'Network error while creating page';
      toastError('Network error while creating page');
      console.error('Error creating page:', err);
      return null;
    } finally {
      saving.value = false;
    }
  };

  /**
   * Update an existing page
   */
  const updatePage = async (id: string, request: Partial<UpdatePageRequest>) => {
    saving.value = true;
    error.value = null;

    try {
      const response = await pageService.update(id, request);

      if (response.success && response.data) {
        // Update in local pages array
        const index = pages.value.findIndex(p => p.id === id);
        if (index !== -1) {
          pages.value[index] = response.data;
        }

        // Update current page if it's the same
        if (currentPage.value?.id === id) {
          currentPage.value = response.data;
        }

        toastSuccess('Page updated successfully');
        return response.data;
      } else {
        error.value = response.error?.message || 'Failed to update page';
        toastError(error.value);
        return null;
      }
    } catch (err) {
      error.value = 'Network error while updating page';
      toastError('Network error while updating page');
      console.error('Error updating page:', err);
      return null;
    } finally {
      saving.value = false;
    }
  };

  /**
   * Delete a page
   */
  const deletePage = async (id: string) => {
    deleting.value = true;
    error.value = null;

    try {
      const response = await pageService.delete(id);

      if (response.success) {
        // Remove from local pages array
        const index = pages.value.findIndex(p => p.id === id);
        if (index !== -1) {
          pages.value.splice(index, 1);
        }

        // Clear current page if it's the deleted one
        if (currentPage.value?.id === id) {
          currentPage.value = null;
        }

        toastSuccess('Page deleted successfully');
        return true;
      } else {
        error.value = response.error?.message || 'Failed to delete page';
        toastError(error.value);
        return false;
      }
    } catch (err) {
      error.value = 'Network error while deleting page';
      toastError('Network error while deleting page');
      console.error('Error deleting page:', err);
      return false;
    } finally {
      deleting.value = false;
    }
  };

  /**
   * Publish a page
   */
  const publishPage = async (id: string) => {
    return updatePage(id, { status: 'published' });
  };

  /**
   * Archive a page
   */
  const archivePage = async (id: string) => {
    return updatePage(id, { status: 'archived' });
  };

  /**
   * Duplicate a page
   */
  const duplicatePage = async (id: string, newName: string) => {
    saving.value = true;
    error.value = null;

    try {
      const originalPage = await loadPage(id);
      if (!originalPage) return null;

      const duplicateRequest: CreatePageRequest = {
        name: newName,
        description: `Copy of ${originalPage.name}`,
        layout: { ...originalPage.layout },
        status: 'draft',
        category: originalPage.category,
        tags: [...(originalPage.tags || [])],
        meta: originalPage.meta ? { ...originalPage.meta } : undefined,
      };

      return createPage(duplicateRequest);
    } catch (err) {
      error.value = 'Failed to duplicate page';
      toastError('Failed to duplicate page');
      console.error('Error duplicating page:', err);
      return null;
    } finally {
      saving.value = false;
    }
  };

  /**
   * Load page templates
   */
  const loadTemplates = async () => {
    loading.value = true;
    error.value = null;

    try {
      const response = await pageService.getTemplates();

      if (response.success && response.data) {
        templates.value = response.data;
      } else {
        error.value = response.error?.message || 'Failed to load templates';
        toastError('Failed to load templates');
      }
    } catch (err) {
      error.value = 'Network error while loading templates';
      toastError('Network error while loading templates');
      console.error('Error loading templates:', err);
    } finally {
      loading.value = false;
    }
  };

  /**
   * Search pages
   */
  const searchPages = async (query: string) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await pageService.search(query);

      if (response.success && response.data) {
        return response.data;
      } else {
        error.value = response.error?.message || 'Search failed';
        return [];
      }
    } catch (err) {
      error.value = 'Network error during search';
      console.error('Error searching pages:', err);
      return [];
    } finally {
      loading.value = false;
    }
  };

  /**
   * Clear current state
   */
  const clearState = () => {
    pages.value = [];
    currentPage.value = null;
    templates.value = [];
    error.value = null;
    pagination.value = {
      page: 1,
      pageSize: 10,
      total: 0,
      totalPages: 0,
    };
  };

  return {
    // State
    loading: readonly(loading),
    saving: readonly(saving),
    deleting: readonly(deleting),
    error: readonly(error),
    pages: readonly(pages),
    currentPage: readonly(currentPage),
    templates: readonly(templates),
    pagination: readonly(pagination),

    // Computed
    hasPages,
    publishedPages,
    draftPages,

    // Actions
    loadPages,
    loadPage,
    loadPageBySlug,
    createPage,
    updatePage,
    deletePage,
    publishPage,
    archivePage,
    duplicatePage,
    loadTemplates,
    searchPages,
    clearState,
  };
}
