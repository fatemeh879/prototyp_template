// Core business entity interfaces

export interface DetailedPermissionGroup {
  id: number;
  name: string;
  administreraInloggningskonton: boolean;
  hanteraAnvandare: boolean;
  laddaUppOchRedigera: boolean;
  visaOchLaddaNer: boolean;
  lasaPubliceradeNyheter: boolean;
  publiceranyheter: boolean;
  administreraKategorier: boolean;
  redigeraVerksamheter: boolean;
  skapaVerksamheter: boolean;
}

export interface LoginAccount {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  status: 'Aktiv' | 'Inaktiv' | 'Låst';
  lastLogin: string;
  createdAt: string;
  department: string;
  permissionGroup?: DetailedPermissionGroup;
}

/**
 * @deprecated Use Account from './account' for new development
 * This User interface is kept for backward compatibility
 */
export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  permissionID: number;
  role?: string;
  permissionGroup?: DetailedPermissionGroup;
}

export interface PermissionGroup {
  PermissionGroupID: number;
  GroupName: string;
  Description: string;
  Permissions: string[];
  CreatedDate: string;
  UpdatedDate: string;
}

// Enhanced user types with relational data
export interface UserWithPermissionGroup extends User {
  permissionGroup?: DetailedPermissionGroup;
}

// Enhanced auth user type for authentication
export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
  stadsmission?: number;
  permissionGroup?: DetailedPermissionGroup;
}

// Company entity
export interface Company {
  id: number;
  name: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  createdAt: string;
  updatedAt: string;
}

// Company settings entity
export interface CompanySettings {
  id: number;
  companyId: number;
  theme?: string;
  language?: string;
  timezone?: string;
  currency?: string;
  dateFormat?: string;
  timeFormat?: string;
  notifications?: boolean;
  backup?: boolean;
  maintenance?: boolean;
  features?: Record<string, boolean>;
  customFields?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

// Customer Activity & Delivery Tracking System Entities

export interface Customer {
  customerId: string;
  customerName: string;
  customerNumber: string;
  syncedAt?: string;
}

export interface Quote {
  quoteId: string;
  quoteNumber: string;
  customerId: string;
  syncedAt?: string;
}

export interface Activity {
  activityId: string;
  customerId: string;
  quoteId?: string | null;
  activityType: ActivityType;
  title: string;
  description?: string | null;
  date: string;
  followUpDate?: string | null;
  ownerUserId: string;
  status: ActivityStatus;
  createdAt: string;
  updatedAt: string;
  // Populated relations
  customer?: Customer;
  quote?: Quote | null;
  owner?: ActivityUser;
}

// User type specifically for activity tracking (separate from legacy User)
export interface ActivityUser {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
}

// Request/Response types for API
export interface CreateActivityRequest {
  customerId: string;
  quoteId?: string | null;
  activityType: ActivityType;
  title: string;
  description?: string | null;
  date: string;
  followUpDate?: string | null;
  status?: ActivityStatus;
}

export interface UpdateActivityRequest {
  customerId?: string;
  quoteId?: string | null;
  activityType?: ActivityType;
  title?: string;
  description?: string | null;
  date?: string;
  followUpDate?: string | null;
  status?: ActivityStatus;
}

// Kanban board response type
export interface KanbanData {
  inquiry: Activity[];
  quote: Activity[];
  delivery: Activity[];
  completed: Activity[];
}

// Pagination response wrapper
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// Sync response types
export interface SyncResponse {
  synced: number;
  errors: string[];
}
