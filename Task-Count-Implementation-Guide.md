# Task Count Implementation Guide

This guide explains how to implement similar task count functionality on the `/activities` list page (now ProjectList.vue), based on the approach used in the dashboard.

## Overview

The task count functionality displays real-time statistics for each project showing:
- **Total tasks**: All tasks for the project
- **Today's tasks**: Tasks due today
- **This week's tasks**: Tasks due this week

## Implementation Approach

### 1. Data Structure

The system uses a hierarchical relationship:
```
Customer (1) ←→ (N) Projects (1) ←→ (N) Tasks
```

Each project can have multiple tasks, and task counts are calculated dynamically based on due dates.

### 2. Core Components

#### **ProjectList.vue** (Main List Page)
- Displays all projects with task count badges
- Loads both projects and tasks data
- Calculates task statistics for each project

#### **ProjectKanbanCard.vue** (Individual Project Cards)
- Shows project details with task count badges
- Receives tasks as props for calculations
- Displays visual indicators for different task types

### 3. Key Implementation Details

#### **Date Range Calculations**

```typescript
// Helper functions for date calculations
const getTodayRange = () => {
  const today = new Date();
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999);
  return { start: startOfDay, end: endOfDay };
};

const getWeekRange = () => {
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay()); // Start of week (Sunday)
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6); // End of week (Saturday)
  endOfWeek.setHours(23, 59, 59, 999);

  return { start: startOfWeek, end: endOfWeek };
};
```

#### **Task Count Computation**

In **ProjectList.vue**:

```typescript
// Calculate task counts for each project
const projectsWithTaskCounts = computed(() => {
  const { start: todayStart, end: todayEnd } = getTodayRange();
  const { start: weekStart, end: weekEnd } = getWeekRange();

  return filteredProjects.value.map(project => {
    const projectTasks = allTasks.value.filter(task => task.projectId === project.projectId);

    const todayTasks = projectTasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate >= todayStart && taskDate <= todayEnd;
    }).length;

    const weekTasks = projectTasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate >= weekStart && taskDate <= weekEnd;
    }).length;

    return {
      ...project,
      totalTasks: projectTasks.length,
      todayTasks,
      weekTasks,
    };
  });
});
```

#### **Visual Representation**

In the template, task counts are displayed as colored badges:

```vue
<template #custom-cell="{ column, item }">
  <!-- Task Counts Column -->
  <div v-if="column.key === 'taskCounts'" class="flex flex-wrap items-center gap-2">
    <div class="flex items-center gap-1 bg-blue-100 text-blue-800 rounded-full px-2 py-1 text-xs font-medium">
      <CheckSquare class="h-3 w-3" />
      {{ item.totalTasks }} total
    </div>
    <div
      v-if="item.todayTasks > 0"
      class="flex items-center gap-1 bg-red-100 text-red-800 rounded-full px-2 py-1 text-xs font-medium"
    >
      <Clock class="h-3 w-3" />
      {{ item.todayTasks }} today
    </div>
    <div
      v-if="item.weekTasks > 0"
      class="flex items-center gap-1 bg-orange-100 text-orange-800 rounded-full px-2 py-1 text-xs font-medium"
    >
      <Calendar class="h-3 w-3" />
      {{ item.weekTasks }} this week
    </div>
  </div>
</template>
```

### 4. Data Loading Strategy

#### **Parallel Data Fetching**

```typescript
const loadProjects = async () => {
  try {
    loading.value = true;

    // Load projects, tasks, and customers data in parallel
    const [projectsResponse, tasksResponse, customersResponse] = await Promise.all([
      fetch('/src/assets/data/projects.json').then(r => r.json()),
      fetch('/src/assets/data/tasks.json').then(r => r.json()),
      fetch('/src/assets/data/customers.json').then(r => r.json()),
    ]);

    // Process and populate data
    allProjects.value = projectsData.map(project => ({
      ...project,
      customer: customersData.find(c => c.customerId === project.customerId),
      owner: getUserName(project.ownerUserId),
    }));

    allTasks.value = tasksData;
  } catch (error) {
    console.error('Error loading projects:', error);
    toastError('Failed to load projects');
  } finally {
    loading.value = false;
  }
};
```

### 5. Performance Considerations

#### **Computed Properties for Reactivity**
- Use `computed()` for task count calculations to ensure reactivity
- Calculations are cached and only re-run when dependencies change

#### **Efficient Filtering**
- Filter tasks by `projectId` first, then apply date filters
- Use early returns for tasks without due dates

#### **Memory Management**
- Load all tasks once and filter in memory for better performance
- Consider pagination for large datasets in production

### 6. Extending the Implementation

#### **Additional Task Statistics**

You can easily add more task count types:

```typescript
const overdueTasksCount = computed(() => {
  const now = new Date();
  return projectTasks.filter(task => {
    if (!task.dueDate || task.status === 'completed') return false;
    return new Date(task.dueDate) < now;
  }).length;
});

const highPriorityTasksCount = computed(() => {
  return projectTasks.filter(task =>
    task.priority === 'high' || task.priority === 'urgent'
  ).length;
});
```

#### **Custom Date Ranges**

```typescript
const getCustomRange = (days: number) => {
  const today = new Date();
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);

  const end = new Date(today);
  end.setDate(today.getDate() + days);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};
```

### 7. API Integration

When connecting to a real backend, the task count calculations can be moved server-side for better performance:

```typescript
// Client-side request
const response = await get('/projects', {
  params: { include: 'taskCounts' }
});

// Server response includes pre-calculated counts
interface ProjectWithCounts extends Project {
  taskCounts: {
    total: number;
    today: number;
    week: number;
    overdue: number;
  };
}
```

### 8. Testing Strategy

#### **Unit Tests**
- Test date range calculation functions
- Test task filtering logic
- Test computed property reactivity

#### **Integration Tests**
- Test data loading and processing
- Test UI updates when task counts change

## Summary

The task count implementation provides a powerful way to visualize project workload and urgency. The key principles are:

1. **Hierarchical Data Structure**: Projects contain tasks
2. **Dynamic Calculations**: Task counts computed in real-time
3. **Visual Indicators**: Color-coded badges for different urgency levels
4. **Performance Optimization**: Computed properties and efficient filtering
5. **Extensibility**: Easy to add new count types and date ranges

This approach can be applied to any list view where you need to show aggregate statistics for related data.
