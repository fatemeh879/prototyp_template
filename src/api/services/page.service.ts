import { BaseService } from './base.service';
import type {
  CreatePageRequest,
  Page,
  PageListFilter,
  PageTemplate,
  PaginatedResponse,
  UpdatePageRequest,
} from '@/types/domain';
import type { HttpClient } from '../client/http-client';
import type { ApiResponse } from '@/types/api';

/**
 * Page Service - Manages page CRUD operations and templates
 *
 * Handles saving, loading, and managing pages created with the PageBuilder.
 * During prototype phase, data is served from pages.json mock data.
 */
export class PageService extends BaseService<Page> {
  constructor(httpClient: HttpClient) {
    super(httpClient, '/pages');
  }

  /**
   * Get all pages with optional filtering
   */
  async getPages(filters?: PageListFilter): Promise<ApiResponse<PaginatedResponse<Page>>> {
    const params = new URLSearchParams();

    if (filters?.status) params.append('status', filters.status);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.createdBy) params.append('createdBy', filters.createdBy);
    if (filters?.tags?.length) {
      filters.tags.forEach(tag => params.append('tags', tag));
    }

    const queryString = params.toString();
    const url = queryString ? `${this.baseUrl}?${queryString}` : this.baseUrl;

    return this.httpClient.get<PaginatedResponse<Page>>(url);
  }

  /**
   * Get a page by slug (URL-friendly identifier)
   */
  async getPageBySlug(slug: string): Promise<ApiResponse<Page>> {
    return this.httpClient.get<Page>(`${this.baseUrl}/slug/${slug}`);
  }

  /**
   * Create a new page
   */
  async createPage(request: CreatePageRequest): Promise<ApiResponse<Page>> {
    // Auto-generate slug if not provided
    if (!request.slug && request.name) {
      request.slug = this.generateSlug(request.name);
    }

    return this.httpClient.post<Page>(this.baseUrl, request);
  }

  /**
   * Update an existing page
   */
  async updatePage(request: UpdatePageRequest): Promise<ApiResponse<Page>> {
    const { id, ...updateData } = request;
    return this.httpClient.put<Page>(`${this.baseUrl}/${id}`, updateData);
  }

  /**
   * Duplicate a page with a new name
   */
  async duplicatePage(id: string, newName: string): Promise<ApiResponse<Page>> {
    const response = await this.httpClient.get<Page>(`${this.baseUrl}/${id}`);

    if (!response.success || !response.data) {
      return response;
    }

    const originalPage = response.data;
    const duplicateRequest: CreatePageRequest = {
      name: newName,
      description: `Copy of ${originalPage.name}`,
      slug: this.generateSlug(newName),
      layout: { ...originalPage.layout }, // Deep copy the layout
      status: 'draft', // New pages start as draft
      category: originalPage.category,
      tags: [...(originalPage.tags || [])],
      meta: originalPage.meta ? { ...originalPage.meta } : undefined,
    };

    return this.createPage(duplicateRequest);
  }

  /**
   * Publish a page (change status to published)
   */
  async publishPage(id: string): Promise<ApiResponse<Page>> {
    return this.httpClient.put<Page>(`${this.baseUrl}/${id}/publish`, {});
  }

  /**
   * Archive a page (change status to archived)
   */
  async archivePage(id: string): Promise<ApiResponse<Page>> {
    return this.httpClient.put<Page>(`${this.baseUrl}/${id}/archive`, {});
  }

  /**
   * Get available page templates
   */
  async getTemplates(): Promise<ApiResponse<PageTemplate[]>> {
    return this.httpClient.get<PageTemplate[]>(`${this.baseUrl}/templates`);
  }

  /**
   * Create a page from a template
   */
  async createFromTemplate(templateId: string, name: string): Promise<ApiResponse<Page>> {
    const templateResponse = await this.httpClient.get<PageTemplate>(
      `${this.baseUrl}/templates/${templateId}`
    );

    if (!templateResponse.success || !templateResponse.data) {
      return templateResponse as ApiResponse<Page>;
    }

    const template = templateResponse.data;
    const createRequest: CreatePageRequest = {
      name,
      description: `Created from ${template.name} template`,
      slug: this.generateSlug(name),
      layout: { ...template.layout },
      status: 'draft',
      category: template.category,
      tags: [...template.tags],
    };

    return this.createPage(createRequest);
  }

  /**
   * Export page as JSON
   */
  async exportPage(id: string): Promise<ApiResponse<{ layout: any; metadata: any }>> {
    return this.httpClient.get<{ layout: any; metadata: any }>(`${this.baseUrl}/${id}/export`);
  }

  /**
   * Import page from JSON
   */
  async importPage(name: string, layoutData: any): Promise<ApiResponse<Page>> {
    const createRequest: CreatePageRequest = {
      name,
      description: 'Imported page',
      slug: this.generateSlug(name),
      layout: layoutData,
      status: 'draft',
    };

    return this.createPage(createRequest);
  }

  /**
   * Get page statistics
   */
  async getPageStats(): Promise<
    ApiResponse<{
      total: number;
      published: number;
      draft: number;
      archived: number;
      byCategory: Record<string, number>;
    }>
  > {
    return this.httpClient.get(`${this.baseUrl}/stats`);
  }

  /**
   * Search pages by content (components, text, etc.)
   */
  async searchPages(query: string): Promise<ApiResponse<Page[]>> {
    return this.httpClient.get<Page[]>(`${this.baseUrl}/search?q=${encodeURIComponent(query)}`);
  }

  /**
   * Generate a URL-friendly slug from a name
   */
  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single
      .replace(/^-|-$/g, ''); // Remove leading/trailing hyphens
  }

  /**
   * Validate page name and slug
   */
  validatePageData(data: CreatePageRequest | UpdatePageRequest): {
    valid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (!data.name || data.name.trim().length < 1) {
      errors.push('Page name is required');
    }

    if (data.name && data.name.length > 100) {
      errors.push('Page name must be less than 100 characters');
    }

    if (data.slug && !/^[a-z0-9-]+$/.test(data.slug)) {
      errors.push('Slug can only contain lowercase letters, numbers, and hyphens');
    }

    if (data.slug && data.slug.length > 50) {
      errors.push('Slug must be less than 50 characters');
    }

    if (data.description && data.description.length > 500) {
      errors.push('Description must be less than 500 characters');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

