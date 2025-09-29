### Decision Log (ADR-light)

Simple, short decisions for traceability. Create new entries at the top.

#### [ADR-000] Template structure and rules (YYYY-MM-DD)

- Context: Initial template and development rules were set.
- Decision: Use `RULES.md`, `PROCESS.md`, `SUMMARY.md`, `TRACEABILITY.md`,
  `EXAMPLES.md`.
- Consequences: Better onboarding, clear traceability.
- Alternatives: Distribute across more files — judged excessive initially.

#### [ADR-002] Search and Filter Bar Standardization (2024-12-18)

- Context: Multiple components (ActivityList, CustomerList, QuoteList) had inconsistent search and filter implementations. ActivityList had custom search logic with varying styling, while other pages used ListPage's built-in functionality. This caused maintenance overhead and inconsistent user experience.
- Decision: Standardize all search and filter functionality to use ListPage component's built-in ViewControls system. Remove custom search implementations and migrate to the filters prop array pattern. Enforce consistent styling with semantic CSS classes (form-xs) and single-row layout (search left, filters right).
- Consequences: Consistent user experience across all list pages, reduced code duplication, easier maintenance, and better adherence to design system. All future list pages must follow this pattern.
- Alternatives: Continue with mixed implementations — rejected due to maintenance burden and inconsistent UX. Create new shared search component — rejected as ViewControls already provides this functionality.

#### [ADR-XXX] <Title> (YYYY-MM-DD)

#### [ADR-001] Secure handling of company settings and browser API (2025-08-14)

- Context: An error occurred when `localStorage` was read in
  `NavigationSidebar.vue` without guard. Also a new page (`CompanySettings.vue`)
  duplicated input markup and lacked shadcn imports, resulting in inconsistent
  UI.
- Decision: Introduce composable `useCompanySettings` as single source for
  read/write of company settings. All access to browser APIs happens behind
  `typeof window !== 'undefined'` and via composables. Pages based on
  `DetailPage.vue` should reuse standard rendering or import shadcn components
  explicitly and use `form-xs`/`label-xs`.
- Consequences: More stable client, no SSR-related errors, consistent UI.
  Documentation updated in `RULES.md` and contracts in `API_CONTRACT.md`.
- Alternatives: Continue direct calls to `localStorage` in components — rejected
  due to risk and duplicated logic.
- Context:
- Decision:
- Consequences:
- Alternatives:
