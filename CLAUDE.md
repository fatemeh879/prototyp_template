# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with
code in this repository.

## Build and Development Commands

```bash
# Development
yarn dev          # Start Vite development server

# Build
yarn build        # Type check with vue-tsc and build production with Vite

# Quality checks - run these before committing
yarn lint         # Run ESLint
yarn type-check   # Run TypeScript type checking
yarn format:check # Check Prettier formatting
yarn quality      # Run all quality checks (lint, type-check, format)

# Fixes
yarn lint:fix     # Auto-fix ESLint issues
yarn format       # Format code with Prettier
yarn quality:fix  # Fix all quality issues

# Other
yarn preview      # Preview production build
yarn clean        # Remove dist and node_modules
yarn depcheck     # Check for unused dependencies
```

## Architecture Overview

This is a Vue 3 + TypeScript prototype template designed for rapid prototyping
with a clear migration path to backend integration.

### Key Technology Stack

- **Build**: Vite
- **Frontend**: Vue 3 (Composition API), TypeScript
- **UI**: Tailwind CSS + shadcn/ui components
- **State**: Pinia
- **Routing**: Vue Router
- **Data**: JSON files initially, then REST API integration

### Directory Structure

- `src/api/` - API layer with HTTP client and services
  - `client/http-client.ts` - Generic HTTP client with error handling
  - `services/` - Domain-specific services extending BaseService
  - `config/api-config.ts` - Service configuration and exports
- `src/components/` - Component library
  - `ui/` - shadcn/ui component library (Button, Dialog, etc.)
  - `shared/` - Page templates (ListPage, DetailPage, DataTable)
  - `layout/` - Layout components (StandardHeader, NavigationSidebar)
  - `common/` - Common utilities (Toast, LoadingSpinner)
- `src/pages/` - All views/pages (must use StandardHeader)
- `src/types/` - TypeScript type definitions (single source of truth)
- `src/composables/` - Vue composables for shared logic
- `src/assets/data/` - JSON mock data for prototyping
- `docs/` - Project documentation
  - `RULES.md` - Development rules and conventions
  - `API_CONTRACT.md` - API endpoint specifications
  - `REQUIREMENTS.md` - Project requirements

## Critical Development Rules

### Import Conventions

- Use absolute imports with `@/` prefix (configured in tsconfig and vite)
- Never use relative imports

### Component Usage

1. Always use shadcn/ui components from `src/components/ui/`
2. Use shared templates from `src/components/shared/` for pages
3. Every page in `src/pages/` must include `StandardHeader.vue`
4. Use common components (Toast, LoadingSpinner) from `src/components/common/`

### UI Consistency

- Text sizes: `text-xs` for tables, `text-sm font-medium` for buttons
- Form inputs: Always use shadcn/ui components (Input, Select, etc.)
- Input heights: Use `h-8` for compact inputs
- Always implement tooltips immediately using `@/ui/tooltip`
- Use toasts from start via `useToast` composable

### Browser API Access

- Never access `window`, `localStorage`, or `document` directly
- Always check `typeof window !== 'undefined'`
- Use composables (e.g., `useCompanySettings`) instead

### Data Flow

1. During prototype: Read from JSON files in `src/assets/data/`
2. For production: Point to backend via `VITE_API_BASE_URL`
3. Keep `src/types/` in sync with backend schemas
4. Implement filters/search fully from start using `useApiList`

### Type Safety

- Never use `any` type
- Define explicit types for all public APIs
- Use types from `src/types/` as single source of truth

### Code Quality Requirements

- Follow existing code patterns and conventions
- Extract common logic to composables or utilities
- All code must pass ESLint and TypeScript checks
- Follow DRY principle

## Common Development Patterns

### Creating a New List Page

1. Create types in `src/types/`
2. Add JSON mock data in `src/assets/data/`
3. Create service in `src/api/services/` extending BaseService
4. Create page in `src/pages/` using ListPage template
5. Include StandardHeader at top
6. Use DataTable with proper columns configuration
7. Implement search/filters with ViewControls

### Creating a Detail Page

1. Use DetailPage or ComplexDetailPage template
2. Define mainFields and sidebarFields configurations
3. Use shadcn/ui form components for all inputs
4. Implement save/cancel with proper validation

### API Integration

1. Services extend BaseService for standard CRUD operations
2. Use composables (useApi, useApiList, useApiItem) for state management
3. Handle loading, error, and success states consistently
4. Define request/response types in `src/types/`

## Recent Major Fixes

### Search and Filter Bar Consistency (December 2024)

**Issue**: The search and filter functionality exhibited significant inconsistencies across components, causing maintenance challenges and poor user experience.

**Problems Identified**:
- **Inconsistent Styling**: Search bars had varying sizes, spacing, and padding across different pages
- **Multiple Implementations**: Components like `ActivityList` had custom search implementations instead of using the standardized `ListPage` component
- **Layout Issues**: Filters appeared below search bars instead of in the same row
- **Code Duplication**: Redundant search logic across multiple components

**Solutions Implemented**:
- **Unified Architecture**: Refactored all list pages to use `ListPage` component's built-in search functionality
- **ViewControls Integration**: Leveraged the existing `ViewControls` component for consistent search and filter layout
- **Semantic CSS Classes**: Applied proper `form-xs` classes following the project's typography rules
- **Single Row Layout**: Positioned search on the left and filters on the right in the same row

**Why It Took Extended Time**:
1. **Comprehensive Audit**: Required thorough review of all components to identify inconsistencies
2. **Legacy Code Refactoring**: Multiple custom implementations needed careful migration to standardized approach
3. **Integration Complexity**: Ensuring proper filter state management with `ViewControls` component
4. **Testing Across Components**: Extensive validation to prevent regressions and ensure consistent behavior

**Result**: All search and filter functionality now follows consistent patterns, improving maintainability and user experience.

## Important Notes

- This is a prototype template prioritizing rapid development
- All pages must be placed under `src/pages/`
- Follow the patterns in existing pages (UserList, UserDetail, etc.)
- Consult `docs/RULES.md` for detailed development guidelines
- Check `docs/API_CONTRACT.md` when implementing services
- Update `docs/REQUIREMENTS.md` when adding new features
