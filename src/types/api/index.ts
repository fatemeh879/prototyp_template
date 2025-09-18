/**
 * API Module - API contracts and data transfer objects
 *
 * This module contains all API-related types including request/response models,
 * HTTP client configuration, and service interfaces for communicating with the backend.
 */

// Core API types and interfaces
export type {
  ApiResponse,
  ApiError,
  PaginatedResponse,
  ApiConfig,
  ApiRequestOptions,
  HttpMethod,
  QueryParams,
  RequestParams,
  FilterParams,
  ApiResponseType,
  CrudService,
} from './api';

// API parameter types and configurations (avoiding PaginationParams conflict)
export type {
  ApiRequestParams,
  RelationalParams,
  QueryBuilder,
  WhereClause,
  OrderByClause,
  PaginatedResult,
  SearchParams,
  AggregationParams,
  BulkCreateParams,
  BulkUpdateParams,
  BulkDeleteParams,
  ExportParams,
  ImportParams,
  CacheParams,
  SubscriptionParams,
  ApiContext,
  ApiOperationOptions,
  ApiService,
  BulkOperationResult,
  ImportResult,
  AggregationResult,
} from './api-parameters';

// Use specific name for PaginationParams from api-parameters to avoid conflict
export type { PaginationParams as ApiPaginationParams } from './api-parameters';
