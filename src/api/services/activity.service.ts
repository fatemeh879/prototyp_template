import { BaseService } from './base.service';
import type { HttpClient } from '../client/http-client';
import type {
  Activity,
  CreateActivityRequest,
  KanbanData,
  PaginatedResponse,
  UpdateActivityRequest,
} from '@/types/domain';
import type { ApiResponse, QueryParams } from '@/types/api';

export class ActivityService extends BaseService<Activity> {
  constructor(httpClient: HttpClient) {
    super(httpClient, '/activities');
  }

  /**
   * Get activities for Kanban board
   */
  async getKanbanData(params?: {
    ownerUserId?: string;
    search?: string;
  }): Promise<ApiResponse<KanbanData>> {
    const queryParams: QueryParams = {
      ...(params?.ownerUserId && { ownerUserId: params.ownerUserId }),
      ...(params?.search && { search: params.search }),
    };

    return this.get<KanbanData>('/kanban', queryParams);
  }

  /**
   * Get activities for task lists (today/week)
   */
  async getTaskList(params: {
    period: 'today' | 'week';
    ownerUserId?: string;
    all?: boolean;
  }): Promise<ApiResponse<Activity[]>> {
    const queryParams: QueryParams = {
      period: params.period,
      ...(params.ownerUserId && { ownerUserId: params.ownerUserId }),
      ...(params.all !== undefined && { all: String(params.all) }),
    };

    return this.get<Activity[]>('/tasks', queryParams);
  }

  /**
   * Update activity status (for Kanban drag-and-drop)
   */
  async updateStatus(
    activityId: string,
    status: 'inquiry' | 'quote' | 'delivery' | 'completed'
  ): Promise<ApiResponse<Activity>> {
    return this.put<Activity>(`/${activityId}/status`, { status });
  }

  /**
   * Create a new activity
   */
  async createActivity(data: CreateActivityRequest): Promise<ApiResponse<Activity>> {
    return this.create(data);
  }

  /**
   * Update an existing activity
   */
  async updateActivity(id: string, data: UpdateActivityRequest): Promise<ApiResponse<Activity>> {
    return this.update(id, data);
  }

  /**
   * Get activities with advanced filtering
   */
  async getActivitiesWithFilters(params: {
    page?: number;
    pageSize?: number;
    search?: string;
    customerId?: string;
    quoteId?: string;
    status?: string;
    activityType?: string;
    ownerUserId?: string;
    dateFrom?: string;
    dateTo?: string;
    followUpDateFrom?: string;
    followUpDateTo?: string;
    sort?: string;
    order?: 'asc' | 'desc';
  }): Promise<ApiResponse<PaginatedResponse<Activity>>> {
    const queryParams: QueryParams = {};

    // Add all non-undefined parameters
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams[key] = String(value);
      }
    });

    return this.httpClient.get<PaginatedResponse<Activity>>(this.endpoint, queryParams);
  }

  /**
   * Get activities by customer
   */
  async getActivitiesByCustomer(customerId: string): Promise<ApiResponse<Activity[]>> {
    const queryParams: QueryParams = { customerId };
    return this.httpClient.get<Activity[]>(this.endpoint, queryParams);
  }

  /**
   * Get activities by quote
   */
  async getActivitiesByQuote(quoteId: string): Promise<ApiResponse<Activity[]>> {
    const queryParams: QueryParams = { quoteId };
    return this.httpClient.get<Activity[]>(this.endpoint, queryParams);
  }

  /**
   * Get overdue activities
   */
  async getOverdueActivities(ownerUserId?: string): Promise<ApiResponse<Activity[]>> {
    const queryParams: QueryParams = {
      overdue: 'true',
      ...(ownerUserId && { ownerUserId }),
    };
    return this.httpClient.get<Activity[]>(this.endpoint, queryParams);
  }
}
