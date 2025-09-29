# Development Guide for MoxMaster

This guide contains technical rules, reusable patterns and development process
for AI-driven development in the MoxMaster template.

## 🔧 Technical Rules

### Imports and sources

- **Absolute imports**: Always use `@` prefix (not relative paths)
- **Types**: Use types from `src/types/`, never duplicate types
- **UI components**: shadcn/ui from `src/ui/` first, then templates from
  `src/components/templates/`
- **Prototype data**: Read from `src/assets/data/`, migrate to backend endpoints
  later

### Architecture and responsibilities

- **HttpClient**: Transport (timeouts, retries, headers, error handling)
- **BaseService<T>**: Standard CRUD and common logic for domain services
- **Domain services**: in `src/api/services/`, expose business operations
  according to REST
- **Pages**: Thin components in `src/pages/` that use composables and shared/ui
  components
- **Types**: `src/types/` is single source of truth

### UI and design principles

- **Text sizes**: `text-xs` for tables, `text-sm font-medium` for buttons,
  `text-[10px] font-medium text-foreground/80` for labels, `h-8` for inputs
- **Page templates**: Use `ListPage.vue`, `DetailPage.vue`,
  `ComplexDetailPage.vue` as layout references
- **StandardHeader**: All views in `@/pages/` should have `StandardHeader.vue`
  at top
- **Navigation**: Based on `NavigationSidebar.vue` (handled in `App.vue`)
- **Common components**: `Toast`, `ToastContainer`, `LoadingSpinner`,
  `ErrorBoundary` as first choice
- **Tooltips**: Implement immediately with `@/ui/tooltip`
- **Toasts**: Use `useToast` (ToastContainer already mounted in `App.vue`)

### Search and Filter Consistency (Updated December 2024)

**CRITICAL**: Always use the standardized search and filter implementation to maintain consistency across the application.

- **Search Implementation**: Use `ListPage` component's built-in search functionality via `search-placeholder` and `search-query` props
- **Filter System**: Use `ViewControls` component's `filters` prop array instead of custom filter implementations
- **Layout Pattern**: Search appears on the left, filters on the right, all in the same row
- **Styling**: Use semantic CSS classes (`form-xs`) following the project's typography rules
- **State Management**: Handle filter changes through the `@filter-change` event with proper key-value mapping

**Example Implementation**:
```vue
<ListPage
  :search-query="searchQuery"
  search-placeholder="Search items..."
  :filters="filterOptions"
  @update:search-query="searchQuery = $event"
  @filter-change="handleFilterChange"
>
```

**Never**: Create custom search inputs or filter layouts - always use the established patterns.

### Data flow and API connection

- **Prototype**: Read from JSON files
- **Backend integration**: Point `VITE_API_BASE_URL` and verify endpoints
  against `API_CONTRACT.md`
- **Types in sync**: Changes require updating both `src/types/` and
  `API_CONTRACT.md`
- **Filter/search**: Fully working from start, connect UI → `RequestParams` →
  services via `useApiList`

### Secure browser API access (CRITICAL)

All access to `window`, `localStorage`, `document` should be protected:

```ts
// ❌ Bad - can crash on SSR
const value = localStorage.getItem('key');

// ✅ Good
const isBrowser = typeof window !== 'undefined';
const value = isBrowser ? localStorage.getItem('key') : null;

// ✅ Best - via composable
import { useCompanySettings } from '@/composables/useCompanySettings';
const { settings } = useCompanySettings();
```

### Theme colors (MANDATORY)

- Use theme tokens: `bg-primary`, `text-primary-foreground`, `bg-secondary`,
  `bg-accent`
- Buttons: `variant="default"` for primary, `variant="secondary"/"ghost"` for
  secondary
- Avoid hardcoded hex colors

## 🏗️ Reusable Patterns

### 1. Page layout in @/pages/ (MANDATORY)

```vue
<template>
  <StandardHeader title="My page" :breadcrumb="breadcrumbItems" />

  <!-- Use either ListPage.vue for lists -->
  <ListPage :data="items" :loading="loading" />

  <!-- Or DetailPage.vue for details -->
  <DetailPage :main-fields="mainFields" :sidebar-fields="sidebarFields" />
</template>
```

### 2. List + filter/search/sort (MANDATORY)

```vue
<template>
  <ListPage>
    <template #controls>
      <ViewControls
        v-model:search="searchQuery"
        v-model:filters="activeFilters"
        @update:search="handleSearch"
        @update:filters="handleFilters"
      />
    </template>

    <DataTable
      :columns="columns"
      :data="items"
      :loading="loading"
      @sort="handleSort"
    />

    <PaginationControls v-model:page="currentPage" :total="totalItems" />
  </ListPage>
</template>

<script setup lang="ts">
  import { useApiList } from '@/composables/useApi';

  const { data: items, loading } = useApiList(() =>
    customerService.getAll(params)
  );
</script>
```

### 3. CRUD + mutations

