/**
 * Domain Module - Core business entities and domain logic
 *
 * This module contains the core business entities, authentication types,
 * enums, and permissions that represent the business domain of the application.
 */

// Core business entities (main User interface)
export type {
  DetailedPermissionGroup,
  LoginAccount,
  User,
  PermissionGroup,
  UserWithPermissionGroup,
  AuthUser,
  Company,
  CompanySettings,
  // Customer Activity & Delivery Tracking entities
  Customer,
  Quote,
  Activity,
  ActivityUser,
  CreateActivityRequest,
  UpdateActivityRequest,
  KanbanData,
  PaginatedResponse,
  SyncResponse,
  // Page management entities
  Page,
  PageLayout,
  LayoutComponent,
  CreatePageRequest,
  UpdatePageRequest,
  PageTemplate,
} from './entities';

// Authentication and user management (excluding deprecated User)
export type { UserExtended, LoginRequest, LoginResponse, PasswordForm, NewUser } from './auth';

// Application-wide enums and constants
export * from './enums';

// Permission and authorization types
export * from './permissions';
