import type {
  CreatePageRequest,
  Page,
  PageListFilter,
  PageTemplate,
  PaginatedResponse,
  UpdatePageRequest,
} from '@/types/domain';
import type { ApiResponse } from '@/types/api';

// Import mock data
import pagesData from '@/assets/data/pages.json';

/**
 * Mock Page Service - Provides page data during prototype phase
 *
 * This service simulates backend API calls using local JSON data.
 * In production, this would be replaced by actual HTTP calls.
 */
export class PageMockService {
  private pages: Page[] = [...pagesData] as Page[];
  private nextId = this.pages.length + 1;

  /**
   * Get all pages with optional filtering and pagination
   */
  async getAll(
    page = 1,
    pageSize = 10,
    filters?: PageListFilter
  ): Promise<ApiResponse<PaginatedResponse<Page>>> {
    await this.simulateDelay();

    let filteredPages = [...this.pages];

    // Apply filters
    if (filters?.status) {
      filteredPages = filteredPages.filter(p => p.status === filters.status);
    }

    if (filters?.category) {
      filteredPages = filteredPages.filter(p => p.category === filters.category);
    }

    if (filters?.createdBy) {
      filteredPages = filteredPages.filter(p => p.createdBy === filters.createdBy);
    }

    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredPages = filteredPages.filter(
        p =>
          p.name.toLowerCase().includes(searchTerm) ||
          p.description?.toLowerCase().includes(searchTerm) ||
          p.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    if (filters?.tags?.length) {
      filteredPages = filteredPages.filter(p => p.tags?.some(tag => filters.tags!.includes(tag)));
    }

    // Sort by updatedAt desc
    filteredPages.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    // Apply pagination
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filteredPages.slice(startIndex, endIndex);

    return {
      success: true,
      data: {
        data: paginatedData,
        pagination: {
          page,
          pageSize,
          total: filteredPages.length,
          totalPages: Math.ceil(filteredPages.length / pageSize),
        },
      },
    };
  }

  /**
   * Get page by ID
   */
  async getById(id: string): Promise<ApiResponse<Page>> {
    await this.simulateDelay();

    const page = this.pages.find(p => p.id === id);

    if (!page) {
      return {
        success: false,
        error: { message: 'Page not found', code: 'NOT_FOUND' },
      };
    }

    return {
      success: true,
      data: page,
    };
  }

  /**
   * Get page by slug
   */
  async getBySlug(slug: string): Promise<ApiResponse<Page>> {
    await this.simulateDelay();

    const page = this.pages.find(p => p.slug === slug);

    if (!page) {
      return {
        success: false,
        error: { message: 'Page not found', code: 'NOT_FOUND' },
      };
    }

    return {
      success: true,
      data: page,
    };
  }

  /**
   * Create new page
   */
  async create(request: CreatePageRequest): Promise<ApiResponse<Page>> {
    await this.simulateDelay();

    // Check for duplicate slug
    if (request.slug && this.pages.some(p => p.slug === request.slug)) {
      return {
        success: false,
        error: { message: 'A page with this slug already exists', code: 'DUPLICATE_SLUG' },
      };
    }

    const now = new Date().toISOString();
    const newPage: Page = {
      id: `page-${this.nextId++}`,
      name: request.name,
      description: request.description,
      slug: request.slug || this.generateSlug(request.name),
      layout: request.layout,
      status: request.status || 'draft',
      category: request.category,
      tags: request.tags || [],
      createdAt: now,
      updatedAt: now,
      createdBy: 'current-user', // In real app, get from auth context
      updatedBy: 'current-user',
      meta: request.meta,
    };

    this.pages.push(newPage);

    return {
      success: true,
      data: newPage,
    };
  }

  /**
   * Update existing page
   */
  async update(id: string, request: Partial<UpdatePageRequest>): Promise<ApiResponse<Page>> {
    await this.simulateDelay();

    const pageIndex = this.pages.findIndex(p => p.id === id);

    if (pageIndex === -1) {
      return {
        success: false,
        error: { message: 'Page not found', code: 'NOT_FOUND' },
      };
    }

    // Check for duplicate slug (if slug is being changed)
    if (request.slug && request.slug !== this.pages[pageIndex].slug) {
      if (this.pages.some(p => p.slug === request.slug && p.id !== id)) {
        return {
          success: false,
          error: { message: 'A page with this slug already exists', code: 'DUPLICATE_SLUG' },
        };
      }
    }

    const updatedPage: Page = {
      ...this.pages[pageIndex],
      ...request,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
      updatedBy: 'current-user',
    };

    this.pages[pageIndex] = updatedPage;

    return {
      success: true,
      data: updatedPage,
    };
  }

  /**
   * Delete page
   */
  async delete(id: string): Promise<ApiResponse<boolean>> {
    await this.simulateDelay();

    const pageIndex = this.pages.findIndex(p => p.id === id);

    if (pageIndex === -1) {
      return {
        success: false,
        error: { message: 'Page not found', code: 'NOT_FOUND' },
      };
    }

    this.pages.splice(pageIndex, 1);

    return {
      success: true,
      data: true,
    };
  }

  /**
   * Publish page
   */
  async publish(id: string): Promise<ApiResponse<Page>> {
    return this.update(id, { status: 'published' });
  }

  /**
   * Archive page
   */
  async archive(id: string): Promise<ApiResponse<Page>> {
    return this.update(id, { status: 'archived' });
  }

  /**
   * Get page templates (mock data)
   */
  async getTemplates(): Promise<ApiResponse<PageTemplate[]>> {
    await this.simulateDelay();

    const templates: PageTemplate[] = [
      {
        id: 'template-1',
        name: 'Landing Page',
        description: 'A modern landing page with hero section and features',
        category: 'landing',
        thumbnail: '/templates/landing-page.png',
        tags: ['marketing', 'hero', 'features'],
        layout: {
          version: '1.0',
          gridSize: 20,
          snapToGrid: true,
          components: [
            {
              id: 'hero-button',
              storyId: 'Button--Primary',
              componentName: 'Button',
              variationName: 'Primary',
              position: { x: 100, y: 100 },
              args: { children: 'Get Started', size: 'lg' },
            },
          ],
        },
      },
      {
        id: 'template-2',
        name: 'Dashboard',
        description: 'Analytics dashboard with charts and widgets',
        category: 'dashboard',
        thumbnail: '/templates/dashboard.png',
        tags: ['analytics', 'charts', 'widgets'],
        layout: {
          version: '1.0',
          gridSize: 20,
          snapToGrid: true,
          components: [],
        },
      },
    ];

    return {
      success: true,
      data: templates,
    };
  }

  /**
   * Get page statistics
   */
  async getStats(): Promise<
    ApiResponse<{
      total: number;
      published: number;
      draft: number;
      archived: number;
      byCategory: Record<string, number>;
    }>
  > {
    await this.simulateDelay();

    const stats = {
      total: this.pages.length,
      published: this.pages.filter(p => p.status === 'published').length,
      draft: this.pages.filter(p => p.status === 'draft').length,
      archived: this.pages.filter(p => p.status === 'archived').length,
      byCategory: {} as Record<string, number>,
    };

    // Count by category
    this.pages.forEach(page => {
      if (page.category) {
        stats.byCategory[page.category] = (stats.byCategory[page.category] || 0) + 1;
      }
    });

    return {
      success: true,
      data: stats,
    };
  }

  /**
   * Search pages
   */
  async search(query: string): Promise<ApiResponse<Page[]>> {
    await this.simulateDelay();

    const searchTerm = query.toLowerCase();
    const results = this.pages.filter(
      page =>
        page.name.toLowerCase().includes(searchTerm) ||
        page.description?.toLowerCase().includes(searchTerm) ||
        page.tags?.some(tag => tag.toLowerCase().includes(searchTerm)) ||
        page.layout.components.some(
          comp =>
            comp.componentName.toLowerCase().includes(searchTerm) ||
            JSON.stringify(comp.args).toLowerCase().includes(searchTerm)
        )
    );

    return {
      success: true,
      data: results,
    };
  }

  /**
   * Generate URL-friendly slug
   */
  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  /**
   * Simulate network delay for realistic testing
   */
  private async simulateDelay(ms = 200): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

