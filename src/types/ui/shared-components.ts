// Shared component interfaces used across multiple components

export interface SharedStat {
  label: string;
  value: string | number;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  color?: string;
}

export interface SharedActionButton {
  label: string;
  icon?: unknown;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'default';
  class?: string;
}

export interface SharedFilterOption {
  key: string;
  label: string;
  value: string;
}

export interface SharedFilter {
  key: string;
  label: string;
  type?: string;
  value?: string;
  modelValue?: string;
  placeholder?: string;
  options?: SharedFilterOption[];
  onChange?: (value: string) => void;
}

export interface SharedField {
  key: string;
  label: string;
  type?: 'text' | 'date' | 'number' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox';
  value: string | number | boolean | null | undefined;
  options?: Array<{ label: string; value: string | number | boolean }>;
  readonly?: boolean;
  required?: boolean;
}

export interface SharedTab {
  id: string;
  label: string;
  icon?: unknown;
  content: SharedField[];
}

export interface SharedSubTable {
  title: string;
  headers: string[];
  data: Array<Record<string, unknown>>;
  actions?: Array<{
    label: string;
    onClick: (item: Record<string, unknown>) => void;
    variant?: 'primary' | 'secondary' | 'destructive';
  }>;
}

export interface SharedBreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export interface SharedStatItem {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}
