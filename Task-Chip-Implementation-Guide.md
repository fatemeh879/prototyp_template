# Task Chip Implementation Guide

## Overview

This document describes the implementation of "Add Task" chips on project cards in the Kanban board, allowing users to quickly add tasks to specific projects directly from the dashboard.

## Feature Description

### User Experience
- Each project card in the Kanban board displays an "Add Task" chip alongside task statistics
- Clicking the chip immediately navigates to the project detail page with the task creation dialog open
- The user can fill in task details and save, then return to the dashboard to see the updated task count

### Visual Design
- **Chip Style**: Green background (`bg-green-100`) with green text (`text-green-800`)
- **Hover Effect**: Darker green background (`hover:bg-green-200`) for better interactivity
- **Icon**: Plus icon (`+`) to clearly indicate "add" functionality
- **Position**: Placed in the task statistics section alongside other chips

## Technical Implementation

### 1. Project Card Component (`ProjectKanbanCard.vue`)

#### Added Elements
```vue
<!-- Add Task Chip -->
<button
  class="flex items-center gap-1 bg-green-100 hover:bg-green-200 text-green-800 rounded-full px-2 py-1 text-xs font-medium transition-colors"
  @click.stop="handleAddTask"
  title="Add task to this project"
>
  <Plus class="h-3 w-3" />
  Add Task
</button>
```

#### Event Handling
- **New emit event**: `add-task` - Emitted when the chip is clicked
- **Event handler**: `handleAddTask()` - Prevents event bubbling and emits the project data
- **Event modifier**: `@click.stop` - Prevents triggering the card click event

#### Code Changes
```typescript
// Added Plus icon import
import { Calendar, CheckSquare, Clock, Plus, User } from 'lucide-vue-next';

// Added new emit event
interface Emits {
  (e: 'update:status', projectId: string, newStatus: string): void;
  (e: 'click', project: Project): void;
  (e: 'add-task', project: Project): void; // NEW
}

// Added event handler
const handleAddTask = () => {
  emit('add-task', props.project);
};
```

### 2. Kanban Board Component (`ProjectKanbanBoard.vue`)

#### Event Propagation
- **Added listener**: `@add-task="handleAddTask"` to all `ProjectKanbanCard` instances
- **New emit event**: `add-task` - Propagates the event to the parent dashboard
- **Event handler**: `handleAddTask(project)` - Re-emits the project data to the dashboard

#### Code Changes
```typescript
// Added new emit event
interface Emits {
  (e: 'update:status', projectId: string, newStatus: string): void;
  (e: 'project-click', project: Project): void;
  (e: 'add-project', status: string): void;
  (e: 'add-task', project: Project): void; // NEW
}

// Added event handler
const handleAddTask = (project: Project) => {
  emit('add-task', project);
};
```

### 3. Dashboard Component (`ActivityDashboard.vue`)

#### Navigation Logic
- **Added listener**: `@add-task="handleAddTaskToProject"` to the `ProjectKanbanBoard`
- **Navigation**: Routes to project detail page with `addTask=true` query parameter
- **URL Structure**: `/activities/:projectId?addTask=true`

#### Code Changes
```typescript
// Added event handler
const handleAddTaskToProject = (project: Project) => {
  // Navigate to project detail page and open task creation dialog
  router.push({
    name: 'project-detail',
    params: { projectId: project.projectId },
    query: { addTask: 'true' },
  });
};
```

### 4. Project Detail Page (`ProjectTaskDetailPage.vue`)

#### Auto-open Task Dialog
- **Query parameter detection**: Checks for `addTask=true` in URL
- **Automatic dialog opening**: Opens task creation dialog after page load
- **URL cleanup**: Removes the query parameter after opening the dialog

#### Code Changes
```typescript
onMounted(() => {
  loadProjectData();

  // Check if we should automatically open the add task dialog
  if (route.query.addTask === 'true') {
    // Wait for the project data to load first
    setTimeout(() => {
      taskDialogMode.value = 'create';
      editingTask.value = null;
      showTaskDialog.value = true;

      // Remove the query parameter from the URL without triggering a navigation
      router.replace({
        name: route.name!,
        params: route.params,
        query: { ...route.query, addTask: undefined },
      });
    }, 100);
  }

  // Listen for visibility changes to reload data when user returns to tab
  document.addEventListener('visibilitychange', handleVisibilityChange);
});
```

## User Flow

1. **User views dashboard** - Sees project cards with task statistics and "Add Task" chips
2. **User clicks "Add Task" chip** - Chip on specific project card
3. **Navigation occurs** - Browser navigates to `/activities/PROJ-123?addTask=true`
4. **Project detail page loads** - Page loads with project data
5. **Task dialog auto-opens** - Task creation dialog opens automatically
6. **User fills task details** - User enters task information in the dialog
7. **User saves task** - Task is saved and dialog closes
8. **User returns to dashboard** - User clicks "Tillbaka" (Back) button
9. **Dashboard refreshes** - Dashboard reloads and shows updated task count

## Benefits

### User Experience
- **Quick task creation** - No need to navigate through multiple pages
- **Context preservation** - User maintains awareness of which project they're adding tasks to
- **Visual feedback** - Immediate update of task counts when returning to dashboard

### Technical Benefits
- **Consistent navigation patterns** - Uses existing project detail page infrastructure
- **Reusable components** - Leverages existing `TaskForm` component
- **Event-driven architecture** - Clean separation of concerns with emit/listen pattern

## Testing Scenarios

### Manual Testing
1. **Basic functionality** - Click "Add Task" chip and verify dialog opens
2. **Task creation** - Fill out form and verify task is saved
3. **Navigation** - Verify "Tillbaka" button returns to dashboard
4. **Count updates** - Verify task counts update after returning to dashboard
5. **Multiple projects** - Test adding tasks to different projects
6. **Mobile responsiveness** - Test functionality on mobile view

### Edge Cases
1. **Rapid clicking** - Ensure multiple clicks don't cause issues
2. **Navigation interruption** - Test behavior if user navigates away during process
3. **Form validation** - Ensure task form validation works in dialog context
4. **Browser back button** - Test behavior with browser navigation

## Future Enhancements

### Possible Improvements
1. **Inline task creation** - Add tasks directly on the card without navigation
2. **Quick task templates** - Predefined task types for faster creation
3. **Batch task creation** - Add multiple tasks at once
4. **Task type indicators** - Show task type icons on the chips
5. **Priority indicators** - Color-code chips based on task priorities

### Performance Considerations
1. **Lazy loading** - Load task dialog components only when needed
2. **Debounced updates** - Prevent excessive re-rendering during rapid interactions
3. **Optimistic updates** - Show task count updates immediately before server confirmation

## Maintenance Notes

### Dependencies
- **Lucide Vue Next**: For Plus icon
- **Vue Router**: For navigation and query parameter handling
- **Dialog Components**: For task creation interface

### Key Files to Monitor
- `ProjectKanbanCard.vue` - Core chip implementation
- `ProjectKanbanBoard.vue` - Event propagation
- `ActivityDashboard.vue` - Navigation logic
- `ProjectTaskDetailPage.vue` - Auto-dialog opening
- `TaskForm.vue` - Task creation interface

### Breaking Changes to Avoid
- Don't change the `add-task` event signature
- Maintain the `addTask` query parameter name
- Keep the chip styling consistent with other statistics chips
