// Vue-specific imports for types
import type { Component } from 'vue';

// UI Component interfaces

export interface UIBreadcrumbItem {
  label: string;
  href?: string;
  to?: string | { name: string; params?: Record<string, unknown> };
  icon?: string | Component;
  isCurrentPage?: boolean;
}

export interface UINavigationItem {
  label: string;
  path?: string;
  icon?: string | Component;
  children?: UINavigationItem[];
  badge?: string | number;
  external?: boolean;
}

export interface LoadingState {
  isLoading: boolean;
  error?: string | null;
  data?: unknown;
}

export interface UIFilterOption {
  key?: string;
  label: string;
  value?: string | number | boolean | Date;
  options?: Array<{ value: string | number | boolean; label: string }>;
  isSimple?: boolean;
}

// Toast and Notification types
export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'confirm';
export type ToastVariant = 'default' | 'destructive' | 'success' | 'warning';
export type ToastPosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'top-center'
  | 'bottom-center';

export interface ToastAction {
  label: string;
  action: () => void;
  style?: 'primary' | 'secondary' | 'destructive';
  variant?: 'default' | 'outline' | 'ghost';
}

export interface ToastData {
  id: string;
  title: string;
  description?: string;
  message?: string;
  variant?: ToastVariant;
  type?: ToastType;
  timestamp: number;
  read: boolean;
  duration?: number;
  persistent?: boolean;
  actions?: ToastAction[];
  position?: ToastPosition;
  icon?: string;
  closable?: boolean;
}

export interface ToastOptions {
  title: string;
  message?: string;
  description?: string;
  type?: ToastType;
  variant?: ToastVariant;
  duration?: number;
  persistent?: boolean;
  actions?: ToastAction[];
  position?: ToastPosition;
  icon?: string;
  closable?: boolean;
}

export interface ToastConfig {
  position?: ToastPosition;
  duration?: number;
  maxToasts?: number;
  pauseOnHover?: boolean;
  closeOnClick?: boolean;
  showProgressBar?: boolean;
  newestOnTop?: boolean;
  preventDuplicates?: boolean;
  icons?: {
    success?: string;
    error?: string;
    warning?: string;
    info?: string;
    confirm?: string;
  };
}

export interface Notification extends ToastData {
  confirm?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: 'default' | 'destructive' | 'secondary' | 'outline';
}

export interface NotificationOptions {
  title: string;
  message?: string;
  description?: string;
  type?: 'success' | 'error' | 'warning' | 'info' | 'confirm';
  duration?: number;
  persistent?: boolean;
  actions?: NotificationAction[];
}

export interface NotificationAction {
  label: string;
  action: () => void;
  style?: 'primary' | 'secondary' | 'destructive';
}

/**
 * Represents an item in a dual list selector component
 * @since 1.0.0
 */
export interface DualListItem {
  id: string;
  label: string;
  description?: string;
  category?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Category icon mapping for dual list selector components
 * Maps category names to Vue components or icon strings
 * @since 1.0.0
 */
export type DualListCategoryIcons = Record<string, Component | string>;

/**
 * Props interface for DualListSelector component
 * @since 1.0.0
 */
export interface DualListSelectorProps {
  availableItems: DualListItem[];
  selectedItems: DualListItem[];
  availableTitle?: string;
  selectedTitle?: string;
  categoryIcons?: DualListCategoryIcons;
  readonly?: boolean;
}
