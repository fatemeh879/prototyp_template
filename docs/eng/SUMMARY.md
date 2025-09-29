### System Overview (Living Summary)

Updated at the end of each iteration. Brief, high signal for new AI/user.

#### Status and scope

- Iteration: Enhanced Project-Task Management with Quick Actions
- Scope this iteration: Implemented project-task hierarchy with enhanced UX for task management

#### Important decisions (link to DECISIONS/ADR)

- [x] ARCH-001 Project-Task Hierarchy — Replaced flat activity list with Customer → Project → Task structure
- [x] ROUTE-001 New Routing Structure — Updated routes to support project detail pages and task management
- [x] NAV-001 Navigation Updates — Changed "Activities" to "Projects" in navigation
- [x] UX-001 Quick Task Actions — Added "Add Task" chips to project cards for immediate task creation
- [x] UX-002 Enhanced Dashboard — Implemented Kanban board with filters and task statistics

#### Changes this iteration

- Views (`@/pages/`):
  - ✅ Created `ProjectList.vue` (replaces `ActivityList.vue`)
  - ✅ Created `ProjectDetail.vue` for individual project management
  - ✅ Enhanced `ActivityDashboard.vue` with Kanban board and advanced filtering
  - ✅ Created `ProjectTaskDetailPage.vue` for comprehensive project management
  - ✅ Created `TaskDetailPage.vue` for individual task editing
  - ✅ Created `CreateProject.vue` and `EditProject.vue` forms
  - ✅ Created `CreateTask.vue` and `EditTask.vue` forms
- Components (`src/components/features/activities/`):
  - ✅ Created `ProjectKanbanBoard.vue` for visual project management
  - ✅ Created `ProjectKanbanCard.vue` with task statistics and quick actions
  - ✅ Added "Add Task" chips to project cards for immediate task creation
  - ✅ Implemented drag-and-drop functionality for project status changes
- Forms (`src/components/forms/`):
  - ✅ Created `TaskForm.vue` for inline task creation/editing dialogs
- Types (`src/types/`):
  - ✅ Added `Project` and `Task` interfaces in `domain/entities.ts`
  - ✅ Added `TaskPriority` enum in `domain/entities.ts`
- Services (`src/composables/`):
  - ✅ Created `useProjectService.ts` for project CRUD operations
  - ✅ Created `useTaskService.ts` for task management
- Routes (`src/router/`):
  - ✅ Updated `routes.ts` with new project-centric routing structure
  - ✅ Added task detail routes for individual task management
  - ✅ Updated `navigation.ts` to reflect "Projects" instead of "Activities"
- Mock Data (`src/assets/data/`):
  - ✅ Created `projects.json` with sample project data
  - ✅ Created `tasks.json` with sample task data linked to projects
  - ✅ Implemented localStorage persistence for new projects and tasks

#### Architecture Overview

The system now follows a hierarchical structure:
```
Customer (1) ←→ (N) Projects (1) ←→ (N) Tasks
```

**Key Features Implemented:**
- **Dashboard with Kanban Board** (`/activities`): Visual project management with drag-and-drop status changes
- **Project Cards with Quick Actions**: Each project card shows task statistics and has an "Add Task" chip for immediate task creation
- **Task Detail Navigation**: Click on tasks in the right panel to view and edit task details
- **Project Detail Page** (`/activities/:projectId`): Comprehensive project view with inline task creation dialog
- **Enhanced Filtering**: Checkbox-based filters with colored labels for project types (Inquiry, Quote, Delivery)
- **Project Forms**: Create and edit projects with customer search and status pre-selection
- **Task Forms**: Inline task creation/editing with dialog interface
- **Task Statistics**: Real-time task counts (total, today, this week) displayed as colored chips
- **Auto-refresh**: Dashboard automatically refreshes when returning from other pages
- **LocalStorage Persistence**: New projects and tasks are saved locally for immediate visibility

#### Open questions/assumptions

- [ ] API integration: Mock services need to be connected to real backend endpoints
- [ ] File management: Consider if projects should support file attachments
- [ ] Time tracking: Determine if task time tracking features are needed
- [ ] Notifications: Task due date notifications and assignment alerts
