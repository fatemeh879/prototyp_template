import { ref } from 'vue';
import type { Task, TaskPriority } from '@/types/domain/entities';
import { ActivityStatus, type ActivityType } from '@/types/domain/enums';
import { useApi } from './useApi';

export interface CreateTaskRequest {
  projectId: string;
  taskName: string;
  description?: string;
  taskType: ActivityType;
  priority: TaskPriority;
  status: ActivityStatus;
  assigneeUserId: string;
  dueDate?: string;
  estimatedHours?: number;
}

export interface UpdateTaskRequest {
  taskName?: string;
  description?: string;
  taskType?: ActivityType;
  priority?: TaskPriority;
  status?: ActivityStatus;
  assigneeUserId?: string;
  dueDate?: string;
  completedDate?: string;
  estimatedHours?: number;
}

export interface TasksResponse {
  tasks: Task[];
  total: number;
  page: number;
  pageSize: number;
}

export interface TaskStatistics {
  total: number;
  byStatus: Record<string, number>;
  byPriority: Record<string, number>;
  byAssignee: Record<string, number>;
  overdue: number;
  dueToday: number;
  dueThisWeek: number;
}

export const useTaskService = () => {
  const { get, post, put, delete: deleteRequest } = useApi();
  const loading = ref(false);
  const error = ref<string | null>(null);

  /**
   * Get all tasks with optional filtering and pagination
   */
  const getTasks = async (params?: {
    projectId?: string;
    page?: number;
    pageSize?: number;
    search?: string;
    status?: string;
    priority?: string;
    assigneeUserId?: string;
    dueDate?: string;
  }): Promise<TasksResponse> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await get('/tasks', { params });
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch tasks';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get tasks for a specific project
   */
  const getProjectTasks = async (
    projectId: string,
    filters?: {
      status?: string;
      assigneeUserId?: string;
      priority?: string;
    }
  ): Promise<Task[]> => {
    try {
      loading.value = true;
      error.value = null;

      const params = { projectId, ...filters };
      const response = await get('/tasks', { params });
      return response.data.tasks;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch project tasks';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get a single task
   */
  const getTask = async (taskId: string): Promise<Task> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await get(`/tasks/${taskId}`);
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch task';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Create a new task
   */
  const createTask = async (taskData: CreateTaskRequest): Promise<Task> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await post('/tasks', taskData);
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to create task';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Update an existing task
   */
  const updateTask = async (taskId: string, updates: UpdateTaskRequest): Promise<Task> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await put(`/tasks/${taskId}`, updates);
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to update task';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Delete a task
   */
  const deleteTask = async (taskId: string): Promise<void> => {
    try {
      loading.value = true;
      error.value = null;

      await deleteRequest(`/tasks/${taskId}`);
    } catch (err: any) {
      error.value = err.message || 'Failed to delete task';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Update task status (for Kanban board)
   */
  const updateTaskStatus = async (taskId: string, status: ActivityStatus): Promise<Task> => {
    try {
      loading.value = true;
      error.value = null;

      const updates: UpdateTaskRequest = { status };

      // Auto-set completion date when marking as completed
      if (status === ActivityStatus.COMPLETED) {
        updates.completedDate = new Date().toISOString();
      } else {
        updates.completedDate = undefined;
      }

      const response = await put(`/tasks/${taskId}`, updates);
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to update task status';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Assign task to a user
   */
  const assignTask = async (taskId: string, assigneeUserId: string): Promise<Task> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await put(`/tasks/${taskId}`, { assigneeUserId });
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to assign task';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get task statistics
   */
  const getTaskStatistics = async (filters?: {
    projectId?: string;
    assigneeUserId?: string;
    dateRange?: { start: string; end: string };
  }): Promise<TaskStatistics> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await get('/tasks/statistics', { params: filters });
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch task statistics';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get tasks due today for a user
   */
  const getTodayTasks = async (assigneeUserId?: string): Promise<Task[]> => {
    try {
      loading.value = true;
      error.value = null;

      const today = new Date();
      const startOfDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      ).toISOString();
      const endOfDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate(),
        23,
        59,
        59,
        999
      ).toISOString();

      const params = {
        dueDateFrom: startOfDay,
        dueDateTo: endOfDay,
        ...(assigneeUserId && { assigneeUserId }),
      };

      const response = await get('/tasks', { params });
      return response.data.tasks;
    } catch (err: any) {
      error.value = err.message || "Failed to fetch today's tasks";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get tasks due this week for a user
   */
  const getWeekTasks = async (assigneeUserId?: string): Promise<Task[]> => {
    try {
      loading.value = true;
      error.value = null;

      const today = new Date();
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      startOfWeek.setHours(0, 0, 0, 0);

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      const params = {
        dueDateFrom: startOfWeek.toISOString(),
        dueDateTo: endOfWeek.toISOString(),
        ...(assigneeUserId && { assigneeUserId }),
      };

      const response = await get('/tasks', { params });
      return response.data.tasks;
    } catch (err: any) {
      error.value = err.message || "Failed to fetch this week's tasks";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Mock data fallback for development
   */
  const getMockTasks = async (projectId?: string): Promise<Task[]> => {
    try {
      const response = await fetch('/src/assets/data/tasks.json');
      let tasks = await response.json();

      // Filter by project if specified
      if (projectId) {
        tasks = tasks.filter((task: Task) => task.projectId === projectId);
      }

      // Populate with assignee data
      return tasks.map((task: Task) => ({
        ...task,
        assignee: {
          name:
            task.assigneeUserId === 'USER-001'
              ? 'Anna Andersson'
              : task.assigneeUserId === 'USER-002'
                ? 'Johan Petersson'
                : task.assigneeUserId === 'USER-003'
                  ? 'Maria Johansson'
                  : task.assigneeUserId === 'USER-004'
                    ? 'Lars Larsson'
                    : task.assigneeUserId === 'USER-005'
                      ? 'Sara Nilsson'
                      : task.assigneeUserId === 'USER-006'
                        ? 'Erik Eriksson'
                        : 'Unknown User',
        },
      }));
    } catch (err: any) {
      error.value = err.message || 'Failed to load mock tasks';
      throw err;
    }
  };

  return {
    // State
    loading,
    error,

    // Methods
    getTasks,
    getProjectTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    assignTask,
    getTaskStatistics,
    getTodayTasks,
    getWeekTasks,
    getMockTasks,
  };
};
