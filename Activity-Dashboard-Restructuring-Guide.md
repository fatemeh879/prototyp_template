# Activity Dashboard Restructuring Guide

## Overview

This document outlines the restructuring of the Activity Dashboard to implement a Customer → Projects → Tasks hierarchy. The dashboard now follows a Kanban-like structure where projects are displayed in the pipeline, and tasks for a selected project are shown in the right panel.

## User's Vision

The user clarified their vision:
- Keep the pipeline structure (Inquiry, Quote, Delivery, Completed)
- Show projects in the pipeline instead of activities
- Customer filter should filter projects
- Right panel shows tasks for selected project
- "All/My Tasks" toggle filters tasks in right panel

## Implementation Approach

### Data Structure

```
Customer
├── Project 1
│   ├── Task 1.1
│   ├── Task 1.2
│   └── Task 1.3
├── Project 2
│   ├── Task 2.1
│   └── Task 2.2
```

### Key Components Created

1. **Project Types** - Added to `src/types/domain/entities.ts`
2. **Mock Data** - `projects.json` and `tasks.json`
3. **New Components**:
   - `ProjectKanbanBoard.vue`
   - `ProjectKanbanCard.vue`
   - `TaskList.vue`

### Dashboard Layout

#### Left Panel (2/3): Project Pipeline
- Kanban columns with project cards
- Customer filtering affects projects shown
- Click project to select and show tasks

#### Right Panel (1/3): Task Management
- Selected project info
- Task list for selected project
- "All/My Tasks" toggle for task filtering

### Key Features

- Project selection by clicking cards
- Task filtering by assignee
- Customer filtering for projects
- Drag & drop between pipeline stages
- Visual indicators for selection and status

## Files Created/Modified

### New Files
- `src/assets/data/projects.json`
- `src/assets/data/tasks.json`
- `src/components/features/activities/ProjectKanbanBoard.vue`
- `src/components/features/activities/ProjectKanbanCard.vue`
- `src/components/features/activities/TaskList.vue`

### Modified Files
- `src/pages/ActivityDashboard.vue` - Complete restructuring
- `src/types/domain/entities.ts` - Added Project and Task types

This restructuring successfully implements the user's vision of a project-centric dashboard with task management capabilities.
