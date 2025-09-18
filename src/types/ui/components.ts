// Button variant types
export type ButtonVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';

// Acceptable value types for form controls
export type AcceptableValue = string | number | boolean | bigint | null;

export interface Field {
  key: string;
  label: string;
  type?: 'text' | 'date' | 'number' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox';
  value: string | number | boolean | null | undefined;
  options?: Array<{ label: string; value: string | number | boolean }>;
  readonly?: boolean;
  required?: boolean;
}

export interface Tab {
  id: string;
  label: string;
  icon?: unknown;
  content: Field[];
}

export interface SubTable {
  title: string;
  headers: string[];
  data: Array<Record<string, unknown>>;
  actions?: Array<{
    label: string;
    onClick: (item: Record<string, unknown>) => void;
    variant?: 'primary' | 'secondary' | 'destructive';
  }>;
}

export interface ComponentBreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export interface ActionButton {
  label: string;
  onClick: () => void;
  variant?: ButtonVariant;
  icon?: unknown;
  disabled?: boolean;
  class?: string;
}

export interface SimpleFilterOption {
  key?: string;
  label: string;
  value: AcceptableValue;
  count?: number;
}

export interface Filter {
  key: string;
  label: string;
  type: 'select' | 'multiselect' | 'date' | 'daterange' | 'text';
  options?: SimpleFilterOption[];
  value: AcceptableValue | Date | Array<AcceptableValue | Date>;
  modelValue?: AcceptableValue | Date | Array<AcceptableValue | Date>;
  onChange?: (value: unknown) => void;
  placeholder?: string;
}

export interface FilterConfig {
  key: string;
  label: string;
  type: 'text' | 'select' | 'date' | 'daterange';
  options?: Array<{ label: string; value: AcceptableValue }>;
  placeholder?: string;
  multiple?: boolean;
}

export interface Stat {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  variant?: string;
  color?: string;
}

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
  data?: Record<string, unknown>;
}

export interface SpacingVariable {
  name: string;
  value: string;
  description?: string;
}

// Component Props interfaces
export interface ListPageProps {
  title: string;
  breadcrumbs?: ComponentBreadcrumbItem[];
  stats?: Stat[];
  actionButtons?: ActionButton[];
  filters?: Filter[];
  showViewControls?: boolean;
  tableColumns: Array<{ key: string; label: string; sortable?: boolean }>;
  tableData: Array<Record<string, unknown>>;
  loading?: boolean;
  error?: string | null;
  onRowClick?: (row: Record<string, unknown>) => void;
  onFilter?: (filters: Record<string, unknown>) => void;
  onSort?: (column: string, order: 'asc' | 'desc') => void;
}

export interface DetailPageProps {
  title: string;
  breadcrumbs?: ComponentBreadcrumbItem[];
  stats?: Stat[];
  fields: Field[];
  loading?: boolean;
  error?: string | null;
  onSave?: () => void;
  onCancel?: () => void;
  showEditMode?: boolean;
}

export interface ViewControlsProps {
  actionButtons?: ActionButton[];
  filters?: Filter[];
  showFilters?: boolean;
  onFilterChange?: (filters: Record<string, unknown>) => void;
}

export interface DataTableProps {
  columns: Array<{
    key: string;
    label: string;
    sortable?: boolean;
    class?: string;
    format?: (value: unknown) => string;
    render?: (value: unknown, item: Record<string, unknown>) => unknown;
  }>;
  data: Array<Record<string, unknown>>;
  loading?: boolean;
  error?: string | null;
  selectable?: boolean;
  selectedItems?: Array<Record<string, unknown>>;
  onRowClick?: (row: Record<string, unknown>) => void;
  onSelectionChange?: (selectedItems: Array<Record<string, unknown>>) => void;
  onSort?: (column: string, order: 'asc' | 'desc') => void;
}

export interface ComplexDetailPageProps {
  title: string;
  breadcrumbs?: ComponentBreadcrumbItem[];
  stats?: Stat[];
  tabs?: Tab[];
  fields?: Field[];
  subTables?: SubTable[];
  loading?: boolean;
  error?: string | null;
  onSave?: () => void;
  onCancel?: () => void;
  showEditMode?: boolean;
}

export interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  pageSizes?: number[];
  showPageSizeSelector?: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}
