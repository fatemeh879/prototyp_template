### Requirements Template

Use this template and fill in progressively. Update at each iteration. All
requirements should be marked with unique IDs (REQ-###).

### 0. Summary

- Purpose: <describe the purpose of the project>
- Primary users: <roles/personas>
- Most important goals (3–5 points)

### 1. Business goals

- REQ-001: <goal/benefit>
- REQ-002: <goal/benefit>

### 2. Functional requirements

- REQ-101: <function> — acceptance criteria:
  - [ ] <criterion 1>
  - [ ] <criterion 2>

### 3. Non-functional requirements

- REQ-201: Performance — <goal>
- REQ-202: Accessibility — <goal>

### 4. Data and domain

- Entities: <list> (keep in sync with `src/types/` and `src/assets/data/` during
  prototype)
- Relationships: <brief explanation> (see `src/types/relationships.ts` if
  relevant)

### 5. API needs

- Endpoints connected to requirements (see `API_CONTRACT.md`)

### 6. UI/UX

- Navigation flows and view names
- Component needs (shadcn/ui + shared)
- Form rules: all inputs/selects use shadcn components and classes `form-xs`;
  labels use `label-xs`. No raw `<input>` in pages based on `DetailPage.vue`.

### 7. Risks and assumptions

- Assumptions: <list>
- Risks: <list>

> Examples can be found in the Swedish version of this template. Use them only
> as reference, not as requirements.
