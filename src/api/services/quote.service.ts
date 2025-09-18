import { BaseService } from './base.service';
import type { HttpClient } from '../client/http-client';
import type { PaginatedResponse, Quote, SyncResponse } from '@/types/domain';
import type { ApiResponse, QueryParams } from '@/types/api';

export class QuoteService extends BaseService<Quote> {
  constructor(httpClient: HttpClient) {
    super(httpClient, '/quotes');
  }

  /**
   * Get quotes with pagination and filtering
   */
  async getQuotes(params?: {
    customerId?: string;
    page?: number;
    pageSize?: number;
    search?: string;
    sort?: string;
    order?: 'asc' | 'desc';
  }): Promise<ApiResponse<PaginatedResponse<Quote>>> {
    const queryParams: QueryParams = {};

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams[key] = String(value);
        }
      });
    }

    return this.httpClient.get<PaginatedResponse<Quote>>(this.endpoint, queryParams);
  }

  /**
   * Get quotes by customer
   */
  async getQuotesByCustomer(customerId: string): Promise<ApiResponse<Quote[]>> {
    const queryParams: QueryParams = { customerId };
    return this.httpClient.get<Quote[]>(this.endpoint, queryParams);
  }

  /**
   * Search quotes by quote number
   */
  async searchQuotes(query: string): Promise<ApiResponse<Quote[]>> {
    const queryParams: QueryParams = { search: query };
    return this.httpClient.get<Quote[]>(this.endpoint, queryParams);
  }

  /**
   * Get quote by Visma quote number
   */
  async getByQuoteNumber(quoteNumber: string): Promise<ApiResponse<Quote | null>> {
    const queryParams: QueryParams = { quoteNumber };
    const response = await this.httpClient.get<Quote[]>(this.endpoint, queryParams);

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
   * Sync quotes from Visma.net
   */
  async syncFromVisma(): Promise<ApiResponse<SyncResponse>> {
    return this.get<SyncResponse>('/sync');
  }

  /**
   * Check sync status
   */
  async getSyncStatus(): Promise<ApiResponse<{ lastSync: string; totalQuotes: number }>> {
    return this.get<{ lastSync: string; totalQuotes: number }>('/sync/status');
  }

  /**
   * Get quotes for a specific customer with search
   */
  async getCustomerQuotesWithSearch(
    customerId: string,
    search?: string
  ): Promise<ApiResponse<Quote[]>> {
    const queryParams: QueryParams = {
      customerId,
      ...(search && { search }),
    };
    return this.httpClient.get<Quote[]>(this.endpoint, queryParams);
  }
}
