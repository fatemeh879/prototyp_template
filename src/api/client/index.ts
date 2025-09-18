import type {
  ApiConfig,
  ApiError,
  ApiPaginationParams,
  ApiRequestOptions,
  ApiResponse,
  CrudService,
  FilterParams,
  HttpMethod,
  PaginatedResponse,
  QueryParams,
  RequestParams,
} from '@/types/api';

// Export HTTP client
export { HttpClient } from '@/api/client/http-client';

// Export types
export type {
  CrudService,
  ApiResponse,
  PaginatedResponse,
  RequestParams,
  ApiError,
  ApiConfig,
  ApiRequestOptions,
  HttpMethod,
  QueryParams,
  FilterParams,
  ApiPaginationParams as PaginationParams,
};
