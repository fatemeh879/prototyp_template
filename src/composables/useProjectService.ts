import { ref } from 'vue';
import type { Project, Task } from '@/types/domain/entities';
import { useApi } from './useApi';

export interface CreateProjectRequest {
  projectName: string;
  customerId: string;
  description?: string;
  startDate?: string;
  estimatedEndDate?: string;
  ownerUserId: string;
  status: string;
  quoteId?: string;
}

export interface UpdateProjectRequest {
  projectName?: string;
  customerId?: string;
  description?: string;
  startDate?: string;
  estimatedEndDate?: string;
  ownerUserId?: string;
  status?: string;
}

export interface ProjectsResponse {
  projects: Project[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ProjectDetailResponse {
  project: Project;
  tasks: Task[];
  taskCounts: {
    total: number;
    today: number;
    week: number;
    overdue: number;
  };
}

export const useProjectService = () => {
  const { get, post, put, delete: deleteRequest } = useApi();
  const loading = ref(false);
  const error = ref<string | null>(null);

  /**
   * Get all projects with optional filtering and pagination
   */
  const getProjects = async (params?: {
    page?: number;
    pageSize?: number;
    search?: string;
    status?: string;
    customerId?: string;
    ownerUserId?: string;
  }): Promise<ProjectsResponse> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await get('/projects', { params });
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch projects';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get a single project with its tasks and statistics
   */
  const getProject = async (
    projectId: string,
    includeTaskStats = true
  ): Promise<ProjectDetailResponse> => {
    try {
      loading.value = true;
      error.value = null;

      const params = includeTaskStats ? { include: 'tasks,statistics' } : {};
      const response = await get(`/projects/${projectId}`, { params });
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch project';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Create a new project
   */
  const createProject = async (projectData: CreateProjectRequest): Promise<Project> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await post('/projects', projectData);
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to create project';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Update an existing project
   */
  const updateProject = async (
    projectId: string,
    updates: UpdateProjectRequest
  ): Promise<Project> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await put(`/projects/${projectId}`, updates);
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to update project';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Delete a project and all its tasks
   */
  const deleteProject = async (projectId: string): Promise<void> => {
    try {
      loading.value = true;
      error.value = null;

      await deleteRequest(`/projects/${projectId}`);
    } catch (err: any) {
      error.value = err.message || 'Failed to delete project';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Update project status (for Kanban board)
   */
  const updateProjectStatus = async (projectId: string, status: string): Promise<Project> => {
    try {
      loading.value = true;
      error.value = null;

      const response = await put(`/projects/${projectId}/status`, { status });
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to update project status';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get project statistics for dashboard
   */
  const getProjectStatistics = async (filters?: {
    customerId?: string;
    dateRange?: { start: string; end: string };
    ownerUserId?: string;
  }) => {
    try {
      loading.value = true;
      error.value = null;

      const response = await get('/projects/statistics', { params: filters });
      return response.data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch project statistics';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Mock data fallback for development
   */
  const getMockProjects = async (): Promise<Project[]> => {
    try {
      const response = await fetch('/src/assets/data/projects.json');
      const projects = await response.json();

      // Populate with customer data
      const customersResponse = await fetch('/src/assets/data/customers.json');
      const customers = await customersResponse.json();

      return projects.map((project: Project) => ({
        ...project,
        customer: customers.find((c: any) => c.customerId === project.customerId),
        owner: {
          name:
            project.ownerUserId === 'USER-001'
              ? 'Anna Andersson'
              : project.ownerUserId === 'USER-002'
                ? 'Johan Petersson'
                : project.ownerUserId === 'USER-003'
                  ? 'Maria Johansson'
                  : project.ownerUserId === 'USER-004'
                    ? 'Lars Larsson'
                    : project.ownerUserId === 'USER-005'
                      ? 'Sara Nilsson'
                      : project.ownerUserId === 'USER-006'
                        ? 'Erik Eriksson'
                        : 'Unknown User',
        },
      }));
    } catch (err: any) {
      error.value = err.message || 'Failed to load mock projects';
      throw err;
    }
  };

  return {
    // State
    loading,
    error,

    // Methods
    getProjects,
    getProject,
    createProject,
    updateProject,
    deleteProject,
    updateProjectStatus,
    getProjectStatistics,
    getMockProjects,
  };
};
