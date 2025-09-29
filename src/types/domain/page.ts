/**
 * Page and Layout Management Types
 *
 * These types define the structure for saving, loading, and managing
 * pages created with the PageBuilder component.
 */

import type { EntityPermissions } from '../shared/common';

// Component position and layout information
export interface ComponentPosition {
  x: number;
  y: number;
}

export interface ComponentSize {
  width?: number;
  height?: number;
}

// Individual component instance in a layout
export interface LayoutComponent {
  id: string;
  storyId: string; // Reference to the Storybook component story
  componentName: string; // e.g., "Button", "Card", etc.
  variationName: string; // e.g., "Primary", "Secondary", etc.
  position: ComponentPosition;
  size?: ComponentSize;
  args: Record<string, unknown>; // Component props/arguments
  zIndex?: number;
  locked?: boolean; // Prevent editing/moving
}

// Page layout configuration
export interface PageLayout {
  version: string; // Layout format version for migration
  gridSize: number;
  snapToGrid: boolean;
  components: LayoutComponent[];
  metadata?: {
    canvasSize?: { width: number; height: number };
    backgroundColor?: string;
    [key: string]: unknown;
  };
}

// Saved page entity
export interface Page {
  id: string;
  name: string;
  description?: string;
  slug: string; // URL-friendly identifier
  layout: PageLayout;
  status: 'draft' | 'published' | 'archived';
  category?: string; // e.g., "landing", "dashboard", "form"
  tags?: string[];
  permissions?: EntityPermissions;

  // Metadata
  createdAt: string;
  updatedAt: string;
  createdBy: string; // User ID
  updatedBy: string; // User ID

  // SEO and metadata (if pages are public-facing)
  meta?: {
    title?: string;
    description?: string;
    keywords?: string[];
    ogImage?: string;
  };
}

// Request/Response types for API
export interface CreatePageRequest {
  name: string;
  description?: string;
  slug?: string; // Auto-generated if not provided
  layout: PageLayout;
  status?: 'draft' | 'published';
  category?: string;
  tags?: string[];
  meta?: Page['meta'];
}

export interface UpdatePageRequest extends Partial<CreatePageRequest> {
  id: string;
}

export interface PageListFilter {
  status?: 'draft' | 'published' | 'archived';
  category?: string;
  tags?: string[];
  createdBy?: string;
  search?: string; // Search in name, description
}

// Page template for quick creation
export interface PageTemplate {
  id: string;
  name: string;
  description: string;
  thumbnail?: string;
  category: string;
  layout: PageLayout;
  tags: string[];
}

// Export types for component usage
export type PageStatus = Page['status'];
export type PageCategory = string;

// Validation schemas (for use with zod or similar)
export interface PageValidationRules {
  name: {
    minLength: number;
    maxLength: number;
    required: boolean;
  };
  slug: {
    pattern: RegExp;
    maxLength: number;
  };
  description: {
    maxLength: number;
  };
}

export const PAGE_VALIDATION_RULES: PageValidationRules = {
  name: {
    minLength: 1,
    maxLength: 100,
    required: true,
  },
  slug: {
    pattern: /^[a-z0-9-]+$/,
    maxLength: 50,
  },
  description: {
    maxLength: 500,
  },
};

// Common page categories
export const PAGE_CATEGORIES = [
  'landing',
  'dashboard',
  'form',
  'list',
  'detail',
  'settings',
  'admin',
  'marketing',
  'help',
  'other',
] as const;

export type PageCategoryType = (typeof PAGE_CATEGORIES)[number];

