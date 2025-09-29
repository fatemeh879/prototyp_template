# MoxMaster Prototype Template

**MoxMaster** is a prototype tool for rapid frontend development together with
AI models in Cursor. The template lets you build functional prototypes without
backend but with clear API contracts for later integration.

## What is MoxMaster?

- **Prototype tool**: Rapid frontend development with JSON mock data
- **AI-driven**: Designed for AI collaboration via Cursor and similar tools
- **Backend-ready**: Clear API contracts for easy migration to real backend
- **Vue 3 + TypeScript**: Modern stack with Vite, Tailwind CSS and shadcn/ui

## Quick start for users

### 1. Start with your requirements

Open `REQUIREMENTS.md` and describe what you want to build:

- What features are needed?
- Which users should use the system?
- What data should be handled?

### 2. Let AI plan

The AI will:

- Create a project plan in `PROJECT_PLAN.md`
- Break down work in `TASKS.md`
- Define API contracts in `API_CONTRACT.md`

### 3. Iterative development

For each iteration, `SUMMARY.md` is updated so new AI sessions know what has
been done.

## Project structure

```
src/
├── ui/                   # shadcn/ui design system components
├── assets/data/          # JSON mock data for prototype
├── components/
│   ├── templates/        # Reusable page templates
│   ├── common/           # Base components (Toast, Loading, etc.)
│   ├── layout/           # Layout components
│   ├── development/      # Development tools
│   └── features/         # Feature-specific components
│       ├── auth/         # Authentication components
│       ├── dashboard/    # Dashboard widgets & charts
│       ├── projects/     # Project management components
│       ├── users/        # User management components
│       ├── permissions/  # Permission management
│       ├── company/      # Company settings
│       ├── email/        # Email automation & calendar integration
│       └── page-builder/ # Page builder tools
├── pages/                # All pages (always with StandardHeader)
├── api/                  # HTTP client and services
├── types/                # TypeScript types and contracts
├── composables/          # Vue composables
└── router/               # Routing configuration

docs/
├── README.md             # This file - project overview
├── REQUIREMENTS.md       # ⭐ START HERE - your requirements and wishes
├── DEVELOPMENT.md        # Technical rules and development process
├── PROJECT_PLAN.md       # Project plan and milestones
├── TASKS.md              # Concrete tasks
├── API_CONTRACT.md       # API endpoints for backend integration
├── SUMMARY.md            # Ongoing summary for AI continuity
├── DECISIONS.md          # Important decisions and motivations
└── TRACEABILITY.md       # Connection between requirements, code and endpoints
```

## Technical overview

### Build tools

- **Vite** + Vue 3 (Composition API, TypeScript)
- **Tailwind CSS** + shadcn/ui for consistent design
- **Vitest** for unit tests
- **Playwright** for E2E tests

### Data and API

- **Prototype phase**: JSON files in `src/assets/data/`
- **Integration**: HTTP client points to backend via `VITE_API_BASE_URL`
- **Services**: Domain-specific services that follow REST contracts

### Email & Calendar Integration

- **Email Automation**: Send emails directly from tasks using Microsoft Graph API
- **Calendar Integration**: Schedule meetings and calls with automatic calendar events
- **Template System**: Pre-built email templates with variable substitution
- **Outlook Integration**: Native integration with Microsoft Outlook and Teams

### Components and layout

- **Page templates**: `ListPage.vue`, `DetailPage.vue`, `ComplexDetailPage.vue`
  in `src/components/templates/`
- **UI components**: shadcn/ui design system in `src/ui/` for forms, buttons,
  tables
- **Navigation**: `StandardHeader.vue` on all pages + `NavigationSidebar.vue`
- **Feature organization**: Components grouped by business domain in
  `src/components/features/`

## From prototype to backend

1. **Develop locally**: JSON data + mocked endpoints
2. **Define contracts**: API endpoints documented in `API_CONTRACT.md`
3. **Set backend URL**: Configure `VITE_API_BASE_URL`
4. **Validate contracts**: Test that backend follows same endpoints

## Documentation

| File              | Purpose                        | Who updates                |
| ----------------- | ------------------------------ | -------------------------- |
| `REQUIREMENTS.md` | ⭐ Requirements and wishes     | **You start**, AI develops |
| `DEVELOPMENT.md`  | Technical rules and process    | AI + developer             |
| `PROJECT_PLAN.md` | Milestones and goals           | AI based on requirements   |
| `TASKS.md`        | Concrete tasks                 | AI                         |
| `API_CONTRACT.md` | Backend integration            | AI                         |
| `SUMMARY.md`      | Ongoing status                 | AI after each iteration    |
| `DECISIONS.md`    | Important decisions            | AI + developer             |
| `TRACEABILITY.md` | Traceability requirements→code | AI                         |

## Example: Getting started with customer registry

Here's how you could start with a simple customer registry:

### 1. Describe your requirements in `REQUIREMENTS.md`:

```
### 2. Functional requirements
- REQ-101: List customers with columns: Name, City, Status, Last updated
- REQ-102: Show customer details with ability to edit
- REQ-103: Create and delete customers
- REQ-104: Search and filter customers by name and city
```

### 2. AI will:

- Create `Customer` type in `src/types/`
- Create `customers.json` in `src/assets/data/`
- Define `/customers` endpoints in `API_CONTRACT.md`
- Build `CustomerList.vue` and `CustomerDetail.vue`
- Implement search/filter functionality

### 3. Result:

- Working customer registry with mock data
- Clear API contracts for backend developer
- Testable prototype for feedback

## Get started now

1. Open `REQUIREMENTS.md`
2. Describe what you want to build
3. Let AI take over!

_For technical details and development rules, see `DEVELOPMENT.md`_