```vue
<script setup lang="ts">
  import { useApiMutation } from '@/composables/useApi';
  import { useToast } from '@/composables/useToast';

  const { toast } = useToast();

  const { mutate: createCustomer, loading: creating } = useApiMutation(
    customerService.create,
    {
      onSuccess: () => toast.success('Customer created'),
      onError: () => toast.error('Could not create customer'),
    }
  );

  const { mutate: deleteCustomer } = useApiMutation(customerService.delete, {
    onSuccess: () => toast.success('Customer deleted'),
    confirmMessage: 'Are you sure you want to delete this customer?',
  });
</script>
```

### 4. Forms in DetailPage

```vue
<template>
  <DetailPage :main-fields="mainFields" :sidebar-fields="sidebarFields">
    <!-- For custom layout, use slot but follow rules -->
    <template #main-content>
      <div class="space-y-4">
        <div>
          <Label class="label-xs">Customer name</Label>
          <Input v-model="form.name" class="form-xs" placeholder="Enter name" />
        </div>

        <div>
          <Label class="label-xs">Status</Label>
          <Select v-model="form.status" class="form-xs">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
        </div>
      </div>
    </template>
  </DetailPage>
</template>

<script setup lang="ts">
  // Import shadcn components for forms
  import { Input, Select, Label } from '@/ui';
</script>
```

### 5. API services

```ts
// src/api/services/customer.service.ts
import { BaseService } from './base.service';
import type { Customer, CreateCustomerRequest } from '@/types';

export class CustomerService extends BaseService<Customer> {
  constructor(httpClient: HttpClient) {
    super(httpClient, '/customers');
  }

  // Custom endpoints beyond CRUD
  async getByStatus(status: string): Promise<Customer[]> {
    return this.httpClient.get(`${this.baseUrl}/status/${status}`);
  }
}
```

### 6. Error and loading

```vue
<template>
  <ErrorBoundary>
    <LoadingSpinner v-if="loading" />
    <div v-else-if="error" class="error-state">
      {{ error.message }}
    </div>
    <div v-else>
      <!-- Content -->
    </div>
  </ErrorBoundary>
</template>
```

### 7. Validation

```ts
// src/validation/schemas.ts
import { z } from 'zod';

export const customerSchema = z.object({
  name: z.string().min(1, 'Name required'),
  email: z.string().email('Invalid email address'),
  status: z.enum(['active', 'inactive']),
});

// In component
const { errors, validate } = useValidation(customerSchema);
```

## 🔄 Development Process

### 1. Initialize/update requirements

- Fill in/update `REQUIREMENTS.md` with goals, use cases, data types
- Mark each requirement with unique ID (REQ-###)

### 2. Contract check (API and types)

- Ensure necessary types exist in `src/types/`
- Document endpoints in `API_CONTRACT.md` for new/changed requirements

### 3. Plan

- Add milestones in `PROJECT_PLAN.md`
- Break down into tasks in `TASKS.md` with connection to requirement ID

### 4. Implement

- Create/update services according to `BaseService<T>` pattern
- Use composables for data flow and status
- Build UI with shadcn/ui + shared components
- Follow form rules: shadcn components with `form-xs`/`label-xs`

### 5. Verify

- Build and run lint
- Validate UI manually and with tests
- Design parity check against shared templates
- Confirm endpoints according to `API_CONTRACT.md`

### 6. Document and deliver

- Update `REQUIREMENTS.md` on changes
- Check off tasks in `TASKS.md`
- Update `SUMMARY.md`, `DECISIONS.md`, `TRACEABILITY.md`

## ✅ Deliverables per iteration (AI checklist)

1. **Requirements**: Update `REQUIREMENTS.md` with new/changed requirements
2. **Contracts**: Update `API_CONTRACT.md` if endpoints are affected
3. **Code**: Implement according to service layer and types
4. **Plan**: Update `PROJECT_PLAN.md` if scope changes
5. **Tasks**: Add/update tasks in `TASKS.md` with acceptance criteria

## 🔍 Quality Control

### Design parity checklist

- [ ] Views use shared templates (`ListPage`, `DetailPage`, `ComplexDetailPage`)
- [ ] `StandardHeader.vue` exists at top of all pages
- [ ] Forms use shadcn components with `form-xs`/`label-xs`
- [ ] No raw `<input>` elements in pages
- [ ] Filter/search works fully from start
- [ ] Toasts used for feedback
- [ ] Tooltips exist on buttons and help fields
- [ ] Browser API only via composables with guards

### Acceptance criteria (standard)

- [ ] Function executes without errors according to `API_CONTRACT.md`
- [ ] UI matches shared template and design rules
- [ ] Lint and build pass without warnings
- [ ] Design parity verified against templates

### Browser API security

- [ ] All `localStorage`/`window` calls via composables
- [ ] Guards: `typeof window !== 'undefined'` before use
- [ ] Computed values in templates, not direct function calls
- [ ] Defaults from `src/assets/data/` when needed

## 📋 Code Quality

- **Clean Code**: Avoid `any`, use explicit types for public APIs
- **DRY**: Extract common logic to composables/utils
- **Single Responsibility**: One function = one task
- **Lint**: Follow `eslint.config.js` without warnings
- **TypeScript**: Strict mode enabled

---

_For project overview and quick start, see `README.md`_
