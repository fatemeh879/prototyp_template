import { BaseService } from './base.service';
import type { HttpClient } from '../client/http-client';
import type { Customer, PaginatedResponse, SyncResponse } from '@/types/domain';
import type { ApiResponse, QueryParams } from '@/types/api';

export class CustomerService extends BaseService<Customer> {
  constructor(httpClient: HttpClient) {
    super(httpClient, '/customers');
  }

  /**
   * Get customers with pagination and search
   */
  async getCustomers(params?: {
    page?: number;
    pageSize?: number;
    search?: string;
    sort?: string;
    order?: 'asc' | 'desc';
  }): Promise<ApiResponse<PaginatedResponse<Customer>>> {
    const queryParams: QueryParams = {};

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams[key] = String(value);
        }
      });
    }

    return this.httpClient.get<PaginatedResponse<Customer>>(this.endpoint, queryParams);
  }

  /**
   * Search customers by name or number
   */
  async searchCustomers(query: string): Promise<ApiResponse<Customer[]>> {
    const queryParams: QueryParams = { search: query };
    return this.httpClient.get<Customer[]>(this.endpoint, queryParams);
  }

  /**
   * Sync customers from Visma.net
   */
  async syncFromVisma(): Promise<ApiResponse<SyncResponse>> {
    return this.get<SyncResponse>('/sync');
  }

  /**
   * Get customer by Visma customer number
   */
  async getByCustomerNumber(customerNumber: string): Promise<ApiResponse<Customer | null>> {
    const queryParams: QueryParams = { customerNumber };
    const response = await this.httpClient.get<Customer[]>(this.endpoint, queryParams);

    if (response.success && response.data && response.data.length > 0) {
      return {
        ...response,
        data: response.data[0],
      };
    }

    return {
      ...response,
      data: null,
    };
  }

  /**
   * Check sync status
   */
  async getSyncStatus(): Promise<ApiResponse<{ lastSync: string; totalCustomers: number }>> {
    return this.get<{ lastSync: string; totalCustomers: number }>('/sync/status');
  }
}
