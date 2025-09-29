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
  // Visma API fields
  internalId: number;
  id: string; // Customer ID (10001, 10002, etc.)
  name: string; // Customer name
  currencyId: string; // Currency (SEK, EUR, etc.)
  customerClassId: string; // Customer class
  defaultLocation: {
    id: string;
    name: string;
    internalId: number;
    countryId: string;
    taxRegistrationId?: string;
    corporateId?: string;
  };
  addressLine1?: string;
  addressLine2?: string;
  postalCode?: string;
  city?: string;
  country: string;
  status: string; // "A" for Active, etc.
  exportType: string; // "DOMESTIC", "EU", etc.
  email?: string;
  phone?: string;

  // Legacy/compatibility fields
  customerId: string; // Maps to 'id'
  customerName: string; // Maps to 'name'
  customerNumber: string; // Maps to 'id'
  syncedAt?: string;
}

export interface Quote {
  // Basic identifiers
  quoteId: string;
  quoteNumber: string;
  customerId: string;
  syncedAt?: string;

  // Enhanced Visma API fields
  internalId?: number;
  orderNbr: string;
  orderType: string; // "Quote", "Blanket Order", etc.
  customerID: string;
  customerName: string;

  // Financial information
  orderTotal: number;
  currency: string;
  terms?: string; // Payment terms like "Net 30"

  // Dates
  date: string; // Quote date
  requestedOn?: string; // Requested/due date
  validUntil?: string; // Quote expiry date
  lastModifiedDateTime?: string;

  // Business details
  description?: string;
  status: string; // "Active", "Expired", "Rejected", etc.
  priority?: string; // "Low", "High", "Normal"
  salesPerson?: string;
  branch?: string;
  project?: string; // Associated project code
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
  ownerUserId: string;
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
  ownerUserId?: string;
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

// Project and Task entities for dashboard restructuring
export interface Project {
  projectId: string;
  customerId: string;
  quoteId?: string | null;
  projectName: string;
  description?: string | null;
  status: ActivityStatus;
  startDate?: string | null;
  estimatedEndDate?: string | null;
  ownerUserId: string;
  createdAt: string;
  updatedAt: string;
  // Populated relations
  customer?: Customer;
  quote?: Quote | null;
  owner?: ActivityUser;
  tasks?: Task[];
}

export interface Task {
  taskId: string;
  projectId: string;
  activityId?: string | null;
  taskName: string;
  description?: string | null;
  taskType: ActivityType;
  priority: TaskPriority;
  status: ActivityStatus;
  assigneeUserId: string;
  dueDate?: string | null;
  completedDate?: string | null;
  createdAt: string;
  updatedAt: string;
  // Populated relations
  project?: Project;
  assignee?: ActivityUser;
  activity?: Activity | null;
}

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

// Project-Task Kanban board response type
export interface ProjectKanbanData {
  inquiry: Project[];
  quote: Project[];
  delivery: Project[];
  completed: Project[];
}

// Page management types - re-export from page.ts
export type {
  Page,
  PageLayout,
  LayoutComponent,
  ComponentPosition,
  ComponentSize,
  CreatePageRequest,
  UpdatePageRequest,
  PageListFilter,
  PageTemplate,
  PageStatus,
  PageCategory,
  PageCategoryType,
} from './page';
