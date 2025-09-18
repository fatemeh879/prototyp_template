/**
 * UI Module - User interface and presentation layer types
 *
 * This module contains all UI-related types including component props,
 * navigation interfaces, table configurations, and widget definitions.
 */

// Core UI component interfaces
export * from './ui';

// Navigation and routing types
export * from './navigation';

// Table and data grid types
export * from './table';

// Dashboard widgets and visualizations
export * from './widgets';

// Component-specific prop interfaces and shared types
// Note: components.ts will be the primary source for component interfaces
export * from './components';

// Shared component interfaces with 'Shared' prefix to avoid collisions
export * from './shared-components';

// Type aliases for backward compatibility with component imports
export type {
  ActionButton as ComponentActionButton,
  Stat as ComponentStat,
  Field as ComponentField,
  Stat as StatItem,
  SubTable as ComponentSubTable,
  Filter as ComponentFilter,
} from './components';

export type { UIBreadcrumbItem as BreadcrumbItem, UIFilterOption as FilterOption } from './ui';
